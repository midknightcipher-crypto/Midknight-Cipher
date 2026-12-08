"""
Import dummy products from an Excel workbook into the database.

Usage (from backend/):
    env/Scripts/python.exe scripts/import_dummy_products.py path/to/dummy_products.xlsx [--dry-run]

Expects two sheets:
  - "Products": product_id, name, slug, description, category, base_garment,
    design_code, is_active, is_featured, is_new, is_bestseller, is_limited,
    seo_title, seo_description, image_url
  - "Variants": variant_id, product_id, sku, color, color_code, size, price,
    compare_at_price, weight, is_active
"""
import re
import sys
from decimal import Decimal
from pathlib import Path
from uuid import UUID

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

import openpyxl
from sqlalchemy.orm import Session

# Import every models module so all SQLAlchemy mappers/relationships resolve
import importlib
import pkgutil
import app.modules

for _m in pkgutil.iter_modules(app.modules.__path__):
    try:
        importlib.import_module(f"app.modules.{_m.name}.models")
    except ModuleNotFoundError:
        pass

from app.core.database import SessionLocal
from app.modules.catalog.models import (
    BaseGarment,
    Category,
    Design,
    Product,
    ProductImage,
    ProductVariant,
)
from app.modules.inventory.models import Inventory, StockStatus


def slugify(text: str) -> str:
    slug = re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")
    return slug or "item"


def to_bool(v):
    if v is None or v == "":
        return False
    if isinstance(v, bool):
        return v
    return str(v).strip().lower() in ("1", "true", "yes", "y")


def to_decimal(v):
    if v is None or v == "":
        return None
    return Decimal(str(v))


def to_int(v):
    if v is None or v == "":
        return None
    return int(v)


def rows_as_dicts(ws):
    rows = list(ws.iter_rows(values_only=True))
    headers = [str(h).strip() for h in rows[0]]
    out = []
    for r in rows[1:]:
        if all(v is None or v == "" for v in r):
            continue
        out.append({h: (v.strip() if isinstance(v, str) else v) for h, v in zip(headers, r)})
    return out


def main():
    if len(sys.argv) < 2:
        print("Usage: python scripts/import_dummy_products.py <file.xlsx> [--dry-run]")
        sys.exit(1)
    path = Path(sys.argv[1])
    dry_run = "--dry-run" in sys.argv

    wb = openpyxl.load_workbook(path, read_only=True, data_only=True)
    products_rows = rows_as_dicts(wb["Products"])
    variants_rows = rows_as_dicts(wb["Variants"])
    print(f"Loaded {len(products_rows)} products, {len(variants_rows)} variants from {path.name}")

    db: Session = SessionLocal()
    try:
        # --- Lookup/create shared entities ---
        categories = {c.name: c for c in db.query(Category).all()}
        base_garments = {b.name: b for b in db.query(BaseGarment).all()}
        designs = {d.design_code: d for d in db.query(Design).all() if d.design_code}

        products_created = variants_created = images_created = inventories_created = 0
        skipped_products = skipped_variants = 0

        for row in products_rows:
            slug = row["slug"]
            if db.query(Product).filter(Product.slug == slug).first():
                skipped_products += 1
                continue

            cat_name = row["category"]
            if cat_name not in categories:
                cat = Category(name=cat_name, slug=slugify(cat_name))
                db.add(cat)
                db.flush()
                categories[cat_name] = cat

            bg_name = row.get("base_garment")
            bg = None
            if bg_name:
                if bg_name not in base_garments:
                    bg = BaseGarment(name=bg_name)
                    db.add(bg)
                    db.flush()
                    base_garments[bg_name] = bg
                else:
                    bg = base_garments[bg_name]

            dcode = row.get("design_code")
            design = None
            if dcode:
                if dcode not in designs:
                    design = Design(name=dcode, design_code=dcode)
                    db.add(design)
                    db.flush()
                    designs[dcode] = design
                else:
                    design = designs[dcode]

            pid = UUID(str(row["product_id"])) if row.get("product_id") else None
            product = Product(
                id=pid,
                name=row["name"],
                slug=slug,
                description=row.get("description"),
                category_id=categories[cat_name].id,
                base_garment_id=bg.id if bg else None,
                design_id=design.id if design else None,
                is_active=to_bool(row.get("is_active")),
                is_featured=to_bool(row.get("is_featured")),
                is_new=to_bool(row.get("is_new")),
                is_bestseller=to_bool(row.get("is_bestseller")),
                is_limited=to_bool(row.get("is_limited")),
                seo_title=row.get("seo_title"),
                seo_description=row.get("seo_description"),
            )
            db.add(product)
            db.flush()
            products_created += 1

            image_url = row.get("image_url")
            if image_url:
                db.add(ProductImage(
                    product_id=product.id,
                    image_url=str(image_url),
                    alt_text=row["name"],
                    sort_order=0,
                    is_primary=True,
                ))
                images_created += 1

        # --- Variants + inventory ---
        product_ids = {p.slug: p.id for p in db.query(Product).all()}
        slug_by_excel_id = {}
        for row in products_rows:
            slug_by_excel_id[str(row.get("product_id"))] = row["slug"]

        for row in variants_rows:
            sku = row["sku"]
            if db.query(ProductVariant).filter(ProductVariant.sku == sku).first():
                skipped_variants += 1
                continue

            excel_pid = str(row.get("product_id"))
            slug = slug_by_excel_id.get(excel_pid)
            product_id = product_ids.get(slug)
            if not product_id:
                print(f"  ! variant {sku}: product_id {excel_pid} not found, skipping")
                skipped_variants += 1
                continue

            variant = ProductVariant(
                id=UUID(str(row["variant_id"])) if row.get("variant_id") else None,
                product_id=product_id,
                sku=sku,
                color=row["color"],
                color_code=row.get("color_code"),
                size=row["size"],
                price=to_decimal(row["price"]),
                compare_at_price=to_decimal(row.get("compare_at_price")),
                weight=to_int(row.get("weight")),
                is_active=to_bool(row.get("is_active")),
            )
            db.add(variant)
            db.flush()
            variants_created += 1

            db.add(Inventory(
                variant_id=variant.id,
                quantity=50,
                stock_status=StockStatus.IN_STOCK,
                low_stock_threshold=10,
            ))
            inventories_created += 1

        if dry_run:
            db.rollback()
            print("DRY RUN — rolled back")
        else:
            db.commit()
            print("Committed.")

        print(f"products: {products_created} created, {skipped_products} skipped (existing)")
        print(f"variants: {variants_created} created, {skipped_variants} skipped (existing)")
        print(f"images: {images_created}, inventory rows: {inventories_created}")
        print(f"categories in db: {len(categories)}, base_garments: {len(base_garments)}, designs: {len(designs)}")
    except Exception:
        db.rollback()
        raise
    finally:
        db.close()


if __name__ == "__main__":
    main()

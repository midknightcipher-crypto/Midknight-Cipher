from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session
from typing import Optional
from uuid import UUID

from app.core.deps import get_db, get_current_admin_user
from app.modules.auth.models import User
from app.modules.catalog.models import Product

router = APIRouter()


class ProductResponse(BaseModel):
    id: str
    name: str
    slug: str
    description: Optional[str]
    category_id: str
    is_active: bool
    is_featured: bool
    is_new: bool
    is_bestseller: bool
    is_limited: bool
    created_at: Optional[str]
    updated_at: Optional[str]


@router.get("/", response_model=dict)
async def list_products(
    skip: int = 0,
    limit: int = 50,
    category_id: Optional[str] = None,
    is_active: Optional[bool] = None,
    is_featured: Optional[bool] = None,
    is_new: Optional[bool] = None,
    is_bestseller: Optional[bool] = None,
    is_limited: Optional[bool] = None,
    search: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_admin_user)
):
    """List all products with advanced filters and pagination."""
    query = db.query(Product)

    if category_id:
        query = query.filter(Product.category_id == UUID(category_id))
    if is_active is not None:
        query = query.filter(Product.is_active == is_active)
    if is_featured is not None:
        query = query.filter(Product.is_featured == is_featured)
    if is_new is not None:
        query = query.filter(Product.is_new == is_new)
    if is_bestseller is not None:
        query = query.filter(Product.is_bestseller == is_bestseller)
    if is_limited is not None:
        query = query.filter(Product.is_limited == is_limited)
    if search:
        query = query.filter(Product.name.ilike(f"%{search}%"))

    total = query.count()
    products = query.order_by(Product.created_at.desc()).offset(skip).limit(limit).all()

    return {
        "items": products,
        "total": total,
        "skip": skip,
        "limit": limit
    }


@router.get("/{product_id}", response_model=ProductResponse)
async def get_product(
    product_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_admin_user)
):
    """Get a single product by ID."""
    product = db.query(Product).filter(Product.id == UUID(product_id)).first()
    if not product:
        from fastapi import HTTPException, status
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Product not found"
        )
    return product


@router.post("/", response_model=ProductResponse)
async def create_product(
    product_data: dict,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_admin_user)
):
    """Create a new product."""
    # Validate required fields
    if "name" not in product_data or "slug" not in product_data or "category_id" not in product_data:
        from fastapi import HTTPException, status
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Missing required fields: name, slug, category_id"
        )

    # Check if slug already exists
    existing = db.query(Product).filter(Product.slug == product_data["slug"]).first()
    if existing:
        from fastapi import HTTPException, status
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Product with this slug already exists"
        )

    # Validate category
    category_id = UUID(product_data["category_id"])
    # TODO: Add category validation

    product = Product(
        name=product_data["name"],
        slug=product_data["slug"],
        description=product_data.get("description"),
        category_id=category_id,
        base_garment_id=UUID(product_data["base_garment_id"]) if product_data.get("base_garment_id") else None,
        design_id=UUID(product_data["design_id"]) if product_data.get("design_id") else None,
        is_active=product_data.get("is_active", True),
        is_featured=product_data.get("is_featured", False),
        is_new=product_data.get("is_new", False),
        is_bestseller=product_data.get("is_bestseller", False),
        is_limited=product_data.get("is_limited", False),
        seo_title=product_data.get("seo_title"),
        seo_description=product_data.get("seo_description")
    )

    db.add(product)
    db.commit()
    db.refresh(product)
    return product


@router.put("/{product_id}", response_model=ProductResponse)
async def update_product(
    product_id: str,
    product_data: dict,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_admin_user)
):
    """Update an existing product."""
    product = db.query(Product).filter(Product.id == UUID(product_id)).first()
    if not product:
        from fastapi import HTTPException, status
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Product not found"
        )

    # Update fields
    for field, value in product_data.items():
        if field in ["category_id", "base_garment_id", "design_id"] and value:
            setattr(product, field, UUID(value))
        elif hasattr(product, field):
            setattr(product, field, value)

    db.commit()
    db.refresh(product)
    return product


@router.delete("/{product_id}")
async def delete_product(
    product_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_admin_user)
):
    """Delete a product."""
    product = db.query(Product).filter(Product.id == UUID(product_id)).first()
    if not product:
        from fastapi import HTTPException, status
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Product not found"
        )

    db.delete(product)
    db.commit()
    return {"message": "Product deleted successfully"}


@router.post("/{product_id}/variants")
async def add_variant(product_id: str, variant_data: dict, db: Session = Depends(get_db), current_user: User = Depends(get_current_admin_user)):
    from app.modules.catalog.models import ProductVariant
    variant = ProductVariant(product_id=UUID(product_id), **variant_data)
    db.add(variant)
    db.commit()
    db.refresh(variant)
    return variant


@router.put("/variants/{variant_id}")
async def update_variant(variant_id: str, variant_data: dict, db: Session = Depends(get_db), current_user: User = Depends(get_current_admin_user)):
    from app.modules.catalog.models import ProductVariant
    variant = db.query(ProductVariant).filter(ProductVariant.id == UUID(variant_id)).first()
    if not variant:
        raise HTTPException(status_code=404, detail="Variant not found")
    for key, value in variant_data.items():
        setattr(variant, key, value)
    db.commit()
    db.refresh(variant)
    return variant


@router.delete("/variants/{variant_id}")
async def delete_variant(variant_id: str, db: Session = Depends(get_db), current_user: User = Depends(get_current_admin_user)):
    from app.modules.catalog.models import ProductVariant
    variant = db.query(ProductVariant).filter(ProductVariant.id == UUID(variant_id)).first()
    if not variant:
        raise HTTPException(status_code=404, detail="Variant not found")
    db.delete(variant)
    db.commit()
    return {"message": "Variant deleted successfully"}

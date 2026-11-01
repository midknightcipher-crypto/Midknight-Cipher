"""
Product repository for database operations
"""
from typing import Optional
from sqlalchemy.orm import Session
from sqlalchemy import or_

from app.modules.catalog.models import Product, ProductVariant, ProductImage, Category, Collection


class ProductRepository:
    """Repository for product-related database operations"""
    
    def __init__(self, db: Session):
        self.db = db
    
    def create(self, product: Product) -> Product:
        """Create a new product"""
        self.db.add(product)
        self.db.commit()
        self.db.refresh(product)
        return product
    
    def get_by_id(self, product_id: str) -> Optional[Product]:
        """Get product by ID"""
        return self.db.query(Product).filter(Product.id == product_id).first()
    
    def get_by_slug(self, slug: str) -> Optional[Product]:
        """Get product by slug"""
        return self.db.query(Product).filter(Product.slug == slug).first()
    
    def slug_exists(self, slug: str) -> bool:
        """Check if slug already exists"""
        return self.db.query(Product).filter(Product.slug == slug).first() is not None
    
    def update(self, product: Product) -> Product:
        """Update product"""
        self.db.commit()
        self.db.refresh(product)
        return product
    
    def delete(self, product: Product) -> None:
        """Delete product"""
        self.db.delete(product)
        self.db.commit()
    
    def list(
        self,
        skip: int = 0,
        limit: int = 20,
        category_id: Optional[str] = None,
        collection_id: Optional[str] = None,
        is_active: Optional[bool] = True,
        is_featured: Optional[bool] = None,
        is_new: Optional[bool] = None,
        is_bestseller: Optional[bool] = None,
        is_limited: Optional[bool] = None,
        search: Optional[str] = None
    ) -> list[Product]:
        """List products with filters and pagination"""
        query = self.db.query(Product)
        
        if is_active is not None:
            query = query.filter(Product.is_active == is_active)
        
        if category_id:
            query = query.filter(Product.category_id == category_id)
        
        if collection_id:
            query = query.join(Product.collection_products).filter(
                Collection.id == collection_id
            )
        
        if is_featured is not None:
            query = query.filter(Product.is_featured == is_featured)
        
        if is_new is not None:
            query = query.filter(Product.is_new == is_new)
        
        if is_bestseller is not None:
            query = query.filter(Product.is_bestseller == is_bestseller)
        
        if is_limited is not None:
            query = query.filter(Product.is_limited == is_limited)
        
        if search:
            query = query.filter(
                or_(
                    Product.name.ilike(f"%{search}%"),
                    Product.description.ilike(f"%{search}%")
                )
            )
        
        return query.offset(skip).limit(limit).all()
    
    def count(
        self,
        category_id: Optional[str] = None,
        collection_id: Optional[str] = None,
        is_active: Optional[bool] = True,
        is_featured: Optional[bool] = None,
        is_new: Optional[bool] = None,
        is_bestseller: Optional[bool] = None,
        is_limited: Optional[bool] = None,
        search: Optional[str] = None
    ) -> int:
        """Count products with filters"""
        query = self.db.query(Product)
        
        if is_active is not None:
            query = query.filter(Product.is_active == is_active)
        
        if category_id:
            query = query.filter(Product.category_id == category_id)
        
        if collection_id:
            query = query.join(Product.collection_products).filter(
                Collection.id == collection_id
            )
        
        if is_featured is not None:
            query = query.filter(Product.is_featured == is_featured)
        
        if is_new is not None:
            query = query.filter(Product.is_new == is_new)
        
        if is_bestseller is not None:
            query = query.filter(Product.is_bestseller == is_bestseller)
        
        if is_limited is not None:
            query = query.filter(Product.is_limited == is_limited)
        
        if search:
            query = query.filter(
                or_(
                    Product.name.ilike(f"%{search}%"),
                    Product.description.ilike(f"%{search}%")
                )
            )
        
        return query.count()


class ProductVariantRepository:
    """Repository for product variant database operations"""
    
    def __init__(self, db: Session):
        self.db = db
    
    def create(self, variant: ProductVariant) -> ProductVariant:
        """Create a new product variant"""
        self.db.add(variant)
        self.db.commit()
        self.db.refresh(variant)
        return variant
    
    def get_by_id(self, variant_id: str) -> Optional[ProductVariant]:
        """Get variant by ID"""
        return self.db.query(ProductVariant).filter(ProductVariant.id == variant_id).first()
    
    def get_by_sku(self, sku: str) -> Optional[ProductVariant]:
        """Get variant by SKU"""
        return self.db.query(ProductVariant).filter(ProductVariant.sku == sku).first()
    
    def sku_exists(self, sku: str) -> bool:
        """Check if SKU already exists"""
        return self.db.query(ProductVariant).filter(ProductVariant.sku == sku).first() is not None
    
    def get_product_variants(self, product_id: str, is_active: Optional[bool] = None) -> list[ProductVariant]:
        """Get all variants for a product"""
        query = self.db.query(ProductVariant).filter(ProductVariant.product_id == product_id)
        if is_active is not None:
            query = query.filter(ProductVariant.is_active == is_active)
        return query.all()
    
    def update(self, variant: ProductVariant) -> ProductVariant:
        """Update variant"""
        self.db.commit()
        self.db.refresh(variant)
        return variant
    
    def delete(self, variant: ProductVariant) -> None:
        """Delete variant"""
        self.db.delete(variant)
        self.db.commit()


class CategoryRepository:
    """Repository for category database operations"""
    
    def __init__(self, db: Session):
        self.db = db
    
    def create(self, category: Category) -> Category:
        """Create a new category"""
        self.db.add(category)
        self.db.commit()
        self.db.refresh(category)
        return category
    
    def get_by_id(self, category_id: str) -> Optional[Category]:
        """Get category by ID"""
        return self.db.query(Category).filter(Category.id == category_id).first()
    
    def get_by_slug(self, slug: str) -> Optional[Category]:
        """Get category by slug"""
        return self.db.query(Category).filter(Category.slug == slug).first()
    
    def slug_exists(self, slug: str) -> bool:
        """Check if slug already exists"""
        return self.db.query(Category).filter(Category.slug == slug).first() is not None
    
    def list(self, is_active: Optional[bool] = True) -> list[Category]:
        """List categories"""
        query = self.db.query(Category)
        if is_active is not None:
            query = query.filter(Category.is_active == is_active)
        return query.order_by(Category.sort_order).all()
    
    def update(self, category: Category) -> Category:
        """Update category"""
        self.db.commit()
        self.db.refresh(category)
        return category
    
    def delete(self, category: Category) -> None:
        """Delete category"""
        self.db.delete(category)
        self.db.commit()


class CollectionRepository:
    """Repository for collection database operations"""
    
    def __init__(self, db: Session):
        self.db = db
    
    def create(self, collection: Collection) -> Collection:
        """Create a new collection"""
        self.db.add(collection)
        self.db.commit()
        self.db.refresh(collection)
        return collection
    
    def get_by_id(self, collection_id: str) -> Optional[Collection]:
        """Get collection by ID"""
        return self.db.query(Collection).filter(Collection.id == collection_id).first()
    
    def get_by_slug(self, slug: str) -> Optional[Collection]:
        """Get collection by slug"""
        return self.db.query(Collection).filter(Collection.slug == slug).first()
    
    def slug_exists(self, slug: str) -> bool:
        """Check if slug already exists"""
        return self.db.query(Collection).filter(Collection.slug == slug).first() is not None
    
    def list(self, is_active: Optional[bool] = True) -> list[Collection]:
        """List collections"""
        query = self.db.query(Collection)
        if is_active is not None:
            query = query.filter(Collection.is_active == is_active)
        return query.order_by(Collection.sort_order).all()
    
    def update(self, collection: Collection) -> Collection:
        """Update collection"""
        self.db.commit()
        self.db.refresh(collection)
        return collection
    
    def delete(self, collection: Collection) -> None:
        """Delete collection"""
        self.db.delete(collection)
        self.db.commit()

"""
Catalog-related Pydantic schemas
"""
from datetime import datetime
from decimal import Decimal
from typing import Optional, List
from pydantic import BaseModel, Field
from uuid import UUID

from app.schemas.common import BaseSchema


class CategoryBase(BaseSchema):
    """Base category fields"""
    name: str = Field(..., max_length=100)
    slug: str = Field(..., max_length=100)
    description: Optional[str] = None
    sort_order: int = 0


class CategoryCreate(CategoryBase):
    """Schema for category creation"""
    is_active: bool = True


class CategoryUpdate(BaseSchema):
    """Schema for category update"""
    name: Optional[str] = Field(None, max_length=100)
    description: Optional[str] = None
    sort_order: Optional[int] = None
    is_active: Optional[bool] = None


class CategoryResponse(CategoryBase):
    """Schema for category response"""
    id: UUID
    is_active: bool
    created_at: datetime
    updated_at: datetime


class CollectionBase(BaseSchema):
    """Base collection fields"""
    name: str = Field(..., max_length=100)
    slug: str = Field(..., max_length=100)
    description: Optional[str] = None
    sort_order: int = 0


class CollectionCreate(CollectionBase):
    """Schema for collection creation"""
    is_active: bool = True


class CollectionUpdate(BaseSchema):
    """Schema for collection update"""
    name: Optional[str] = Field(None, max_length=100)
    description: Optional[str] = None
    sort_order: Optional[int] = None
    is_active: Optional[bool] = None


class CollectionResponse(CollectionBase):
    """Schema for collection response"""
    id: UUID
    is_active: bool
    created_at: datetime
    updated_at: datetime


class ProductImageBase(BaseSchema):
    """Base product image fields"""
    image_url: str = Field(..., max_length=500)
    alt_text: Optional[str] = Field(None, max_length=255)
    sort_order: int = 0
    is_primary: bool = False


class ProductImageCreate(ProductImageBase):
    """Schema for product image creation"""
    pass


class ProductImageResponse(ProductImageBase):
    """Schema for product image response"""
    id: UUID
    product_id: UUID
    created_at: datetime
    updated_at: datetime


class ProductVariantBase(BaseSchema):
    """Base product variant fields"""
    sku: str = Field(..., max_length=100)
    color: str = Field(..., max_length=50)
    color_code: Optional[str] = Field(None, max_length=20)
    size: str = Field(..., max_length=10)
    price: Decimal = Field(..., ge=0, decimal_places=2)
    compare_at_price: Optional[Decimal] = Field(None, ge=0, decimal_places=2)
    weight: Optional[int] = None


class ProductVariantCreate(ProductVariantBase):
    """Schema for product variant creation"""
    is_active: bool = True


class ProductVariantUpdate(BaseSchema):
    """Schema for product variant update"""
    price: Optional[Decimal] = Field(None, ge=0, decimal_places=2)
    compare_at_price: Optional[Decimal] = Field(None, ge=0, decimal_places=2)
    is_active: Optional[bool] = None


class ProductVariantResponse(ProductVariantBase):
    """Schema for product variant response"""
    id: UUID
    product_id: UUID
    is_active: bool
    created_at: datetime
    updated_at: datetime


class ProductBase(BaseSchema):
    """Base product fields"""
    name: str = Field(..., max_length=255)
    slug: str = Field(..., max_length=255)
    description: Optional[str] = None
    category_id: UUID
    base_garment_id: Optional[UUID] = None
    design_id: Optional[UUID] = None


class ProductCreate(ProductBase):
    """Schema for product creation"""
    is_active: bool = True
    is_featured: bool = False
    is_new: bool = False
    is_bestseller: bool = False
    is_limited: bool = False
    seo_title: Optional[str] = Field(None, max_length=255)
    seo_description: Optional[str] = None


class ProductUpdate(BaseSchema):
    """Schema for product update"""
    name: Optional[str] = Field(None, max_length=255)
    description: Optional[str] = None
    is_active: Optional[bool] = None
    is_featured: Optional[bool] = None
    is_new: Optional[bool] = None
    is_bestseller: Optional[bool] = None
    is_limited: Optional[bool] = None
    seo_title: Optional[str] = Field(None, max_length=255)
    seo_description: Optional[str] = None


class ProductResponse(ProductBase):
    """Schema for product response"""
    id: UUID
    is_active: bool
    is_featured: bool
    is_new: bool
    is_bestseller: bool
    is_limited: bool
    seo_title: Optional[str]
    seo_description: Optional[str]
    created_at: datetime
    updated_at: datetime


class ProductDetailResponse(ProductResponse):
    """Schema for detailed product response with variants and images"""
    variants: List[ProductVariantResponse] = []
    images: List[ProductImageResponse] = []


class ProductListFilter(BaseSchema):
    """Schema for product listing filters"""
    category_id: Optional[UUID] = None
    collection_id: Optional[UUID] = None
    is_active: Optional[bool] = True
    is_featured: Optional[bool] = None
    is_new: Optional[bool] = None
    is_bestseller: Optional[bool] = None
    is_limited: Optional[bool] = None
    search: Optional[str] = None

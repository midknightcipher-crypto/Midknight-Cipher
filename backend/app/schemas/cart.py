"""
Cart-related Pydantic schemas
"""
from datetime import datetime
from decimal import Decimal
from typing import Optional, List
from pydantic import BaseModel, Field
from uuid import UUID

from app.schemas.common import BaseSchema


class CartItemBase(BaseSchema):
    """Base cart item fields"""
    variant_id: UUID
    quantity: int = Field(..., gt=0)
    price_at_add: Decimal = Field(..., ge=0, decimal_places=2)


class CartItemCreate(CartItemBase):
    """Schema for cart item creation"""
    pass


class CartItemUpdate(BaseSchema):
    """Schema for cart item update"""
    quantity: int = Field(..., gt=0)


class CartItemResponse(CartItemBase):
    """Schema for cart item response"""
    id: UUID
    cart_id: UUID
    created_at: datetime
    updated_at: datetime


class CartBase(BaseSchema):
    """Base cart fields"""
    user_id: Optional[UUID] = None
    session_id: str


class CartResponse(CartBase):
    """Schema for cart response"""
    id: UUID
    created_at: datetime
    updated_at: datetime


class CartDetailResponse(CartResponse):
    """Schema for detailed cart response with items"""
    items: List[CartItemResponse] = []


class AddToCartRequest(BaseSchema):
    """Schema for add to cart request"""
    variant_id: UUID
    quantity: int = Field(..., gt=0, le=10)


class UpdateCartItemRequest(BaseSchema):
    """Schema for update cart item request"""
    quantity: int = Field(..., gt=0, le=10)

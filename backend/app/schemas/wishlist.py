"""
Wishlist-related Pydantic schemas
"""
from datetime import datetime
from typing import Optional, List
from pydantic import BaseModel, Field
from uuid import UUID

from app.schemas.common import BaseSchema


class WishlistItemBase(BaseSchema):
    """Base wishlist item fields"""
    product_id: UUID


class WishlistItemCreate(WishlistItemBase):
    """Schema for wishlist item creation"""
    pass


class WishlistItemResponse(WishlistItemBase):
    """Schema for wishlist item response"""
    id: UUID
    wishlist_id: UUID
    created_at: datetime
    updated_at: datetime


class WishlistResponse(BaseSchema):
    """Schema for wishlist response"""
    id: UUID
    user_id: UUID
    items: List[WishlistItemResponse] = []
    created_at: datetime
    updated_at: datetime

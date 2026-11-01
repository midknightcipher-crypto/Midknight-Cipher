"""
Address-related Pydantic schemas
"""
from datetime import datetime
from typing import Optional
from pydantic import BaseModel, Field
from uuid import UUID

from app.schemas.common import BaseSchema


class AddressBase(BaseSchema):
    """Base address fields"""
    full_name: str = Field(..., max_length=255)
    phone: str = Field(..., max_length=20)
    address_line1: str = Field(..., max_length=255)
    address_line2: Optional[str] = Field(None, max_length=255)
    city: str = Field(..., max_length=100)
    state: str = Field(..., max_length=100)
    postal_code: str = Field(..., max_length=20)
    country: str = Field(default="India", max_length=100)


class AddressCreate(AddressBase):
    """Schema for address creation"""
    is_default: bool = False


class AddressUpdate(BaseSchema):
    """Schema for address update"""
    full_name: Optional[str] = Field(None, max_length=255)
    phone: Optional[str] = Field(None, max_length=20)
    address_line1: Optional[str] = Field(None, max_length=255)
    address_line2: Optional[str] = Field(None, max_length=255)
    city: Optional[str] = Field(None, max_length=100)
    state: Optional[str] = Field(None, max_length=100)
    postal_code: Optional[str] = Field(None, max_length=20)
    country: Optional[str] = Field(None, max_length=100)
    is_default: Optional[bool] = None


class AddressResponse(AddressBase):
    """Schema for address response"""
    id: UUID
    user_id: UUID
    is_default: bool
    created_at: datetime
    updated_at: datetime

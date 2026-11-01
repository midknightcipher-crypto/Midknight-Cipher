from datetime import datetime
from decimal import Decimal
from typing import Optional, List
from pydantic import BaseModel, Field
from uuid import UUID

from app.schemas.common import BaseSchema


class OrderItemBase(BaseSchema):
    variant_id: UUID
    product_name: str
    variant_description: str
    quantity: int
    unit_price: Decimal
    total_price: Decimal


class OrderItemCreate(OrderItemBase):
    pass


class OrderItemResponse(OrderItemBase):
    id: UUID
    order_id: UUID
    discount_amount: Decimal
    created_at: datetime


class OrderBase(BaseSchema):
    user_id: Optional[UUID] = None
    shipping_address_id: UUID
    billing_address_id: UUID
    delivery_method: Optional[str] = None
    payment_method: Optional[str] = None
    coupon_code: Optional[str] = None
    notes: Optional[str] = None


class OrderCreate(OrderBase):
    items: List[OrderItemCreate]
    subtotal: Decimal
    discount_amount: Decimal = 0
    shipping_amount: Decimal = 0
    tax_amount: Decimal = 0
    total_amount: Decimal


class OrderResponse(OrderBase):
    id: UUID
    order_number: str
    status: str
    currency: str
    subtotal: Decimal
    discount_amount: Decimal
    shipping_amount: Decimal
    tax_amount: Decimal
    total_amount: Decimal
    created_at: datetime
    updated_at: datetime


class OrderDetailResponse(OrderResponse):
    items: List[OrderItemResponse] = []

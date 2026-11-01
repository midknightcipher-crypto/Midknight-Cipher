from datetime import datetime
from decimal import Decimal
from typing import Optional
from pydantic import BaseModel, Field
from uuid import UUID

from app.schemas.common import BaseSchema


class PaymentBase(BaseSchema):
    order_id: UUID
    provider: str
    amount: Decimal
    currency: str = "INR"


class PaymentCreate(PaymentBase):
    transaction_id: str
    provider_metadata: Optional[str] = None


class PaymentResponse(PaymentBase):
    id: UUID
    status: str
    transaction_id: str
    provider_metadata: Optional[str]
    created_at: datetime
    updated_at: datetime


class InitiatePaymentRequest(BaseSchema):
    order_id: UUID
    amount: Decimal
    currency: str = "INR"
    method: str = "razorpay"


class InitiatePaymentResponse(BaseSchema):
    order_id: UUID
    payment_id: str
    amount: Decimal
    currency: str
    key_id: str
    callback_url: str


class WebhookEvent(BaseSchema):
    event: str
    payload: dict
    signature: str

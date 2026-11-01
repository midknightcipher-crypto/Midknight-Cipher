from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel
from sqlalchemy.orm import Session
from uuid import UUID
from typing import Optional

from app.core.deps import get_db, get_current_admin_user
from app.modules.auth.models import User
from app.modules.orders.models import Payment, PaymentStatus

router = APIRouter()


class PaymentResponse(BaseModel):
    id: str
    order_id: str
    provider: str
    amount: float
    currency: str
    status: str
    transaction_id: str
    created_at: Optional[str]


@router.get("/", response_model=list[PaymentResponse])
async def list_payments(
    skip: int = 0,
    limit: int = 100,
    status_filter: Optional[str] = None,
    provider_filter: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_admin_user)
):
    """List all payments with filters and pagination."""
    query = db.query(Payment)

    if status_filter:
        try:
            status_enum = PaymentStatus(status_filter)
            query = query.filter(Payment.status == status_enum)
        except ValueError:
            pass  # Invalid status, ignore filter

    if provider_filter:
        query = query.filter(Payment.provider == provider_filter)

    payments = query.order_by(Payment.created_at.desc()).offset(skip).limit(limit).all()
    return payments


@router.get("/{payment_id}", response_model=PaymentResponse)
async def get_payment(
    payment_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_admin_user)
):
    """Get a single payment by ID."""
    payment = db.query(Payment).filter(Payment.id == UUID(payment_id)).first()
    if not payment:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Payment not found"
        )
    return payment

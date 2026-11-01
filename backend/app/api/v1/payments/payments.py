from fastapi import APIRouter, Depends, HTTPException, status, Header
from sqlalchemy.orm import Session
from uuid import UUID

from app.core.deps import get_db, get_current_user_id
from app.core.config import settings
from app.modules.orders.models import Payment, PaymentStatus, Order
from app.repositories.payment_repository import PaymentRepository
from app.schemas.payment import (
    InitiatePaymentRequest,
    InitiatePaymentResponse,
    PaymentResponse,
    WebhookEvent
)

router = APIRouter()


def get_payment_repository(db: Session = Depends(get_db)) -> PaymentRepository:
    return PaymentRepository(db)


@router.post("/initiate", response_model=InitiatePaymentResponse)
async def initiate_payment(
    request: InitiatePaymentRequest,
    user_id: str = Depends(get_current_user_id),
    payment_repo = Depends(get_payment_repository),
    db: Session = Depends(get_db)
):
    """Initiate payment for an order."""
    order = db.query(Order).filter(Order.id == request.order_id).first()
    
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    
    if str(order.user_id) != user_id:
        raise HTTPException(status_code=403, detail="Access denied")
    
    if order.total_amount != request.amount:
        raise HTTPException(status_code=400, detail="Amount mismatch")
    
    # For MVP, return mock response (replace with actual Razorpay integration)
    import secrets
    payment_id = f"pay_{secrets.token_hex(16)}"
    
    return InitiatePaymentResponse(
        order_id=order.id,
        payment_id=payment_id,
        amount=request.amount,
        currency=request.currency,
        key_id=settings.RAZORPAY_KEY_ID or "rzp_test_placeholder",
        callback_url=f"{settings.BACKEND_URL}/api/v1/payments/callback"
    )


@router.post("/callback")
async def payment_callback(
    payment_id: str,
    order_id: str,
    status: str,
    payment_repo = Depends(get_payment_repository),
    db: Session = Depends(get_db)
):
    """Handle payment callback from gateway."""
    payment = payment_repo.get_by_transaction_id(payment_id)
    
    if not payment:
        # Create payment record
        payment = Payment(
            order_id=UUID(order_id),
            provider="razorpay",
            amount=0,  # Will fetch from order
            currency="INR",
            status=PaymentStatus.PENDING,
            transaction_id=payment_id
        )
        payment = payment_repo.create(payment)
    
    if status == "success":
        payment_repo.mark_completed(str(payment.id), order_id)
    elif status == "failed":
        payment_repo.update_status(str(payment.id), PaymentStatus.FAILED)
    
    return {"status": "success"}


@router.get("/{payment_id}", response_model=PaymentResponse)
async def get_payment(
    payment_id: str,
    user_id: str = Depends(get_current_user_id),
    payment_repo = Depends(get_payment_repository)
):
    """Get payment details."""
    payment = payment_repo.get_by_id(payment_id)
    
    if not payment:
        raise HTTPException(status_code=404, detail="Payment not found")
    
    return payment


@router.post("/webhook")
async def payment_webhook(
    event: WebhookEvent,
    x_razorpay_signature: str = Header(None, alias="X-Razorpay-Signature"),
    payment_repo = Depends(get_payment_repository),
    db: Session = Depends(get_db)
):
    """Handle Razorpay webhook events."""
    # TODO: Verify webhook signature
    # TODO: Process different event types (payment.captured, payment.failed, etc.)
    
    if event.event == "payment.captured":
        payment_id = event.payload.get("payment", {}).get("entity", {}).get("id")
        order_id = event.payload.get("payment", {}).get("entity", {}).get("notes", {}).get("order_id")
        
        if payment_id and order_id:
            payment = payment_repo.get_by_transaction_id(payment_id)
            if payment:
                payment_repo.mark_completed(str(payment.id), order_id)
    
    return {"status": "ok"}

from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel
from sqlalchemy.orm import Session
from uuid import UUID
from typing import Optional

from app.core.deps import get_db, get_current_admin_user
from app.modules.auth.models import User
from sqlalchemy import func

router = APIRouter()


class CustomerResponse(BaseModel):
    id: str
    email: str
    first_name: Optional[str]
    last_name: Optional[str]
    phone: Optional[str]
    is_verified: bool
    is_admin: bool
    created_at: Optional[str]
    total_orders: int
    lifetime_spend: float


@router.get("/", response_model=list[CustomerResponse])
async def list_customers(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_admin_user)
):
    """List all customers with filters and pagination."""
    # Get users who are not admins (customers)
    query = db.query(User).filter(User.is_admin == False)
    users = query.offset(skip).limit(limit).all()

    # Add order counts and lifetime spend
    result = []
    for user in users:
        # Count orders
        from app.modules.orders.models import Order, Payment, PaymentStatus
        order_count = db.query(func.count(Order.id)).filter(Order.user_id == user.id).scalar()

        # Calculate lifetime spend
        lifetime_spend = db.query(
            func.sum(Payment.amount)
        ).join(Order, Order.id == Payment.order_id).filter(
            Order.user_id == user.id,
            Payment.status == PaymentStatus.COMPLETED
        ).scalar() or 0

        user_dict = {
            "id": str(user.id),
            "email": user.email,
            "first_name": user.first_name,
            "last_name": user.last_name,
            "phone": user.phone,
            "is_verified": user.is_verified,
            "is_admin": user.is_admin,
            "created_at": user.created_at.isoformat() if user.created_at else None,
            "total_orders": order_count,
            "lifetime_spend": float(lifetime_spend)
        }
        result.append(CustomerResponse(**user_dict))

    return result


@router.get("/{customer_id}")
async def get_customer(
    customer_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_admin_user)
):
    """Get customer with full details including addresses and recent orders."""
    user = db.query(User).filter(User.id == UUID(customer_id)).first()
    if not user:
        raise HTTPException(status_code=404, detail="Customer not found")

    # Get addresses
    from app.modules.auth.models import Address
    addresses = db.query(Address).filter(Address.user_id == user.id).all()

    # Get recent orders
    from app.modules.orders.models import Order
    orders = db.query(Order).filter(Order.user_id == user.id).order_by(Order.created_at.desc()).limit(10).all()

    # Count orders
    order_count = db.query(func.count(Order.id)).filter(Order.user_id == user.id).scalar()

    # Calculate lifetime spend
    from app.modules.orders.models import Payment, PaymentStatus
    lifetime_spend = db.query(
        func.sum(Payment.amount)
    ).join(Order, Order.id == Payment.order_id).filter(
        Order.user_id == user.id,
        Payment.status == PaymentStatus.COMPLETED
    ).scalar() or 0

    return {
        "user": user,
        "addresses": addresses,
        "recent_orders": orders,
        "total_orders": order_count,
        "lifetime_spend": float(lifetime_spend)
    }

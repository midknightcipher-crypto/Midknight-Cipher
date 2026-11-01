from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel
from sqlalchemy.orm import Session
from uuid import UUID
from typing import Optional

from app.core.deps import get_db, get_current_admin_user
from app.modules.auth.models import User
from app.modules.orders.models import Order, OrderStatus

router = APIRouter()


class OrderResponse(BaseModel):
    id: str
    order_number: str
    status: str
    total_amount: float
    payment_method: Optional[str]
    created_at: Optional[str]


class OrderStatusUpdate(BaseModel):
    status: str
    notes: Optional[str] = None


@router.get("/")
async def list_orders(
    skip: int = 0,
    limit: int = 50,
    status_filter: Optional[str] = None,
    search: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_admin_user)
):
    """List all orders with filters, search, and pagination."""
    query = db.query(Order)

    if status_filter:
        try:
            status_enum = OrderStatus(status_filter)
            query = query.filter(Order.status == status_enum)
        except ValueError:
            pass

    if search:
        query = query.filter(Order.order_number.ilike(f"%{search}%"))

    total = query.count()
    orders = query.order_by(Order.created_at.desc()).offset(skip).limit(limit).all()

    return {
        "items": orders,
        "total": total,
        "skip": skip,
        "limit": limit
    }


@router.get("/{order_id}")
async def get_order(
    order_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_admin_user)
):
    """Get a single order by ID with full details."""
    order = db.query(Order).filter(Order.id == UUID(order_id)).first()
    if not order:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Order not found"
        )
    
    # Get order items
    from app.modules.orders.models import OrderItem
    items = db.query(OrderItem).filter(OrderItem.order_id == order.id).all()
    
    # Get shipping and billing addresses
    from app.modules.auth.models import Address
    shipping_address = db.query(Address).filter(Address.id == order.shipping_address_id).first()
    billing_address = db.query(Address).filter(Address.id == order.billing_address_id).first()
    
    # Get payment
    from app.modules.orders.models import Payment
    payment = db.query(Payment).filter(Payment.order_id == order.id).first()
    
    # Get status history
    from app.modules.orders.models import OrderStatusHistory
    status_history = db.query(OrderStatusHistory).filter(
        OrderStatusHistory.order_id == order.id
    ).order_by(OrderStatusHistory.created_at).all()
    
    return {
        "order": order,
        "items": items,
        "shipping_address": shipping_address,
        "billing_address": billing_address,
        "payment": payment,
        "status_history": status_history
    }


@router.patch("/{order_id}/status")
async def update_order_status(
    order_id: str,
    status_update: OrderStatusUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_admin_user)
):
    """Update order status."""
    order = db.query(Order).filter(Order.id == UUID(order_id)).first()
    if not order:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Order not found"
        )

    # Validate status
    try:
        new_status = OrderStatus(status_update.status)
    except ValueError:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Invalid status. Valid values: {[s.value for s in OrderStatus]}"
        )

    # TODO: Add status transition validation
    # For now, allow any status change

    # Create status history entry
    from app.modules.orders.models import OrderStatusHistory
    history = OrderStatusHistory(
        order_id=order.id,
        from_status=order.status.value,
        to_status=new_status.value,
        notes=status_update.notes
    )
    db.add(history)

    # Update order status
    order.status = new_status
    db.commit()
    db.refresh(order)

    return {"message": "Order status updated successfully", "status": new_status.value}

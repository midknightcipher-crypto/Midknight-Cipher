from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from uuid import UUID

from app.core.deps import get_db, get_current_user_id, get_cart_repository
from app.modules.orders.models import Order, OrderItem, OrderStatus
from app.modules.auth.models import User
from app.modules.cart.models import Cart
from app.repositories.order_repository import OrderRepository
from app.schemas.order import OrderCreate, OrderDetailResponse

router = APIRouter()


def get_order_repository(db: Session = Depends(get_db)) -> OrderRepository:
    return OrderRepository(db)


@router.post("/", response_model=OrderDetailResponse, status_code=status.HTTP_201_CREATED)
async def create_order(
    order_data: OrderCreate,
    user_id: str = Depends(get_current_user_id),
    order_repo = Depends(get_order_repository),
    db: Session = Depends(get_db)
):
    """Create a new order from cart."""
    order_number = order_repo.generate_order_number()
    
    order = Order(
        order_number=order_number,
        user_id=user_id,
        status=OrderStatus.PENDING_PAYMENT,
        currency="INR",
        **order_data.model_dump(exclude={"items"})
    )
    
    order = order_repo.create(order)
    
    for item_data in order_data.items:
        order_item = OrderItem(
            order_id=order.id,
            **item_data.model_dump()
        )
        db.add(order_item)
    
    db.commit()
    db.refresh(order)
    
    order_repo.add_status_history(str(order.id), None, OrderStatus.PENDING_PAYMENT, "Order created")
    
    return order


@router.get("/{order_id}", response_model=OrderDetailResponse)
async def get_order(
    order_id: str,
    user_id: str = Depends(get_current_user_id),
    order_repo = Depends(get_order_repository)
):
    """Get order by ID."""
    order = order_repo.get_by_id(order_id)
    
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    
    if str(order.user_id) != user_id:
        raise HTTPException(status_code=403, detail="Access denied")
    
    return order


@router.get("/", response_model=list[OrderDetailResponse])
async def list_orders(
    user_id: str = Depends(get_current_user_id),
    order_repo = Depends(get_order_repository),
    skip: int = 0,
    limit: int = 100
):
    """List user's orders."""
    return order_repo.get_by_user_id(user_id, skip, limit)

from typing import Optional
from sqlalchemy.orm import Session
from datetime import datetime
import secrets

from app.modules.orders.models import Order, OrderItem, OrderStatus, OrderStatusHistory


class OrderRepository:
    def __init__(self, db: Session):
        self.db = db
    
    def create(self, order: Order) -> Order:
        self.db.add(order)
        self.db.commit()
        self.db.refresh(order)
        return order
    
    def get_by_id(self, order_id: str) -> Optional[Order]:
        return self.db.query(Order).filter(Order.id == order_id).first()
    
    def get_by_order_number(self, order_number: str) -> Optional[Order]:
        return self.db.query(Order).filter(Order.order_number == order_number).first()
    
    def get_by_user_id(self, user_id: str, skip: int = 0, limit: int = 100):
        return self.db.query(Order).filter(Order.user_id == user_id).offset(skip).limit(limit).all()
    
    def generate_order_number(self) -> str:
        prefix = "MC"
        timestamp = datetime.utcnow().strftime("%Y%m%d")
        random_suffix = secrets.token_hex(3).upper()
        return f"{prefix}-{timestamp}-{random_suffix}"
    
    def add_status_history(self, order_id: str, from_status: str, to_status: str, notes: str = None):
        history = OrderStatusHistory(
            order_id=order_id,
            from_status=from_status,
            to_status=to_status,
            notes=notes
        )
        self.db.add(history)
        self.db.commit()

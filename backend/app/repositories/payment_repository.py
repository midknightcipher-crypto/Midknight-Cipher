from typing import Optional
from sqlalchemy.orm import Session

from app.modules.orders.models import Payment, PaymentStatus, Order, OrderStatus


class PaymentRepository:
    def __init__(self, db: Session):
        self.db = db
    
    def create(self, payment: Payment) -> Payment:
        self.db.add(payment)
        self.db.commit()
        self.db.refresh(payment)
        return payment
    
    def get_by_id(self, payment_id: str) -> Optional[Payment]:
        return self.db.query(Payment).filter(Payment.id == payment_id).first()
    
    def get_by_order_id(self, order_id: str) -> Optional[Payment]:
        return self.db.query(Payment).filter(Payment.order_id == order_id).first()
    
    def get_by_transaction_id(self, transaction_id: str) -> Optional[Payment]:
        return self.db.query(Payment).filter(Payment.transaction_id == transaction_id).first()
    
    def update_status(self, payment_id: str, status: PaymentStatus) -> Payment:
        payment = self.get_by_id(payment_id)
        if payment:
            payment.status = status
            self.db.commit()
            self.db.refresh(payment)
        return payment
    
    def mark_completed(self, payment_id: str, order_id: str):
        payment = self.update_status(payment_id, PaymentStatus.COMPLETED)
        order = self.db.query(Order).filter(Order.id == order_id).first()
        if order:
            old_status = order.status
            order.status = OrderStatus.PAID
            self.db.commit()
            
            from app.repositories.order_repository import OrderRepository
            order_repo = OrderRepository(self.db)
            order_repo.add_status_history(order_id, old_status, OrderStatus.PAID, "Payment completed")
        
        return payment

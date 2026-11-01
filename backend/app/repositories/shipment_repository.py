"""
Shipment repository for database operations
"""
from typing import Optional
from sqlalchemy.orm import Session

from app.modules.orders.models import Shipment


class ShipmentRepository:
    """Repository for shipment database operations"""
    
    def __init__(self, db: Session):
        self.db = db
    
    def create(self, shipment: Shipment) -> Shipment:
        """Create a new shipment"""
        self.db.add(shipment)
        self.db.commit()
        self.db.refresh(shipment)
        return shipment
    
    def get_by_id(self, shipment_id: str) -> Optional[Shipment]:
        """Get shipment by ID"""
        return self.db.query(Shipment).filter(Shipment.id == shipment_id).first()
    
    def get_by_tracking_number(self, tracking_number: str) -> Optional[Shipment]:
        """Get shipment by tracking number"""
        return self.db.query(Shipment).filter(Shipment.tracking_number == tracking_number).first()
    
    def tracking_number_exists(self, tracking_number: str) -> bool:
        """Check if tracking number already exists"""
        return self.db.query(Shipment).filter(Shipment.tracking_number == tracking_number).first() is not None
    
    def get_order_shipment(self, order_id: str) -> Optional[Shipment]:
        """Get shipment for an order"""
        return self.db.query(Shipment).filter(Shipment.order_id == order_id).first()
    
    def update(self, shipment: Shipment) -> Shipment:
        """Update shipment"""
        self.db.commit()
        self.db.refresh(shipment)
        return shipment
    
    def update_status(self, shipment: Shipment, status: str) -> Shipment:
        """Update shipment status"""
        shipment.status = status
        self.db.commit()
        self.db.refresh(shipment)
        return shipment

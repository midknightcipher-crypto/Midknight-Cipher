"""
Address repository for database operations
"""
from typing import Optional
from sqlalchemy.orm import Session
from sqlalchemy import and_

from app.modules.auth.models import Address


class AddressRepository:
    """Repository for address-related database operations"""
    
    def __init__(self, db: Session):
        self.db = db
    
    def create(self, address: Address) -> Address:
        """Create a new address"""
        self.db.add(address)
        self.db.commit()
        self.db.refresh(address)
        return address
    
    def get_by_id(self, address_id: str) -> Optional[Address]:
        """Get address by ID"""
        return self.db.query(Address).filter(Address.id == address_id).first()
    
    def get_user_addresses(self, user_id: str) -> list[Address]:
        """Get all addresses for a user"""
        return self.db.query(Address).filter(Address.user_id == user_id).all()
    
    def get_user_default_address(self, user_id: str) -> Optional[Address]:
        """Get user's default address"""
        return self.db.query(Address).filter(
            and_(Address.user_id == user_id, Address.is_default == True)
        ).first()
    
    def update(self, address: Address) -> Address:
        """Update address"""
        self.db.commit()
        self.db.refresh(address)
        return address
    
    def delete(self, address: Address) -> None:
        """Delete address"""
        self.db.delete(address)
        self.db.commit()
    
    def set_default(self, user_id: str, address_id: str) -> None:
        """Set a specific address as default for user"""
        # First, unset all default addresses for this user
        self.db.query(Address).filter(
            and_(Address.user_id == user_id, Address.is_default == True)
        ).update({"is_default": False})
        
        # Then set the new default
        address = self.get_by_id(address_id)
        if address and address.user_id == user_id:
            address.is_default = True
            self.db.commit()

"""
Wishlist repository for database operations
"""
from typing import Optional
from sqlalchemy.orm import Session
from sqlalchemy import and_

from app.modules.commerce.models import Wishlist, WishlistItem


class WishlistRepository:
    """Repository for wishlist database operations"""
    
    def __init__(self, db: Session):
        self.db = db
    
    def create(self, wishlist: Wishlist) -> Wishlist:
        """Create a new wishlist"""
        self.db.add(wishlist)
        self.db.commit()
        self.db.refresh(wishlist)
        return wishlist
    
    def get_by_id(self, wishlist_id: str) -> Optional[Wishlist]:
        """Get wishlist by ID"""
        return self.db.query(Wishlist).filter(Wishlist.id == wishlist_id).first()
    
    def get_user_wishlist(self, user_id: str) -> Optional[Wishlist]:
        """Get user's wishlist"""
        return self.db.query(Wishlist).filter(Wishlist.user_id == user_id).first()
    
    def get_or_create_user_wishlist(self, user_id: str) -> Wishlist:
        """Get user's wishlist or create if doesn't exist"""
        wishlist = self.get_user_wishlist(user_id)
        if not wishlist:
            wishlist = Wishlist(user_id=user_id)
            self.create(wishlist)
        return wishlist
    
    def add_item(self, wishlist_item: WishlistItem) -> WishlistItem:
        """Add item to wishlist"""
        self.db.add(wishlist_item)
        self.db.commit()
        self.db.refresh(wishlist_item)
        return wishlist_item
    
    def get_wishlist_item(self, wishlist_id: str, product_id: str) -> Optional[WishlistItem]:
        """Get specific wishlist item"""
        return self.db.query(WishlistItem).filter(
            and_(WishlistItem.wishlist_id == wishlist_id, WishlistItem.product_id == product_id)
        ).first()
    
    def item_exists(self, wishlist_id: str, product_id: str) -> bool:
        """Check if item already exists in wishlist"""
        return self.get_wishlist_item(wishlist_id, product_id) is not None
    
    def remove_item(self, wishlist_item: WishlistItem) -> None:
        """Remove item from wishlist"""
        self.db.delete(wishlist_item)
        self.db.commit()

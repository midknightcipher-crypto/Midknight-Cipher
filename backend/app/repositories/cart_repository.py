"""
Cart repository for database operations
"""
from typing import Optional
from sqlalchemy.orm import Session
from sqlalchemy import and_

from app.modules.cart.models import Cart, CartItem


class CartRepository:
    """Repository for cart database operations"""
    
    def __init__(self, db: Session):
        self.db = db
    
    def create(self, cart: Cart) -> Cart:
        """Create a new cart"""
        self.db.add(cart)
        self.db.commit()
        self.db.refresh(cart)
        return cart
    
    def get_by_id(self, cart_id: str) -> Optional[Cart]:
        """Get cart by ID"""
        return self.db.query(Cart).filter(Cart.id == cart_id).first()
    
    def get_by_user_id(self, user_id: str) -> Optional[Cart]:
        """Get cart by user ID"""
        return self.db.query(Cart).filter(Cart.user_id == user_id).first()
    
    def get_by_session_id(self, session_id: str) -> Optional[Cart]:
        """Get cart by session ID (for guest carts)"""
        return self.db.query(Cart).filter(Cart.session_id == session_id).first()
    
    def get_or_create_cart(self, user_id: Optional[str] = None, session_id: str = None) -> Cart:
        """Get existing cart or create new one"""
        if user_id:
            cart = self.get_by_user_id(user_id)
            if cart:
                return cart
        
        if session_id:
            cart = self.get_by_session_id(session_id)
            if cart:
                return cart
        
        # Create new cart
        cart = Cart(user_id=user_id, session_id=session_id)
        return self.create(cart)
    
    def add_item(self, cart: Cart, variant_id: str, quantity: int, price: float) -> CartItem:
        """Add item to cart or update quantity if exists"""
        # Check if item already exists
        existing_item = self.db.query(CartItem).filter(
            and_(
                CartItem.cart_id == cart.id,
                CartItem.variant_id == variant_id
            )
        ).first()
        
        if existing_item:
            # Update quantity
            existing_item.quantity += quantity
            self.db.commit()
            self.db.refresh(existing_item)
            return existing_item
        else:
            # Create new item
            item = CartItem(
                cart_id=cart.id,
                variant_id=variant_id,
                quantity=quantity,
                price_at_add=price
            )
            self.db.add(item)
            self.db.commit()
            self.db.refresh(item)
            return item
    
    def update_item_quantity(self, cart_id: str, variant_id: str, quantity: int) -> Optional[CartItem]:
        """Update cart item quantity"""
        item = self.db.query(CartItem).filter(
            and_(
                CartItem.cart_id == cart_id,
                CartItem.variant_id == variant_id
            )
        ).first()
        
        if item:
            item.quantity = quantity
            self.db.commit()
            self.db.refresh(item)
            return item
        return None
    
    def remove_item(self, cart_id: str, variant_id: str) -> bool:
        """Remove item from cart"""
        item = self.db.query(CartItem).filter(
            and_(
                CartItem.cart_id == cart_id,
                CartItem.variant_id == variant_id
            )
        ).first()
        
        if item:
            self.db.delete(item)
            self.db.commit()
            return True
        return False
    
    def clear_cart(self, cart_id: str) -> bool:
        """Clear all items from cart"""
        items = self.db.query(CartItem).filter(CartItem.cart_id == cart_id).all()
        for item in items:
            self.db.delete(item)
        self.db.commit()
        return True
    
    def delete(self, cart: Cart) -> None:
        """Delete cart"""
        self.db.delete(cart)
        self.db.commit()

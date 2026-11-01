"""
User repository for database operations
"""
from typing import Optional
from sqlalchemy.orm import Session
from sqlalchemy import and_, or_

from app.modules.auth.models import User


class UserRepository:
    """Repository for user-related database operations"""
    
    def __init__(self, db: Session):
        self.db = db
    
    def create(self, user: User) -> User:
        """Create a new user"""
        self.db.add(user)
        self.db.commit()
        self.db.refresh(user)
        return user
    
    def get_by_id(self, user_id: str) -> Optional[User]:
        """Get user by ID"""
        return self.db.query(User).filter(User.id == user_id).first()
    
    def get_by_email(self, email: str) -> Optional[User]:
        """Get user by email"""
        return self.db.query(User).filter(User.email == email).first()
    
    def email_exists(self, email: str) -> bool:
        """Check if email already exists"""
        return self.db.query(User).filter(User.email == email).first() is not None
    
    def update(self, user: User) -> User:
        """Update user"""
        self.db.commit()
        self.db.refresh(user)
        return user
    
    def delete(self, user: User) -> None:
        """Delete user"""
        self.db.delete(user)
        self.db.commit()
    
    def list(self, skip: int = 0, limit: int = 100) -> list[User]:
        """List users with pagination"""
        return self.db.query(User).offset(skip).limit(limit).all()
    
    def count(self) -> int:
        """Count total users"""
        return self.db.query(User).count()

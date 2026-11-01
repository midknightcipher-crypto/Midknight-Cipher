"""
Core dependency injection for FastAPI
"""
from typing import Generator, Optional
from fastapi import Depends, Header, HTTPException, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import decode_token
from app.repositories.user_repository import UserRepository
from app.repositories.refresh_token_repository import RefreshTokenRepository
from app.repositories.cart_repository import CartRepository
from app.repositories.payment_repository import PaymentRepository
from app.modules.auth.models import User


def get_user_repository(db: Session = Depends(get_db)) -> UserRepository:
    """Dependency to get user repository"""
    return UserRepository(db)


def get_refresh_token_repository(db: Session = Depends(get_db)) -> RefreshTokenRepository:
    """Dependency to get refresh token repository"""
    return RefreshTokenRepository(db)


def get_cart_repository(db: Session = Depends(get_db)) -> CartRepository:
    """Dependency to get cart repository"""
    return CartRepository(db)


def get_payment_repository(db: Session = Depends(get_db)) -> PaymentRepository:
    """Dependency to get payment repository"""
    return PaymentRepository(db)


def get_current_user_id(
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db)
) -> Optional[str]:
    """
    Dependency to get current user ID from JWT token.
    Returns None if no token or invalid token (for optional auth).
    """
    if not authorization:
        return None
    
    if not authorization.startswith("Bearer "):
        return None
    
    token = authorization.replace("Bearer ", "")
    payload = decode_token(token)
    
    if not payload:
        return None
    
    return payload.get("sub")


def get_current_user_id_required(
    user_id: Optional[str] = Depends(get_current_user_id),
    db: Session = Depends(get_db)
) -> str:
    """
    Dependency to get current user ID (required).
    Raises 401 if not authenticated.
    """
    if not user_id:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Not authenticated"
        )
    
    # Verify user exists
    user_repo = UserRepository(db)
    user = user_repo.get_by_id(user_id)
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User not found"
        )
    
    return user_id


def get_current_user(
    user_id: str = Depends(get_current_user_id_required),
    db: Session = Depends(get_db)
) -> User:
    """
    Dependency to get current user object (required).
    Raises 401 if not authenticated.
    """
    user_repo = UserRepository(db)
    user = user_repo.get_by_id(user_id)

    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User not found"
        )

    return user


def get_current_admin_user(
    user: User = Depends(get_current_user)
) -> User:
    """
    Dependency to get current admin user.
    Raises 403 if user is not an admin.
    """
    if not user.is_admin:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="User does not have admin privileges"
        )
    return user

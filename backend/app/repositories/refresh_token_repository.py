"""
Refresh token repository for database operations
"""
from typing import Optional
from datetime import datetime
from sqlalchemy.orm import Session
from sqlalchemy import and_

from app.modules.auth.models import RefreshToken


class RefreshTokenRepository:
    """Repository for refresh token database operations"""
    
    def __init__(self, db: Session):
        self.db = db
    
    def create(self, refresh_token: RefreshToken) -> RefreshToken:
        """Create a new refresh token"""
        self.db.add(refresh_token)
        self.db.commit()
        self.db.refresh(refresh_token)
        return refresh_token
    
    def get_by_id(self, token_id: str) -> Optional[RefreshToken]:
        """Get refresh token by ID"""
        return self.db.query(RefreshToken).filter(RefreshToken.id == token_id).first()
    
    def get_by_token(self, token: str) -> Optional[RefreshToken]:
        """Get refresh token by token string"""
        return self.db.query(RefreshToken).filter(RefreshToken.token == token).first()
    
    def get_user_active_tokens(self, user_id: str) -> list[RefreshToken]:
        """Get all active (non-revoked, non-expired) tokens for a user"""
        return self.db.query(RefreshToken).filter(
            and_(
                RefreshToken.user_id == user_id,
                RefreshToken.is_revoked == False,
                RefreshToken.expires_at > datetime.utcnow()
            )
        ).all()
    
    def update(self, token: RefreshToken) -> RefreshToken:
        """Update a refresh token"""
        self.db.commit()
        self.db.refresh(token)
        return token

    def revoke_token(self, token: RefreshToken) -> RefreshToken:
        """Revoke a refresh token"""
        token.is_revoked = True
        self.db.commit()
        self.db.refresh(token)
        return token
    
    def revoke_all_user_tokens(self, user_id: str) -> None:
        """Revoke all tokens for a user"""
        self.db.query(RefreshToken).filter(
            and_(RefreshToken.user_id == user_id, RefreshToken.is_revoked == False)
        ).update({"is_revoked": True})
        self.db.commit()
    
    def delete(self, token: RefreshToken) -> None:
        """Delete refresh token"""
        self.db.delete(token)
        self.db.commit()
    
    def delete_expired_tokens(self) -> int:
        """Delete all expired tokens"""
        result = self.db.query(RefreshToken).filter(
            RefreshToken.expires_at < datetime.utcnow()
        ).delete()
        self.db.commit()
        return result

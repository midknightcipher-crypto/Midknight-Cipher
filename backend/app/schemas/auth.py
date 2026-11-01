"""
Authentication and user-related Pydantic schemas
"""
from datetime import datetime
from typing import Optional
from pydantic import BaseModel, Field, field_validator, EmailStr
from uuid import UUID

from app.schemas.common import BaseSchema


class UserBase(BaseSchema):
    """Base user fields"""
    email: EmailStr
    first_name: Optional[str] = Field(None, max_length=100)
    last_name: Optional[str] = Field(None, max_length=100)
    phone: Optional[str] = Field(None, max_length=20)


class UserCreate(UserBase):
    """Schema for user registration"""
    password: str = Field(..., min_length=8, max_length=128)
    
    @field_validator('password')
    @classmethod
    def validate_password(cls, v: str) -> str:
        """Validate password strength"""
        if not any(c.isupper() for c in v):
            raise ValueError('Password must contain at least one uppercase letter')
        if not any(c.islower() for c in v):
            raise ValueError('Password must contain at least one lowercase letter')
        if not any(c.isdigit() for c in v):
            raise ValueError('Password must contain at least one digit')
        return v


class UserUpdate(BaseSchema):
    """Schema for user profile update"""
    first_name: Optional[str] = Field(None, max_length=100)
    last_name: Optional[str] = Field(None, max_length=100)
    phone: Optional[str] = Field(None, max_length=20)


class UserResponse(UserBase):
    """Schema for user response (excludes password)"""
    id: UUID
    is_verified: bool
    created_at: datetime
    updated_at: datetime


class UserLogin(BaseSchema):
    """Schema for user login"""
    email: EmailStr
    password: str


class TokenResponse(BaseSchema):
    """Schema for token response"""
    access_token: str
    refresh_token: str


class AuthResponse(BaseSchema):
    """Schema for authentication response with user and tokens"""
    user: UserResponse
    access_token: str
    refresh_token: str


class RefreshTokenRequest(BaseSchema):
    """Schema for refresh token request"""
    refresh_token: str


class ForgotPasswordRequest(BaseSchema):
    """Schema for forgot password request"""
    email: EmailStr


class ResetPasswordRequest(BaseSchema):
    """Schema for reset password request"""
    token: str
    new_password: str = Field(..., min_length=8, max_length=128)
    
    @field_validator('new_password')
    @classmethod
    def validate_password(cls, v: str) -> str:
        """Validate password strength"""
        if not any(c.isupper() for c in v):
            raise ValueError('Password must contain at least one uppercase letter')
        if not any(c.islower() for c in v):
            raise ValueError('Password must contain at least one lowercase letter')
        if not any(c.isdigit() for c in v):
            raise ValueError('Password must contain at least one digit')
        return v


class VerifyEmailRequest(BaseSchema):
    """Schema for email verification request"""
    token: str

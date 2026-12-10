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
    password: Optional[str] = Field(None, min_length=8, max_length=128)
    
    @field_validator('password')
    @classmethod
    def validate_password(cls, v: Optional[str]) -> Optional[str]:
        """Validate password strength if provided"""
        if v is None:
            return v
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


class SendOtpRequest(BaseSchema):
    """Schema for sending OTP to phone"""
    phone: str = Field(..., min_length=10, max_length=20)


class VerifyOtpRequest(BaseSchema):
    """Schema for verifying OTP"""
    phone: str = Field(..., min_length=10, max_length=20)
    otp: str = Field(..., min_length=6, max_length=6)


class LoginWithOtpRequest(BaseSchema):
    """Schema for login with OTP"""
    phone: str = Field(..., min_length=10, max_length=20)
    otp: str = Field(..., min_length=6, max_length=6)


class SendEmailOtpRequest(BaseSchema):
    """Schema for sending OTP to email"""
    email: EmailStr


class VerifyEmailOtpRequest(BaseSchema):
    """Schema for verifying email OTP"""
    email: EmailStr
    otp: str = Field(..., min_length=6, max_length=6)


class LoginWithEmailOtpRequest(BaseSchema):
    """Schema for login with email OTP"""
    email: EmailStr
    otp: str = Field(..., min_length=6, max_length=6)


class RegisterWithOtpRequest(BaseSchema):
    """Schema for passwordless registration with email or phone OTP"""
    email: Optional[EmailStr] = None
    phone: Optional[str] = Field(None, min_length=10, max_length=20)
    first_name: Optional[str] = Field(None, max_length=100)
    last_name: Optional[str] = Field(None, max_length=100)
    otp: str = Field(..., min_length=6, max_length=6)
    auth_method: str = Field(default="email")  # email or phone


class OAuthCallbackRequest(BaseSchema):
    """Schema for OAuth callback"""
    provider: str = Field(..., description="OAuth provider: google, apple, etc.")
    code: str = Field(..., description="OAuth authorization code")
    redirect_uri: Optional[str] = None


class OAuthRegisterRequest(BaseSchema):
    """Schema for completing OAuth registration with additional info"""
    provider: str
    provider_user_id: str
    email: EmailStr
    first_name: Optional[str] = None
    last_name: Optional[str] = None

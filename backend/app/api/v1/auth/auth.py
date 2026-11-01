from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, EmailStr
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
import secrets

from app.core.deps import get_db, get_user_repository, get_refresh_token_repository
from app.core.security import (
    create_access_token,
    create_refresh_token,
    get_password_hash,
    verify_password
)
from app.modules.auth.models import User, RefreshToken
from app.schemas.auth import (
    UserCreate,
    UserLogin,
    AuthResponse,
    TokenResponse,
    RefreshTokenRequest,
    ForgotPasswordRequest,
    ResetPasswordRequest,
    VerifyEmailRequest
)
from app.services.email_service import email_service

router = APIRouter()


@router.post("/register", response_model=AuthResponse, status_code=status.HTTP_201_CREATED)
async def register(
    user_data: UserCreate,
    db: Session = Depends(get_db),
    user_repo = Depends(get_user_repository),
    refresh_token_repo = Depends(get_refresh_token_repository)
):
    """
    Register a new user.
    """
    # Check if email already exists
    if user_repo.email_exists(user_data.email):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )

    # Create new user
    user = User(
        email=user_data.email,
        password_hash=get_password_hash(user_data.password),
        first_name=user_data.first_name,
        last_name=user_data.last_name,
        phone=user_data.phone,
        is_verified=False,  # Require email verification
        is_admin=False
    )

    user = user_repo.create(user)

    # Generate tokens
    access_token = create_access_token(subject=str(user.id))
    refresh_token_str = create_refresh_token(subject=str(user.id))

    # Store refresh token in database
    expires_at = datetime.utcnow() + timedelta(days=7)
    refresh_token = RefreshToken(
        user_id=user.id,
        token=refresh_token_str,
        expires_at=expires_at,
        is_revoked=False
    )
    refresh_token_repo.create(refresh_token)

    # Send verification email
    verification_token = secrets.token_urlsafe(32)
    email_service.send_verification_email(user.email, verification_token)

    return AuthResponse(
        user={
            "id": str(user.id),
            "email": user.email,
            "first_name": user.first_name,
            "last_name": user.last_name,
            "phone": user.phone,
            "is_verified": user.is_verified,
            "created_at": user.created_at,
            "updated_at": user.updated_at
        },
        access_token=access_token,
        refresh_token=refresh_token_str
    )


@router.post("/login", response_model=AuthResponse)
async def login(
    credentials: UserLogin,
    db: Session = Depends(get_db),
    user_repo = Depends(get_user_repository),
    refresh_token_repo = Depends(get_refresh_token_repository)
):
    """
    Login with email and password.
    """
    # Query user by email
    user = user_repo.get_by_email(credentials.email)

    # Verify user exists
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )

    # Verify password
    if not verify_password(credentials.password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )

    # Generate tokens
    access_token = create_access_token(subject=str(user.id))
    refresh_token_str = create_refresh_token(subject=str(user.id))

    # Store refresh token in database
    expires_at = datetime.utcnow() + timedelta(days=7)
    refresh_token = RefreshToken(
        user_id=user.id,
        token=refresh_token_str,
        expires_at=expires_at,
        is_revoked=False
    )
    refresh_token_repo.create(refresh_token)

    return AuthResponse(
        user={
            "id": str(user.id),
            "email": user.email,
            "first_name": user.first_name,
            "last_name": user.last_name,
            "phone": user.phone,
            "is_verified": user.is_verified,
            "created_at": user.created_at,
            "updated_at": user.updated_at
        },
        access_token=access_token,
        refresh_token=refresh_token_str
    )


@router.post("/refresh", response_model=TokenResponse)
async def refresh_token(
    request: RefreshTokenRequest,
    db: Session = Depends(get_db),
    user_repo = Depends(get_user_repository),
    refresh_token_repo = Depends(get_refresh_token_repository)
):
    """
    Refresh access token using refresh token.
    """
    # Verify refresh token exists and is valid
    token_record = refresh_token_repo.get_by_token(request.refresh_token)

    if not token_record:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid refresh token"
        )

    if token_record.is_revoked:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Refresh token has been revoked"
        )

    if token_record.expires_at < datetime.utcnow():
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Refresh token has expired"
        )

    # Verify user exists
    user = user_repo.get_by_id(str(token_record.user_id))
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User not found"
        )

    # Generate new access token
    access_token = create_access_token(subject=str(user.id))

    # Generate new refresh token (token rotation)
    new_refresh_token_str = create_refresh_token(subject=str(user.id))
    expires_at = datetime.utcnow() + timedelta(days=7)

    # Revoke old token
    token_record.is_revoked = True
    refresh_token_repo.update(token_record)

    # Create new refresh token
    new_refresh_token = RefreshToken(
        user_id=user.id,
        token=new_refresh_token_str,
        expires_at=expires_at,
        is_revoked=False
    )
    refresh_token_repo.create(new_refresh_token)

    return TokenResponse(
        access_token=access_token,
        refresh_token=new_refresh_token_str
    )


@router.post("/logout")
async def logout(
    request: RefreshTokenRequest,
    db: Session = Depends(get_db),
    refresh_token_repo = Depends(get_refresh_token_repository)
):
    """
    Logout by revoking refresh token.
    """
    token_record = refresh_token_repo.get_by_token(request.refresh_token)

    if token_record:
        token_record.is_revoked = True
        refresh_token_repo.update(token_record)

    return {"message": "Successfully logged out"}


@router.post("/verify-email")
async def verify_email(
    request: VerifyEmailRequest,
    db: Session = Depends(get_db),
    user_repo = Depends(get_user_repository)
):
    """
    Verify email using verification token.
    TODO: Implement verification token storage and validation.
    """
    # TODO: Implement verification token logic
    # For now, this is a placeholder
    raise HTTPException(
        status_code=status.HTTP_501_NOT_IMPLEMENTED,
        detail="Email verification not yet implemented"
    )


@router.post("/resend-verification")
async def resend_verification(
    email: EmailStr,
    db: Session = Depends(get_db),
    user_repo = Depends(get_user_repository)
):
    """
    Resend verification email.
    TODO: Implement email sending logic.
    """
    user = user_repo.get_by_email(email)

    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )

    if user.is_verified:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already verified"
        )

    # Send verification email
    verification_token = secrets.token_urlsafe(32)
    email_service.send_verification_email(user.email, verification_token)

    return {"message": "Verification email sent"}


@router.post("/forgot-password")
async def forgot_password(
    request: ForgotPasswordRequest,
    db: Session = Depends(get_db),
    user_repo = Depends(get_user_repository)
):
    """
    Request password reset.
    TODO: Implement password reset token generation and email sending.
    """
    user = user_repo.get_by_email(request.email)

    if not user:
        # Always return success to prevent email enumeration
        return {"message": "If the email exists, a password reset link has been sent"}

    # Generate password reset token and send email
    reset_token = secrets.token_urlsafe(32)
    email_service.send_password_reset_email(user.email, reset_token)

    return {"message": "If the email exists, a password reset link has been sent"}


@router.post("/reset-password")
async def reset_password(
    request: ResetPasswordRequest,
    db: Session = Depends(get_db),
    user_repo = Depends(get_user_repository)
):
    """
    Reset password using reset token.
    TODO: Implement password reset token validation.
    """
    # TODO: Implement password reset token logic
    # For now, this is a placeholder
    raise HTTPException(
        status_code=status.HTTP_501_NOT_IMPLEMENTED,
        detail="Password reset not yet implemented"
    )

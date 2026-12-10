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
    VerifyEmailRequest,
    SendOtpRequest,
    VerifyOtpRequest,
    LoginWithOtpRequest,
    SendEmailOtpRequest,
    VerifyEmailOtpRequest,
    LoginWithEmailOtpRequest,
    RegisterWithOtpRequest,
    OAuthCallbackRequest,
    OAuthRegisterRequest
)
from app.services.email_service import email_service
from app.services.oauth_service import oauth_service

router = APIRouter()


@router.post("/register", response_model=AuthResponse, status_code=status.HTTP_201_CREATED)
async def register(
    user_data: UserCreate,
    db: Session = Depends(get_db),
    user_repo = Depends(get_user_repository),
    refresh_token_repo = Depends(get_refresh_token_repository)
):
    """
    Register a new user. Password is optional for passwordless flow.
    """
    # Check if email already exists
    if user_repo.email_exists(user_data.email):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )

    # Create new user
    password_hash = get_password_hash(user_data.password) if user_data.password else None
    user = User(
        email=user_data.email,
        password_hash=password_hash,
        first_name=user_data.first_name,
        last_name=user_data.last_name,
        phone=user_data.phone,
        is_verified=False,  # Require email verification
        is_admin=False,
        auth_provider="email"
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


@router.post("/send-otp")
async def send_otp(
    request: SendOtpRequest,
    db: Session = Depends(get_db),
    user_repo = Depends(get_user_repository)
):
    """
    Send OTP to phone number for verification/login.
    In production, this would send an SMS. For dev, returns the OTP.
    """
    import secrets
    from datetime import datetime, timedelta
    from app.core.security import get_password_hash

    # Generate 6-digit OTP
    otp = str(secrets.randbelow(1000000)).zfill(6)
    otp_hash = get_password_hash(otp)
    expires_at = datetime.utcnow() + timedelta(minutes=5)

    # Check if user exists with this phone
    user = db.query(User).filter(User.phone == request.phone).first()

    if user:
        # Update existing user's OTP
        user.phone_otp = otp_hash
        user.phone_otp_expires_at = expires_at
    else:
        # For registration flow, we could create a temp user or just return the OTP
        # For now, we'll create a minimal user entry if not exists
        user = User(
            email=f"{request.phone}@temp.local",  # Temporary email
            password_hash=get_password_hash(secrets.token_urlsafe(32)),
            phone=request.phone,
            phone_otp=otp_hash,
            phone_otp_expires_at=expires_at,
            phone_verified=False,
            is_verified=False,
            is_admin=False
        )
        db.add(user)

    db.commit()

    # In production, send SMS here
    # For dev, return OTP in response
    return {
        "message": "OTP sent successfully",
        "otp": otp  # DEV ONLY - remove in production
    }


@router.post("/verify-otp")
async def verify_otp(
    request: VerifyOtpRequest,
    db: Session = Depends(get_db)
):
    """
    Verify OTP without logging in (for registration flow).
    """
    from app.core.security import verify_password
    from datetime import datetime

    user = db.query(User).filter(User.phone == request.phone).first()

    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Phone number not found"
        )

    if not user.phone_otp or not user.phone_otp_expires_at:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="No OTP sent to this number"
        )

    if user.phone_otp_expires_at < datetime.utcnow():
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="OTP has expired"
        )

    if not verify_password(request.otp, user.phone_otp):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid OTP"
        )

    # Mark phone as verified
    user.phone_verified = True
    user.phone_otp = None
    user.phone_otp_expires_at = None
    db.commit()

    return {"verified": True, "message": "Phone verified successfully"}


@router.post("/login-phone", response_model=AuthResponse)
async def login_with_otp(
    request: LoginWithOtpRequest,
    db: Session = Depends(get_db),
    user_repo = Depends(get_user_repository),
    refresh_token_repo = Depends(get_refresh_token_repository)
):
    """
    Login using phone number and OTP.
    """
    from app.core.security import verify_password
    from datetime import datetime

    user = db.query(User).filter(User.phone == request.phone).first()

    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Phone number not registered"
        )

    if not user.phone_otp or not user.phone_otp_expires_at:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="No OTP sent. Please request OTP first."
        )

    if user.phone_otp_expires_at < datetime.utcnow():
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="OTP has expired"
        )

    if not verify_password(request.otp, user.phone_otp):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid OTP"
        )

    # Clear OTP after successful login
    user.phone_otp = None
    user.phone_otp_expires_at = None
    user.phone_verified = True
    db.commit()

    # Generate tokens
    access_token = create_access_token(subject=str(user.id))
    refresh_token_str = create_refresh_token(subject=str(user.id))

    # Store refresh token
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


@router.post("/send-email-otp")
async def send_email_otp(
    request: SendEmailOtpRequest,
    db: Session = Depends(get_db)
):
    """
    Send OTP to email for passwordless login/registration.
    In production, this would send an email. For dev, returns the OTP.
    """
    import secrets
    from datetime import datetime, timedelta
    from app.core.security import get_password_hash

    # Generate 6-digit OTP
    otp = str(secrets.randbelow(1000000)).zfill(6)
    otp_hash = get_password_hash(otp)
    expires_at = datetime.utcnow() + timedelta(minutes=5)

    # Check if user exists with this email
    user = db.query(User).filter(User.email == request.email).first()

    if user:
        # Update existing user's OTP
        user.email_otp = otp_hash
        user.email_otp_expires_at = expires_at
    else:
        # For registration flow, create a minimal user entry
        user = User(
            email=request.email,
            password_hash=None,  # Passwordless
            email_otp=otp_hash,
            email_otp_expires_at=expires_at,
            email_verified=False,
            phone_verified=False,
            is_verified=False,
            is_admin=False,
            auth_provider="email"
        )
        db.add(user)

    db.commit()

    # In production, send email here
    # For dev, return OTP in response
    return {
        "message": "OTP sent successfully",
        "otp": otp  # DEV ONLY - remove in production
    }


@router.post("/verify-email-otp")
async def verify_email_otp(
    request: VerifyEmailOtpRequest,
    db: Session = Depends(get_db)
):
    """
    Verify email OTP without logging in (for registration flow).
    """
    from app.core.security import verify_password
    from datetime import datetime

    user = db.query(User).filter(User.email == request.email).first()

    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Email not found"
        )

    if not user.email_otp or not user.email_otp_expires_at:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="No OTP sent to this email"
        )

    if user.email_otp_expires_at < datetime.utcnow():
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="OTP has expired"
        )

    if not verify_password(request.otp, user.email_otp):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid OTP"
        )

    # Mark email as verified
    user.email_verified = True
    user.email_otp = None
    user.email_otp_expires_at = None
    db.commit()

    return {"verified": True, "message": "Email verified successfully"}


@router.post("/login-email-otp", response_model=AuthResponse)
async def login_with_email_otp(
    request: LoginWithEmailOtpRequest,
    db: Session = Depends(get_db),
    user_repo = Depends(get_user_repository),
    refresh_token_repo = Depends(get_refresh_token_repository)
):
    """
    Login using email and OTP (passwordless).
    """
    from app.core.security import verify_password
    from datetime import datetime

    user = db.query(User).filter(User.email == request.email).first()

    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Email not registered"
        )

    if not user.email_otp or not user.email_otp_expires_at:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="No OTP sent. Please request OTP first."
        )

    if user.email_otp_expires_at < datetime.utcnow():
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="OTP has expired"
        )

    if not verify_password(request.otp, user.email_otp):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid OTP"
        )

    # Clear OTP after successful login
    user.email_otp = None
    user.email_otp_expires_at = None
    user.email_verified = True
    user.is_verified = True
    db.commit()

    # Generate tokens
    access_token = create_access_token(subject=str(user.id))
    refresh_token_str = create_refresh_token(subject=str(user.id))

    # Store refresh token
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


@router.post("/register-otp", response_model=AuthResponse)
async def register_with_otp(
    request: RegisterWithOtpRequest,
    db: Session = Depends(get_db),
    user_repo = Depends(get_user_repository),
    refresh_token_repo = Depends(get_refresh_token_repository)
):
    """
    Passwordless registration using email or phone OTP.
    """
    from app.core.security import verify_password
    from datetime import datetime

    if request.auth_method == "email":
        if not request.email:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email is required for email registration"
            )
        user = db.query(User).filter(User.email == request.email).first()
        identifier = request.email
        otp_field = "email_otp"
        otp_expires_field = "email_otp_expires_at"
    elif request.auth_method == "phone":
        if not request.phone:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Phone is required for phone registration"
            )
        user = db.query(User).filter(User.phone == request.phone).first()
        identifier = request.phone
        otp_field = "phone_otp"
        otp_expires_field = "phone_otp_expires_at"
    else:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid auth method. Use 'email' or 'phone'"
        )

    if user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"{request.auth_method.capitalize()} already registered"
        )

    # For new users, check if OTP was sent and stored
    # In a real implementation, you'd verify the OTP first via /verify-email-otp or /verify-otp
    # For simplicity, we'll allow registration with valid OTP
    temp_user = db.query(User).filter(
        (User.email == request.email if request.email else False) |
        (User.phone == request.phone if request.phone else False)
    ).first()

    if not temp_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="No OTP sent. Please request OTP first."
        )

    # Verify OTP
    otp_value = getattr(temp_user, otp_field)
    otp_expires = getattr(temp_user, otp_expires_field)

    if not otp_value or not otp_expires:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="No OTP sent. Please request OTP first."
        )

    if otp_expires < datetime.utcnow():
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="OTP has expired"
        )

    if not verify_password(request.otp, otp_value):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid OTP"
        )

    # Update user with registration details
    temp_user.first_name = request.first_name
    temp_user.last_name = request.last_name
    if request.auth_method == "email":
        temp_user.email_verified = True
    else:
        temp_user.phone_verified = True
    temp_user.is_verified = True
    temp_user.email_otp = None
    temp_user.email_otp_expires_at = None
    temp_user.phone_otp = None
    temp_user.phone_otp_expires_at = None
    db.commit()

    # Generate tokens
    access_token = create_access_token(subject=str(temp_user.id))
    refresh_token_str = create_refresh_token(subject=str(temp_user.id))

    # Store refresh token
    expires_at = datetime.utcnow() + timedelta(days=7)
    refresh_token = RefreshToken(
        user_id=temp_user.id,
        token=refresh_token_str,
        expires_at=expires_at,
        is_revoked=False
    )
    refresh_token_repo.create(refresh_token)

    return AuthResponse(
        user={
            "id": str(temp_user.id),
            "email": temp_user.email,
            "first_name": temp_user.first_name,
            "last_name": temp_user.last_name,
            "phone": temp_user.phone,
            "is_verified": temp_user.is_verified,
            "created_at": temp_user.created_at,
            "updated_at": temp_user.updated_at
        },
        access_token=access_token,
        refresh_token=refresh_token_str
    )


@router.post("/oauth/google", response_model=AuthResponse)
async def oauth_google(
    request: OAuthCallbackRequest,
    db: Session = Depends(get_db),
    user_repo = Depends(get_user_repository),
    refresh_token_repo = Depends(get_refresh_token_repository)
):
    """
    Handle Google OAuth callback
    """
    from datetime import datetime, timedelta

    # Exchange code for user info
    user_info = await oauth_service.get_google_user_info(request.code)

    if not user_info:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Failed to get user info from Google"
        )

    google_id = user_info.get("id")
    email = user_info.get("email")
    first_name = user_info.get("given_name")
    last_name = user_info.get("family_name")

    if not email:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email is required from Google"
        )

    # Check if user exists with this Google ID
    user = db.query(User).filter(
        User.auth_provider == "google",
        User.auth_provider_id == google_id
    ).first()

    if user:
        # Update user info
        user.first_name = first_name or user.first_name
        user.last_name = last_name or user.last_name
        user.email_verified = True
        user.is_verified = True
        db.commit()
    else:
        # Check if user exists with this email
        existing_user = db.query(User).filter(User.email == email).first()
        if existing_user:
            # Link Google account to existing user
            existing_user.auth_provider = "google"
            existing_user.auth_provider_id = google_id
            existing_user.email_verified = True
            existing_user.is_verified = True
            db.commit()
            user = existing_user
        else:
            # Create new user
            user = User(
                email=email,
                password_hash=None,
                first_name=first_name,
                last_name=last_name,
                email_verified=True,
                phone_verified=False,
                is_verified=True,
                is_admin=False,
                auth_provider="google",
                auth_provider_id=google_id
            )
            db.add(user)
            db.commit()

    # Generate tokens
    access_token = create_access_token(subject=str(user.id))
    refresh_token_str = create_refresh_token(subject=str(user.id))

    # Store refresh token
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


@router.post("/oauth/apple", response_model=AuthResponse)
async def oauth_apple(
    request: OAuthRegisterRequest,
    db: Session = Depends(get_db),
    user_repo = Depends(get_user_repository),
    refresh_token_repo = Depends(get_refresh_token_repository)
):
    """
    Handle Apple Sign In
    """
    from datetime import datetime, timedelta

    # Verify Apple identity token
    user_info = await oauth_service.verify_apple_identity_token(request.provider_user_id)

    if not user_info:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Failed to verify Apple identity token"
        )

    apple_id = user_info.get("sub")
    email = request.email  # Apple only provides email on first sign-in

    if not apple_id:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Apple ID is required"
        )

    # Check if user exists with this Apple ID
    user = db.query(User).filter(
        User.auth_provider == "apple",
        User.auth_provider_id == apple_id
    ).first()

    if user:
        # Update user info
        user.first_name = request.first_name or user.first_name
        user.last_name = request.last_name or user.last_name
        user.email_verified = True
        user.is_verified = True
        db.commit()
    else:
        # Check if user exists with this email
        if email:
            existing_user = db.query(User).filter(User.email == email).first()
            if existing_user:
                # Link Apple account to existing user
                existing_user.auth_provider = "apple"
                existing_user.auth_provider_id = apple_id
                existing_user.email_verified = True
                existing_user.is_verified = True
                db.commit()
                user = existing_user

        if not user:
            # Create new user
            user = User(
                email=email or f"{apple_id}@privaterelay.appleid.com",
                password_hash=None,
                first_name=request.first_name,
                last_name=request.last_name,
                email_verified=True,
                phone_verified=False,
                is_verified=True,
                is_admin=False,
                auth_provider="apple",
                auth_provider_id=apple_id
            )
            db.add(user)
            db.commit()

    # Generate tokens
    access_token = create_access_token(subject=str(user.id))
    refresh_token_str = create_refresh_token(subject=str(user.id))

    # Store refresh token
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


@router.get("/oauth/google/url")
async def get_google_oauth_url():
    """
    Get Google OAuth authorization URL
    """
    return {"url": oauth_service.get_google_auth_url()}

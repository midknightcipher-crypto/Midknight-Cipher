from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, EmailStr
from sqlalchemy.orm import Session

from app.core.deps import get_db, get_user_repository
from app.core.security import create_access_token, verify_password
from app.modules.auth.models import User

router = APIRouter()


class AdminLoginRequest(BaseModel):
    email: EmailStr
    password: str


class AdminLoginResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: dict


@router.post("/login", response_model=AdminLoginResponse)
async def admin_login(
    request: AdminLoginRequest,
    db: Session = Depends(get_db),
    user_repo = Depends(get_user_repository)
):
    """
    Admin login endpoint.
    Only users with is_admin=True can access the admin panel.
    """
    # Query user by email
    user = user_repo.get_by_email(request.email)

    # Verify user exists
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )

    # Verify password
    if not verify_password(request.password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )

    # Verify user is admin
    if not user.is_admin:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="User does not have admin privileges"
        )

    # Generate access token
    access_token = create_access_token(subject=str(user.id))

    return AdminLoginResponse(
        access_token=access_token,
        user={
            "id": str(user.id),
            "email": user.email,
            "first_name": user.first_name,
            "last_name": user.last_name,
            "is_admin": user.is_admin
        }
    )


@router.post("/logout")
async def admin_logout():
    """
    Admin logout endpoint.
    Client should discard the token.
    """
    return {"message": "Successfully logged out"}

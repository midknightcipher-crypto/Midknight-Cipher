from fastapi import APIRouter, Depends, HTTPException, status, Header
from pydantic import BaseModel
from sqlalchemy.orm import Session
from typing import Optional
from uuid import UUID

from app.core.deps import get_db, get_current_user_id, get_user_repository, get_cart_repository
from app.modules.cart.models import Cart
from app.modules.catalog.models import ProductVariant
from app.repositories.cart_repository import CartRepository
from app.schemas.cart import (
    CartDetailResponse,
    AddToCartRequest,
    UpdateCartItemRequest,
    CartItemResponse
)

router = APIRouter()





@router.get("/", response_model=CartDetailResponse)
async def get_cart(
    session_id: Optional[str] = Header(None, alias="X-Session-ID"),
    user_id: Optional[str] = Depends(get_current_user_id),
    cart_repo = Depends(get_cart_repository),
    db: Session = Depends(get_db)
):
    """
    Get current cart (authenticated or guest).
    """
    if user_id:
        cart = cart_repo.get_by_user_id(user_id)
    elif session_id:
        cart = cart_repo.get_by_session_id(session_id)
    else:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Either user authentication or session ID required"
        )

    if not cart:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Cart not found"
        )

    return cart


@router.post("/", response_model=CartDetailResponse, status_code=status.HTTP_201_CREATED)
async def create_cart(
    session_id: Optional[str] = Header(None, alias="X-Session-ID"),
    user_id: Optional[str] = Depends(get_current_user_id),
    cart_repo = Depends(get_cart_repository)
):
    """
    Create a new cart.
    """
    if not user_id and not session_id:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Either user_id or session_id required"
        )

    # Generate session ID if not provided
    if not session_id:
        import secrets
        session_id = secrets.token_urlsafe(32)

    cart = cart_repo.get_or_create_cart(user_id=user_id, session_id=session_id)
    return cart


@router.post("/items", response_model=CartItemResponse)
async def add_to_cart(
    request: AddToCartRequest,
    session_id: Optional[str] = Header(None, alias="X-Session-ID"),
    user_id: Optional[str] = Depends(get_current_user_id),
    cart_repo = Depends(get_cart_repository),
    db: Session = Depends(get_db)
):
    """
    Add item to cart.
    """
    # Get or create cart
    if not session_id:
        import secrets
        session_id = secrets.token_urlsafe(32)

    cart = cart_repo.get_or_create_cart(user_id=user_id, session_id=session_id)

    # Get variant to get price
    variant = db.query(ProductVariant).filter(
        ProductVariant.id == request.variant_id
    ).first()

    if not variant:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Product variant not found"
        )

    if not variant.is_active:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Product variant is not available"
        )

    # Add item to cart
    cart_item = cart_repo.add_item(
        cart=cart,
        variant_id=str(request.variant_id),
        quantity=request.quantity,
        price=float(variant.price)
    )

    return cart_item


@router.put("/items/{variant_id}", response_model=CartItemResponse)
async def update_cart_item(
    variant_id: str,
    request: UpdateCartItemRequest,
    session_id: Optional[str] = Header(None, alias="X-Session-ID"),
    user_id: Optional[str] = Depends(get_current_user_id),
    cart_repo = Depends(get_cart_repository),
    db: Session = Depends(get_db)
):
    """
    Update cart item quantity.
    """
    # Get cart
    if user_id:
        cart = cart_repo.get_by_user_id(user_id)
    elif session_id:
        cart = cart_repo.get_by_session_id(session_id)
    else:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Either user authentication or session ID required"
        )

    if not cart:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Cart not found"
        )

    # Update item
    cart_item = cart_repo.update_item_quantity(
        cart_id=str(cart.id),
        variant_id=variant_id,
        quantity=request.quantity
    )

    if not cart_item:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Cart item not found"
        )

    return cart_item


@router.delete("/items/{variant_id}")
async def remove_cart_item(
    variant_id: str,
    session_id: Optional[str] = Header(None, alias="X-Session-ID"),
    user_id: Optional[str] = Depends(get_current_user_id),
    cart_repo = Depends(get_cart_repository),
    db: Session = Depends(get_db)
):
    """
    Remove item from cart.
    """
    # Get cart
    if user_id:
        cart = cart_repo.get_by_user_id(user_id)
    elif session_id:
        cart = cart_repo.get_by_session_id(session_id)
    else:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Either user authentication or session ID required"
        )

    if not cart:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Cart not found"
        )

    # Remove item
    success = cart_repo.remove_item(
        cart_id=str(cart.id),
        variant_id=variant_id
    )

    if not success:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Cart item not found"
        )

    return {"message": "Item removed from cart"}


@router.delete("/")
async def clear_cart(
    session_id: Optional[str] = Header(None, alias="X-Session-ID"),
    user_id: Optional[str] = Depends(get_current_user_id),
    cart_repo = Depends(get_cart_repository),
    db: Session = Depends(get_db)
):
    """
    Clear all items from cart.
    """
    # Get cart
    if user_id:
        cart = cart_repo.get_by_user_id(user_id)
    elif session_id:
        cart = cart_repo.get_by_session_id(session_id)
    else:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Either user authentication or session ID required"
    )

    if not cart:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Cart not found"
        )

    # Clear cart
    cart_repo.clear_cart(str(cart.id))

    return {"message": "Cart cleared"}

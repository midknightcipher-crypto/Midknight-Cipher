"""
Pydantic schema tests
"""
import pytest
from pydantic import ValidationError
from uuid import uuid4

from app.schemas.auth import (
    UserCreate, UserUpdate, UserResponse,
    UserLogin, RefreshTokenRequest,
    ForgotPasswordRequest, ResetPasswordRequest
)
from app.schemas.address import AddressCreate, AddressUpdate, AddressResponse
from app.schemas.catalog import (
    CategoryCreate, CategoryUpdate, CategoryResponse,
    ProductCreate, ProductUpdate, ProductResponse,
    ProductVariantCreate, ProductVariantUpdate, ProductVariantResponse
)
from app.schemas.cart import CartItemCreate, CartItemUpdate, CartResponse
from app.schemas.wishlist import WishlistItemCreate, WishlistResponse
from app.schemas.order import OrderCreate, OrderResponse, OrderCancelRequest
from app.schemas.payment import PaymentCreate, PaymentResponse
from app.schemas.common import PaginationParams, PaginationMeta


def test_user_create_valid():
    """Test valid user creation"""
    data = {
        "email": "test@example.com",
        "password": "SecurePass123",
        "first_name": "John",
        "last_name": "Doe"
    }
    user = UserCreate(**data)
    assert user.email == "test@example.com"
    assert user.first_name == "John"


def test_user_create_weak_password():
    """Test that weak passwords are rejected"""
    with pytest.raises(ValidationError) as exc_info:
        UserCreate(email="test@example.com", password="weakpass")
    assert "at least one uppercase letter" in str(exc_info.value).lower()


def test_user_create_password_no_digit():
    """Test that passwords without digits are rejected"""
    with pytest.raises(ValidationError) as exc_info:
        UserCreate(email="test@example.com", password="WeakPass")
    assert "at least one digit" in str(exc_info.value).lower()


def test_address_create_valid():
    """Test valid address creation"""
    data = {
        "full_name": "John Doe",
        "phone": "1234567890",
        "address_line1": "123 Main St",
        "city": "Mumbai",
        "state": "Maharashtra",
        "postal_code": "400001"
    }
    address = AddressCreate(**data)
    assert address.full_name == "John Doe"
    assert address.country == "India"


def test_pagination_params_valid():
    """Test valid pagination parameters"""
    params = PaginationParams(page=1, limit=20)
    assert params.page == 1
    assert params.limit == 20


def test_pagination_params_defaults():
    """Test pagination parameter defaults"""
    params = PaginationParams()
    assert params.page == 1
    assert params.limit == 20


def test_pagination_params_invalid_page():
    """Test that invalid page is rejected"""
    with pytest.raises(ValidationError):
        PaginationParams(page=0)


def test_pagination_params_invalid_limit():
    """Test that invalid limit is rejected"""
    with pytest.raises(ValidationError):
        PaginationParams(limit=101)


def test_product_variant_price_negative():
    """Test that negative prices are rejected"""
    with pytest.raises(ValidationError):
        ProductVariantCreate(
            sku="TEST-SKU",
            color="Black",
            size="M",
            price=-10.00
        )


def test_cart_item_quantity_negative():
    """Test that negative quantities are rejected"""
    with pytest.raises(ValidationError):
        CartItemCreate(
            variant_id=uuid4(),
            quantity=-1,
            price_at_add=10.00
        )


def test_cart_item_quantity_zero():
    """Test that zero quantity is rejected"""
    with pytest.raises(ValidationError):
        CartItemCreate(
            variant_id=uuid4(),
            quantity=0,
            price_at_add=10.00
        )


if __name__ == "__main__":
    pytest.main([__file__, "-v"])

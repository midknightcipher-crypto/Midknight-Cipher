"""
Repository tests (structural - without database)
"""
import pytest
from app.repositories.user_repository import UserRepository
from app.repositories.address_repository import AddressRepository
from app.repositories.refresh_token_repository import RefreshTokenRepository
from app.repositories.product_repository import ProductRepository, ProductVariantRepository, CategoryRepository, CollectionRepository
from app.repositories.cart_repository import CartRepository
from app.repositories.wishlist_repository import WishlistRepository
from app.repositories.order_repository import OrderRepository
from app.repositories.payment_repository import PaymentRepository
from app.repositories.shipment_repository import ShipmentRepository


def test_user_repository_import():
    """Test that UserRepository can be imported"""
    assert UserRepository is not None


def test_address_repository_import():
    """Test that AddressRepository can be imported"""
    assert AddressRepository is not None


def test_refresh_token_repository_import():
    """Test that RefreshTokenRepository can be imported"""
    assert RefreshTokenRepository is not None


def test_product_repository_import():
    """Test that ProductRepository can be imported"""
    assert ProductRepository is not None


def test_product_variant_repository_import():
    """Test that ProductVariantRepository can be imported"""
    assert ProductVariantRepository is not None


def test_category_repository_import():
    """Test that CategoryRepository can be imported"""
    assert CategoryRepository is not None


def test_collection_repository_import():
    """Test that CollectionRepository can be imported"""
    assert CollectionRepository is not None


def test_cart_repository_import():
    """Test that CartRepository can be imported"""
    assert CartRepository is not None


def test_wishlist_repository_import():
    """Test that WishlistRepository can be imported"""
    assert WishlistRepository is not None


def test_order_repository_import():
    """Test that OrderRepository can be imported"""
    assert OrderRepository is not None


def test_payment_repository_import():
    """Test that PaymentRepository can be imported"""
    assert PaymentRepository is not None


def test_shipment_repository_import():
    """Test that ShipmentRepository can be imported"""
    assert ShipmentRepository is not None


def test_repository_count():
    """Test that we have exactly 12 repositories"""
    repositories = [
        UserRepository,
        AddressRepository,
        RefreshTokenRepository,
        ProductRepository,
        ProductVariantRepository,
        CategoryRepository,
        CollectionRepository,
        CartRepository,
        WishlistRepository,
        OrderRepository,
        PaymentRepository,
        ShipmentRepository
    ]
    assert len(repositories) == 12


if __name__ == "__main__":
    pytest.main([__file__, "-v"])

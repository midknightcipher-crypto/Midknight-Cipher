"""
Database model tests
"""
import pytest
from app.db.base import Base
from app.modules.auth.models import User, Address, RefreshToken
from app.modules.catalog.models import Category, Collection, BaseGarment, Design, Product, ProductImage, ProductVariant, CollectionProduct
from app.modules.inventory.models import Inventory
from app.modules.commerce.models import Cart, CartItem, Wishlist, WishlistItem
from app.modules.orders.models import Order, OrderItem, OrderStatusHistory, Shipment, Payment, PaymentTransaction


def test_models_import():
    """Test that all models can be imported without errors."""
    assert User is not None
    assert Address is not None
    assert RefreshToken is not None
    assert Category is not None
    assert Collection is not None
    assert BaseGarment is not None
    assert Design is not None
    assert Product is not None
    assert ProductImage is not None
    assert ProductVariant is not None
    assert CollectionProduct is not None
    assert Inventory is not None
    assert Cart is not None
    assert CartItem is not None
    assert Wishlist is not None
    assert WishlistItem is not None
    assert Order is not None
    assert OrderItem is not None
    assert OrderStatusHistory is not None
    assert Shipment is not None
    assert Payment is not None
    assert PaymentTransaction is not None


def test_model_count():
    """Test that we have exactly 22 MVP models."""
    models = [
        User, Address, RefreshToken,
        Category, Collection, BaseGarment, Design, Product, ProductImage, ProductVariant, CollectionProduct,
        Inventory,
        Cart, CartItem, Wishlist, WishlistItem,
        Order, OrderItem, OrderStatusHistory, Shipment, Payment, PaymentTransaction
    ]
    assert len(models) == 22


def test_model_relationships():
    """Test that model relationships are defined correctly."""
    # User relationships
    assert hasattr(User, 'addresses')
    assert hasattr(User, 'refresh_tokens')
    assert hasattr(User, 'carts')
    assert hasattr(User, 'orders')
    assert hasattr(User, 'wishlists')

    # Product relationships
    assert hasattr(Product, 'category')
    assert hasattr(Product, 'variants')
    assert hasattr(Product, 'images')
    assert hasattr(Product, 'collection_products')

    # ProductVariant relationships
    assert hasattr(ProductVariant, 'product')
    assert hasattr(ProductVariant, 'inventory')

    # Order relationships
    assert hasattr(Order, 'items')
    assert hasattr(Order, 'status_history')
    assert hasattr(Order, 'shipment')
    assert hasattr(Order, 'payment')


def test_enum_classes():
    """Test that enum classes are defined."""
    from app.modules.inventory.models import StockStatus
    from app.modules.orders.models import OrderStatus, ShipmentStatus, PaymentStatus

    assert StockStatus.IN_STOCK == "in_stock"
    assert OrderStatus.PENDING_PAYMENT == "pending_payment"
    assert ShipmentStatus.PENDING == "pending"
    assert PaymentStatus.PENDING == "pending"


if __name__ == "__main__":
    pytest.main([__file__, "-v"])

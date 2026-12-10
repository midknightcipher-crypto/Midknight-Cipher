"""
Identity domain models
"""
from sqlalchemy import Column, String, Boolean, DateTime, ForeignKey, Index
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship

from app.db.base import Base, TimestampMixin


class User(Base, TimestampMixin):
    __tablename__ = "users"

    email = Column(String(255), unique=True, nullable=False, index=True)
    password_hash = Column(String(255), nullable=True)  # Nullable for passwordless auth
    first_name = Column(String(100))
    last_name = Column(String(100))
    phone = Column(String(20))
    phone_otp = Column(String(6))
    phone_otp_expires_at = Column(DateTime(timezone=True))
    phone_verified = Column(Boolean, default=False, nullable=False)
    email_otp = Column(String(6))
    email_otp_expires_at = Column(DateTime(timezone=True))
    email_verified = Column(Boolean, default=False, nullable=False)
    auth_provider = Column(String(50), default="email")  # email, google, apple, etc.
    auth_provider_id = Column(String(255))  # OAuth user ID
    is_verified = Column(Boolean, default=False, nullable=False)
    is_admin = Column(Boolean, default=False, nullable=False, index=True)

    # Relationships
    addresses = relationship("Address", back_populates="user", cascade="all, delete-orphan")
    refresh_tokens = relationship("RefreshToken", back_populates="user", cascade="all, delete-orphan")
    carts = relationship("Cart", back_populates="user", cascade="all, delete-orphan")
    orders = relationship("Order", back_populates="user", cascade="all, delete-orphan")
    wishlists = relationship("Wishlist", back_populates="user", cascade="all, delete-orphan")
    reviews = relationship("ProductReview", back_populates="user", cascade="all, delete-orphan")
    admin_roles = relationship("AdminRole", secondary="user_roles", back_populates="users")


class Address(Base, TimestampMixin):
    __tablename__ = "addresses"

    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    full_name = Column(String(255), nullable=False)
    phone = Column(String(20), nullable=False)
    address_line1 = Column(String(255), nullable=False)
    address_line2 = Column(String(255))
    city = Column(String(100), nullable=False)
    state = Column(String(100), nullable=False)
    postal_code = Column(String(20), nullable=False)
    country = Column(String(100), default="India", nullable=False)
    is_default = Column(Boolean, default=False, nullable=False)

    # Relationships
    user = relationship("User", back_populates="addresses")
    shipping_orders = relationship("Order", foreign_keys="Order.shipping_address_id", back_populates="shipping_address")
    billing_orders = relationship("Order", foreign_keys="Order.billing_address_id", back_populates="billing_address")


class RefreshToken(Base, TimestampMixin):
    __tablename__ = "refresh_tokens"

    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    token = Column(String(255), unique=True, nullable=False, index=True)
    expires_at = Column(DateTime(timezone=True), nullable=False, index=True)
    is_revoked = Column(Boolean, default=False, nullable=False)

    # Relationships
    user = relationship("User", back_populates="refresh_tokens")

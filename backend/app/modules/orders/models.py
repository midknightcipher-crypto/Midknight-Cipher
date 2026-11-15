"""
Orders domain models
"""
from enum import Enum
from sqlalchemy import Column, String, Boolean, ForeignKey, Numeric, Enum as SQLEnum, DateTime, Index, Text, Integer
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship

from app.db.base import Base, TimestampMixin


class OrderStatus(str, Enum):
    PENDING_PAYMENT = "pending_payment"
    PAID = "paid"
    CONFIRMED = "confirmed"
    PROCESSING = "processing"
    SHIPPED = "shipped"
    DELIVERED = "delivered"
    CANCELLED = "cancelled"
    REFUNDED = "refunded"


class Order(Base, TimestampMixin):
    __tablename__ = "orders"

    order_number = Column(String(50), unique=True, nullable=False, index=True)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="SET NULL"), nullable=True, index=True)  # Nullable for guest orders
    status = Column(
        SQLEnum(OrderStatus, native_enum=False, length=50, values_callable=lambda x: [e.value for e in x]),
        default=OrderStatus.PENDING_PAYMENT,
        nullable=False,
        index=True,
    )
    currency = Column(String(3), default="INR", nullable=False)
    subtotal = Column(Numeric(10, 2), nullable=False)
    discount_amount = Column(Numeric(10, 2), default=0, nullable=False)
    shipping_amount = Column(Numeric(10, 2), default=0, nullable=False)
    tax_amount = Column(Numeric(10, 2), default=0, nullable=False)
    total_amount = Column(Numeric(10, 2), nullable=False)
    shipping_address_id = Column(UUID(as_uuid=True), ForeignKey("addresses.id"), nullable=False, index=True)
    billing_address_id = Column(UUID(as_uuid=True), ForeignKey("addresses.id"), nullable=False, index=True)
    delivery_method = Column(String(50))
    payment_method = Column(String(50))
    coupon_code = Column(String(50))
    notes = Column(Text)

    # Relationships
    user = relationship("User", back_populates="orders")
    shipping_address = relationship("Address", foreign_keys=[shipping_address_id], back_populates="shipping_orders")
    billing_address = relationship("Address", foreign_keys=[billing_address_id], back_populates="billing_orders")
    items = relationship("OrderItem", back_populates="order", cascade="all, delete-orphan")
    status_history = relationship("OrderStatusHistory", back_populates="order", cascade="all, delete-orphan")
    shipment = relationship("Shipment", back_populates="order", uselist=False, cascade="all, delete-orphan")
    payment = relationship("Payment", back_populates="order", uselist=False, cascade="all, delete-orphan")


class OrderItem(Base, TimestampMixin):
    __tablename__ = "order_items"

    order_id = Column(UUID(as_uuid=True), ForeignKey("orders.id", ondelete="CASCADE"), nullable=False, index=True)
    variant_id = Column(UUID(as_uuid=True), ForeignKey("product_variants.id"), nullable=False, index=True)
    product_name = Column(String(255), nullable=False)
    variant_description = Column(String(255), nullable=False)
    quantity = Column(Integer, nullable=False)
    unit_price = Column(Numeric(10, 2), nullable=False)
    total_price = Column(Numeric(10, 2), nullable=False)
    discount_amount = Column(Numeric(10, 2), default=0, nullable=False)

    # Relationships
    order = relationship("Order", back_populates="items")
    variant = relationship("ProductVariant", back_populates="order_items")


class OrderStatusHistory(Base, TimestampMixin):
    __tablename__ = "order_status_history"

    order_id = Column(UUID(as_uuid=True), ForeignKey("orders.id", ondelete="CASCADE"), nullable=False, index=True)
    from_status = Column(String(50))
    to_status = Column(String(50), nullable=False)
    notes = Column(Text)

    # Relationships
    order = relationship("Order", back_populates="status_history")


class ShipmentStatus(str, Enum):
    PENDING = "pending"
    PICKED_UP = "picked_up"
    IN_TRANSIT = "in_transit"
    OUT_FOR_DELIVERY = "out_for_delivery"
    DELIVERED = "delivered"
    RETURNED = "returned"


class Shipment(Base, TimestampMixin):
    __tablename__ = "shipments"

    order_id = Column(UUID(as_uuid=True), ForeignKey("orders.id", ondelete="CASCADE"), nullable=False, index=True)
    provider = Column(String(100))
    tracking_number = Column(String(255), unique=True, nullable=False, index=True)
    tracking_url = Column(String(500))
    status = Column(
        SQLEnum(ShipmentStatus, native_enum=False, length=50, values_callable=lambda x: [e.value for e in x]),
        default=ShipmentStatus.PENDING,
        nullable=False,
    )
    shipped_at = Column(DateTime(timezone=True))
    estimated_delivery = Column(String(50))
    delivered_at = Column(DateTime(timezone=True))

    # Relationships
    order = relationship("Order", back_populates="shipment")


class PaymentStatus(str, Enum):
    PENDING = "pending"
    COMPLETED = "completed"
    FAILED = "failed"
    REFUNDED = "refunded"


class Payment(Base, TimestampMixin):
    __tablename__ = "payments"

    order_id = Column(UUID(as_uuid=True), ForeignKey("orders.id", ondelete="CASCADE"), nullable=False, index=True)
    provider = Column(String(50), nullable=False)  # razorpay, stripe, etc.
    amount = Column(Numeric(10, 2), nullable=False)
    currency = Column(String(3), default="INR", nullable=False)
    status = Column(
        SQLEnum(PaymentStatus, native_enum=False, length=50, values_callable=lambda x: [e.value for e in x]),
        default=PaymentStatus.PENDING,
        nullable=False,
        index=True,
    )
    transaction_id = Column(String(255), unique=True, nullable=False, index=True)
    provider_metadata = Column(String(1000))  # JSON string for provider-specific data

    # Relationships
    order = relationship("Order", back_populates="payment")
    transactions = relationship("PaymentTransaction", back_populates="payment", cascade="all, delete-orphan")


class PaymentTransaction(Base, TimestampMixin):
    __tablename__ = "payment_transactions"

    payment_id = Column(UUID(as_uuid=True), ForeignKey("payments.id", ondelete="CASCADE"), nullable=False, index=True)
    transaction_type = Column(String(20), nullable=False)  # payment, refund, partial_refund
    amount = Column(Numeric(10, 2), nullable=False)
    status = Column(String(20), nullable=False)
    gateway_response = Column(String(2000))  # JSON string for gateway response

    # Relationships
    payment = relationship("Payment", back_populates="transactions")

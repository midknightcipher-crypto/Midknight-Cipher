"""
Inventory domain models
"""
from enum import Enum
from sqlalchemy import Column, Integer, String, Enum as SQLEnum, ForeignKey
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship

from app.db.base import Base, TimestampMixin


class StockStatus(str, Enum):
    IN_STOCK = "in_stock"
    LOW_STOCK = "low_stock"
    OUT_OF_STOCK = "out_of_stock"


class Inventory(Base, TimestampMixin):
    __tablename__ = "inventory"

    variant_id = Column(UUID(as_uuid=True), ForeignKey("product_variants.id", ondelete="CASCADE"), nullable=False, unique=True, index=True)
    quantity = Column(Integer, default=0, nullable=False)
    stock_status = Column(
        SQLEnum(StockStatus, native_enum=False, length=50, values_callable=lambda x: [e.value for e in x]),
        default=StockStatus.IN_STOCK,
        nullable=False,
        index=True,
    )
    low_stock_threshold = Column(Integer, default=10, nullable=False)
    reserved_quantity = Column(Integer, default=0, nullable=False)

    # Relationships
    variant = relationship("ProductVariant", back_populates="inventory")

"""
Catalog domain models
"""
from sqlalchemy import Column, String, Integer, Boolean, ForeignKey, Index, Numeric, Text, CheckConstraint, text
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship

from app.db.base import Base, TimestampMixin


class Category(Base, TimestampMixin):
    __tablename__ = "categories"

    name = Column(String(100), nullable=False)
    slug = Column(String(100), unique=True, nullable=False, index=True)
    description = Column(Text)
    parent_id = Column(UUID(as_uuid=True), ForeignKey("categories.id", ondelete="SET NULL"), nullable=True, index=True)
    sort_order = Column(Integer, default=0, nullable=False)
    is_active = Column(Boolean, default=True, nullable=False, index=True)

    # Relationships
    products = relationship("Product", back_populates="category")
    parent = relationship("Category", remote_side="Category.id", backref="children")


class Collection(Base, TimestampMixin):
    __tablename__ = "collections"

    name = Column(String(100), nullable=False)
    slug = Column(String(100), unique=True, nullable=False, index=True)
    description = Column(Text)
    sort_order = Column(Integer, default=0, nullable=False)
    is_active = Column(Boolean, default=True, nullable=False, index=True)

    # Relationships
    products = relationship("CollectionProduct", back_populates="collection", cascade="all, delete-orphan")


class BaseGarment(Base, TimestampMixin):
    __tablename__ = "base_garments"

    name = Column(String(255), nullable=False)
    description = Column(Text)
    gsm = Column(Integer)  # Grams per square meter
    fit_type = Column(String(50))  # oversized, relaxed, regular, slim
    garment_type = Column(String(100))  # T-Shirt, Hoodie, Jacket, etc.
    care_instructions = Column(Text)


class Design(Base, TimestampMixin):
    __tablename__ = "designs"

    name = Column(String(255), nullable=False)
    description = Column(Text)
    design_code = Column(String(50))


class Product(Base, TimestampMixin):
    __tablename__ = "products"

    name = Column(String(255), nullable=False)
    slug = Column(String(255), unique=True, nullable=False, index=True)
    description = Column(Text)
    category_id = Column(UUID(as_uuid=True), ForeignKey("categories.id"), nullable=False, index=True)
    base_garment_id = Column(UUID(as_uuid=True), ForeignKey("base_garments.id"))
    design_id = Column(UUID(as_uuid=True), ForeignKey("designs.id"))
    is_active = Column(Boolean, default=True, nullable=False, index=True)
    is_featured = Column(Boolean, default=False, nullable=False, index=True)
    is_new = Column(Boolean, default=False, nullable=False, index=True)
    is_bestseller = Column(Boolean, default=False, nullable=False, index=True)
    is_limited = Column(Boolean, default=False, nullable=False, index=True)
    seo_title = Column(String(255))
    seo_description = Column(Text)

    # Relationships
    category = relationship("Category", back_populates="products")
    base_garment = relationship("BaseGarment")
    design = relationship("Design")
    variants = relationship("ProductVariant", back_populates="product", cascade="all, delete-orphan")
    images = relationship("ProductImage", back_populates="product", cascade="all, delete-orphan", order_by="ProductImage.sort_order")
    collection_products = relationship("CollectionProduct", back_populates="product", cascade="all, delete-orphan")
    reviews = relationship("ProductReview", back_populates="product", cascade="all, delete-orphan")


class ProductImage(Base, TimestampMixin):
    __tablename__ = "product_images"

    product_id = Column(UUID(as_uuid=True), ForeignKey("products.id", ondelete="CASCADE"), nullable=False, index=True)
    image_url = Column(String(500), nullable=False)
    alt_text = Column(String(255))
    sort_order = Column(Integer, default=0, nullable=False)
    is_primary = Column(Boolean, default=False, nullable=False)

    # Relationships
    product = relationship("Product", back_populates="images")

    # Note: Single primary image constraint will be added via migration


class ProductVariant(Base, TimestampMixin):
    __tablename__ = "product_variants"

    product_id = Column(UUID(as_uuid=True), ForeignKey("products.id", ondelete="CASCADE"), nullable=False, index=True)
    sku = Column(String(100), unique=True, nullable=False, index=True)
    color = Column(String(50), nullable=False)
    color_code = Column(String(20))
    size = Column(String(10), nullable=False)  # XS, S, M, L, XL, XXL
    price = Column(Numeric(10, 2), nullable=False)
    compare_at_price = Column(Numeric(10, 2))
    weight = Column(Integer)  # GSM
    is_active = Column(Boolean, default=True, nullable=False, index=True)

    # Relationships
    product = relationship("Product", back_populates="variants")
    inventory = relationship("Inventory", back_populates="variant", uselist=False, cascade="all, delete-orphan")
    cart_items = relationship("CartItem", back_populates="variant")
    order_items = relationship("OrderItem", back_populates="variant")


class CollectionProduct(Base, TimestampMixin):
    __tablename__ = "collection_products"

    collection_id = Column(UUID(as_uuid=True), ForeignKey("collections.id", ondelete="CASCADE"), nullable=False, primary_key=True)
    product_id = Column(UUID(as_uuid=True), ForeignKey("products.id", ondelete="CASCADE"), nullable=False, primary_key=True)
    sort_order = Column(Integer, default=0, nullable=False)

    # Relationships
    collection = relationship("Collection", back_populates="products")
    product = relationship("Product", back_populates="collection_products")

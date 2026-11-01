"""
Admin role and permission models
"""
from sqlalchemy import Column, String, Boolean, ForeignKey, Table, Index
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship

from app.db.base import Base, TimestampMixin


# Many-to-many relationship between users and roles
user_roles = Table(
    "user_roles",
    Base.metadata,
    Column("user_id", UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), primary_key=True),
    Column("role_id", UUID(as_uuid=True), ForeignKey("admin_roles.id", ondelete="CASCADE"), primary_key=True),
)

# Many-to-many relationship between roles and permissions
role_permissions = Table(
    "role_permissions",
    Base.metadata,
    Column("role_id", UUID(as_uuid=True), ForeignKey("admin_roles.id", ondelete="CASCADE"), primary_key=True),
    Column("permission_id", UUID(as_uuid=True), ForeignKey("admin_permissions.id", ondelete="CASCADE"), primary_key=True),
)


class AdminRole(Base, TimestampMixin):
    __tablename__ = "admin_roles"

    name = Column(String(50), unique=True, nullable=False, index=True)
    description = Column(String(255))
    is_active = Column(Boolean, default=True, nullable=False)

    # Relationships
    users = relationship("User", secondary=user_roles, back_populates="admin_roles")
    permissions = relationship("AdminPermission", secondary=role_permissions, back_populates="roles")


class AdminPermission(Base, TimestampMixin):
    __tablename__ = "admin_permissions"

    name = Column(String(100), unique=True, nullable=False, index=True)
    resource = Column(String(50), nullable=False, index=True)  # products, orders, customers, etc.
    action = Column(String(50), nullable=False)  # create, read, update, delete
    description = Column(String(255))

    # Relationships
    roles = relationship("AdminRole", secondary=role_permissions, back_populates="permissions")

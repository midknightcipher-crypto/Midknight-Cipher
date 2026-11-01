"""
Common Pydantic schemas used across all domains
"""
from datetime import datetime
from decimal import Decimal
from typing import Generic, TypeVar, Optional, Any
from pydantic import BaseModel, Field, ConfigDict
from uuid import UUID

T = TypeVar('T')


class BaseSchema(BaseModel):
    """Base schema with common configuration"""
    model_config = ConfigDict(
        from_attributes=True,
        populate_by_name=True,
        use_enum_values=True
    )


class SuccessResponse(BaseSchema, Generic[T]):
    """Standard success response wrapper"""
    success: bool = True
    data: T


class ErrorResponse(BaseSchema):
    """Standard error response"""
    success: bool = False
    error: "ErrorDetail"
    request_id: Optional[str] = None


class ErrorDetail(BaseSchema):
    """Error detail structure"""
    code: str
    message: str
    details: Optional[dict[str, Any]] = None


class PaginationParams(BaseSchema):
    """Pagination query parameters"""
    page: int = Field(default=1, ge=1, description="Page number (1-based)")
    limit: int = Field(default=20, ge=1, le=100, description="Items per page")


class PaginationMeta(BaseSchema):
    """Pagination metadata in response"""
    page: int
    limit: int
    total: int
    total_pages: int


class PaginatedResponse(BaseSchema, Generic[T]):
    """Paginated response wrapper"""
    items: list[T]
    pagination: PaginationMeta


class IDResponse(BaseSchema):
    """Response with just an ID"""
    id: UUID


class MessageResponse(BaseSchema):
    """Simple message response"""
    message: str


class MoneyField(BaseSchema):
    """Money/price field - uses Decimal for precision"""
    amount: Decimal
    currency: str = "INR"

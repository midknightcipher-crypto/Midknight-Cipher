"""
Custom exceptions for the application
"""
from typing import Optional, Any


class BaseAPIException(Exception):
    """Base exception for all API errors"""
    def __init__(
        self,
        code: str,
        message: str,
        details: Optional[dict[str, Any]] = None,
        status_code: int = 500
    ):
        self.code = code
        self.message = message
        self.details = details or {}
        self.status_code = status_code
        super().__init__(message)


class ValidationError(BaseAPIException):
    """Validation error"""
    def __init__(self, message: str = "Validation failed", details: Optional[dict[str, Any]] = None):
        super().__init__("VALIDATION_ERROR", message, details, status_code=400)


class UnauthorizedError(BaseAPIException):
    """Unauthorized error"""
    def __init__(self, message: str = "Unauthorized", details: Optional[dict[str, Any]] = None):
        super().__init__("UNAUTHORIZED", message, details, status_code=401)


class ForbiddenError(BaseAPIException):
    """Forbidden error"""
    def __init__(self, message: str = "Forbidden", details: Optional[dict[str, Any]] = None):
        super().__init__("FORBIDDEN", message, details, status_code=403)


class NotFoundError(BaseAPIException):
    """Not found error"""
    def __init__(self, message: str = "Resource not found", details: Optional[dict[str, Any]] = None):
        super().__init__("NOT_FOUND", message, details, status_code=404)


class ConflictError(BaseAPIException):
    """Conflict error"""
    def __init__(self, message: str = "Resource conflict", details: Optional[dict[str, Any]] = None):
        super().__init__("CONFLICT", message, details, status_code=409)


class RateLimitExceededError(BaseAPIException):
    """Rate limit exceeded error"""
    def __init__(self, message: str = "Rate limit exceeded", details: Optional[dict[str, Any]] = None):
        super().__init__("RATE_LIMIT_EXCEEDED", message, details, status_code=429)


class InternalError(BaseAPIException):
    """Internal server error"""
    def __init__(self, message: str = "Internal server error", details: Optional[dict[str, Any]] = None):
        super().__init__("INTERNAL_ERROR", message, details, status_code=500)


class BusinessRuleError(BaseAPIException):
    """Business rule violation error"""
    def __init__(self, message: str = "Business rule violation", details: Optional[dict[str, Any]] = None):
        super().__init__("BUSINESS_RULE_ERROR", message, details, status_code=400)

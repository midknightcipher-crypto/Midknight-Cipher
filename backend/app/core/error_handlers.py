"""
Error handling middleware for FastAPI
"""
import uuid
from fastapi import Request, status
from fastapi.responses import JSONResponse
from fastapi.exceptions import RequestValidationError
from pydantic import ValidationError
from sqlalchemy.exc import IntegrityError

from app.core.exceptions import (
    BaseAPIException,
    ValidationError as AppValidationError,
    UnauthorizedError,
    ForbiddenError,
    NotFoundError,
    ConflictError,
    RateLimitExceededError,
    InternalError,
    BusinessRuleError
)


async def api_exception_handler(request: Request, exc: BaseAPIException) -> JSONResponse:
    """Handle custom API exceptions"""
    return JSONResponse(
        status_code=exc.status_code,
        content={
            "success": False,
            "error": {
                "code": exc.code,
                "message": exc.message,
                "details": exc.details
            },
            "request_id": request.state.request_id if hasattr(request.state, "request_id") else str(uuid.uuid4())
        }
    )


async def validation_exception_handler(request: Request, exc: RequestValidationError) -> JSONResponse:
    """Handle Pydantic validation errors"""
    errors = []
    for error in exc.errors():
        errors.append({
            "field": ".".join(str(loc) for loc in error["loc"]),
            "message": error["msg"],
            "type": error["type"]
        })
    
    return JSONResponse(
        status_code=status.HTTP_422_UNPROCESSABLE_CONTENT,
        content={
            "success": False,
            "error": {
                "code": "VALIDATION_ERROR",
                "message": "Request validation failed",
                "details": {"errors": errors}
            },
            "request_id": request.state.request_id if hasattr(request.state, "request_id") else str(uuid.uuid4())
        }
    )


async def integrity_error_handler(request: Request, exc: IntegrityError) -> JSONResponse:
    """Handle database integrity errors"""
    error_message = str(exc.orig) if hasattr(exc, 'orig') else str(exc)
    
    # Check for common integrity errors
    if "unique constraint" in error_message.lower() or "duplicate key" in error_message.lower():
        return JSONResponse(
            status_code=status.HTTP_409_CONFLICT,
            content={
                "success": False,
                "error": {
                    "code": "CONFLICT",
                    "message": "Resource already exists",
                    "details": {"error": error_message}
                },
                "request_id": request.state.request_id if hasattr(request.state, "request_id") else str(uuid.uuid4())
            }
        )
    
    if "foreign key constraint" in error_message.lower():
        return JSONResponse(
            status_code=status.HTTP_400_BAD_REQUEST,
            content={
                "success": False,
                "error": {
                    "code": "VALIDATION_ERROR",
                    "message": "Referenced resource does not exist",
                    "details": {"error": error_message}
                },
                "request_id": request.state.request_id if hasattr(request.state, "request_id") else str(uuid.uuid4())
            }
        )
    
    # Generic integrity error
    return JSONResponse(
        status_code=status.HTTP_400_BAD_REQUEST,
        content={
            "success": False,
            "error": {
                "code": "VALIDATION_ERROR",
                "message": "Database constraint violation",
                "details": {"error": error_message}
            },
            "request_id": request.state.request_id if hasattr(request.state, "request_id") else str(uuid.uuid4())
        }
    )


async def generic_exception_handler(request: Request, exc: Exception) -> JSONResponse:
    """Handle all other exceptions"""
    import traceback
    
    # Log the full exception for debugging
    import logging
    logger = logging.getLogger(__name__)
    logger.error(f"Unhandled exception: {str(exc)}\n{traceback.format_exc()}")
    
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={
            "success": False,
            "error": {
                "code": "INTERNAL_ERROR",
                "message": "An unexpected error occurred",
                "details": {"error": str(exc)} if True else {}  # Enable error details for development
            },
            "request_id": request.state.request_id if hasattr(request.state, "request_id") else str(uuid.uuid4())
        }
    )

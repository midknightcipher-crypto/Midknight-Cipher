from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.exceptions import RequestValidationError
from sqlalchemy.exc import IntegrityError
import logging

from app.core.config import settings
from app.core.logging import setup_logging, get_logger
from app.core.database import init_db
from app.core.middleware import RequestIDMiddleware
from app.core.error_handlers import (
    api_exception_handler,
    validation_exception_handler,
    integrity_error_handler,
    generic_exception_handler
)
from app.core.exceptions import BaseAPIException
from app.api.v1 import router as api_v1_router

# Set up logging
setup_logging()
logger = get_logger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI):
    """
    Application lifespan manager.
    Handles startup and shutdown events.
    """
    # Startup
    logger.info(f"Starting {settings.APP_NAME} v{settings.APP_VERSION}")
    logger.info(f"Environment: {settings.ENVIRONMENT}")

    # Initialize database (for development only)
    # In production, use Alembic migrations
    if settings.ENVIRONMENT == "development":
        logger.info("Initializing database tables")
        init_db()

    yield

    # Shutdown
    logger.info(f"Shutting down {settings.APP_NAME}")


# Create FastAPI application
app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
    description="Midknight Cipher Backend API",
    docs_url="/docs",
    redoc_url="/redoc",
    lifespan=lifespan,
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Add request ID middleware
app.add_middleware(RequestIDMiddleware)

# Register exception handlers
app.add_exception_handler(BaseAPIException, api_exception_handler)
app.add_exception_handler(RequestValidationError, validation_exception_handler)
app.add_exception_handler(IntegrityError, integrity_error_handler)
app.add_exception_handler(Exception, generic_exception_handler)

# Include API routers
app.include_router(api_v1_router)


# Health check endpoint
@app.get("/health")
async def health_check():
    """
    Basic health check endpoint.
    """
    return {
        "status": "healthy",
        "app": settings.APP_NAME,
        "version": settings.APP_VERSION,
        "environment": settings.ENVIRONMENT,
    }


# Readiness check endpoint
@app.get("/ready")
async def readiness_check():
    """
    Readiness check endpoint.
    Checks if the application is ready to serve traffic.
    """
    # TODO: Add database and Redis connection checks
    return {
        "status": "ready",
        "app": settings.APP_NAME,
        "version": settings.APP_VERSION,
    }


# Metrics endpoint (placeholder)
@app.get("/metrics")
async def metrics():
    """
    Metrics endpoint for monitoring.
    TODO: Implement actual metrics collection.
    """
    return {
        "status": "ok",
        "message": "Metrics endpoint - to be implemented",
    }


# Root endpoint
@app.get("/")
async def root():
    """
    Root endpoint.
    """
    print("ROOT ENDPOINT CALLED")
    return {
        "message": f"Welcome to {settings.APP_NAME} API",
        "version": settings.APP_VERSION,
        "docs": "/docs",
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "app.main:app",
        host=settings.HOST,
        port=settings.PORT,
        reload=settings.DEBUG,
    )

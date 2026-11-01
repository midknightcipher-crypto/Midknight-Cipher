from fastapi import APIRouter
from app.api.v1.auth import auth

router = APIRouter(prefix="/auth", tags=["auth"])

router.include_router(auth.router)

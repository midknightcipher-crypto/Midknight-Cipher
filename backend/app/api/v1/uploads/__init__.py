from fastapi import APIRouter
from app.api.v1.uploads import uploads

router = APIRouter(prefix="/uploads", tags=["uploads"])

router.include_router(uploads.router)

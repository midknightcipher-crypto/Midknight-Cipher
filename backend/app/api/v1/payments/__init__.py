from fastapi import APIRouter
from app.api.v1.payments import payments

router = APIRouter(prefix="/payments", tags=["payments"])

router.include_router(payments.router)

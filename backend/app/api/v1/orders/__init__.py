from fastapi import APIRouter
from app.api.v1.orders import orders

router = APIRouter(prefix="/orders", tags=["orders"])

router.include_router(orders.router)

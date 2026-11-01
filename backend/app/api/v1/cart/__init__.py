from fastapi import APIRouter
from app.api.v1.cart import cart

router = APIRouter(prefix="/cart", tags=["cart"])

router.include_router(cart.router)

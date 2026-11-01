from fastapi import APIRouter
from app.api.v1 import admin, auth, catalog, cart, orders, payments, uploads, addresses, wishlist, reviews, newsletter

router = APIRouter(prefix="/api/v1")

router.include_router(admin.router)
router.include_router(auth.router)
router.include_router(catalog.router)
router.include_router(cart.router)
router.include_router(orders.router)
router.include_router(payments.router)
router.include_router(uploads.router)
router.include_router(addresses.router)
router.include_router(wishlist.router)
router.include_router(reviews.router)
router.include_router(newsletter.router)

from fastapi import APIRouter
from app.api.v1.admin import auth, dashboard, categories, products, orders, payments, customers, collections, inventory, settings, export, coupons, reviews

router = APIRouter(prefix="/admin", tags=["admin"])

router.include_router(auth.router, prefix="/auth", tags=["admin-auth"])
router.include_router(dashboard.router, prefix="/dashboard", tags=["admin-dashboard"])
router.include_router(categories.router, prefix="/categories", tags=["admin-categories"])
router.include_router(products.router, prefix="/products", tags=["admin-products"])
router.include_router(collections.router, prefix="/collections", tags=["admin-collections"])
router.include_router(inventory.router, prefix="/inventory", tags=["admin-inventory"])
router.include_router(settings.router, prefix="/settings", tags=["admin-settings"])
router.include_router(orders.router, prefix="/orders", tags=["admin-orders"])
router.include_router(payments.router, prefix="/payments", tags=["admin-payments"])
router.include_router(customers.router, prefix="/customers", tags=["admin-customers"])
router.include_router(export.router, prefix="/export", tags=["admin-export"])
router.include_router(coupons.router, prefix="/coupons", tags=["admin-coupons"])
router.include_router(reviews.router, prefix="/reviews", tags=["admin-reviews"])

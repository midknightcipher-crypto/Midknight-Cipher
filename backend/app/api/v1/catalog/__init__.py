from fastapi import APIRouter
from app.api.v1.catalog import categories, products, collections

router = APIRouter(prefix="/catalog", tags=["catalog"])

router.include_router(categories.router, prefix="/categories", tags=["categories"])
router.include_router(products.router, prefix="/products", tags=["products"])
router.include_router(collections.router, prefix="/collections", tags=["collections"])

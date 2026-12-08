from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import Optional
from uuid import UUID

from app.core.deps import get_db
from app.modules.catalog.models import Product
from app.schemas.catalog import ProductResponse, ProductDetailResponse, ProductListFilter

router = APIRouter()


@router.get("/", response_model=list[ProductDetailResponse])
async def list_products(
    category_id: Optional[UUID] = None,
    is_active: Optional[bool] = True,
    is_featured: Optional[bool] = None,
    is_new: Optional[bool] = None,
    is_bestseller: Optional[bool] = None,
    is_limited: Optional[bool] = None,
    search: Optional[str] = None,
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db)
):
    """
    List all products with filters (public endpoint).
    """
    query = db.query(Product)

    if category_id:
        query = query.filter(Product.category_id == category_id)

    if is_active is not None:
        query = query.filter(Product.is_active == is_active)

    if is_featured is not None:
        query = query.filter(Product.is_featured == is_featured)

    if is_new is not None:
        query = query.filter(Product.is_new == is_new)

    if is_bestseller is not None:
        query = query.filter(Product.is_bestseller == is_bestseller)

    if is_limited is not None:
        query = query.filter(Product.is_limited == is_limited)

    if search:
        query = query.filter(Product.name.ilike(f"%{search}%"))

    products = query.offset(skip).limit(limit).all()
    return products


@router.get("/featured", response_model=list[ProductDetailResponse])
async def get_featured_products(
    limit: int = 10,
    db: Session = Depends(get_db)
):
    """
    Get featured products (public endpoint).
    """
    products = db.query(Product).filter(
        Product.is_featured == True,
        Product.is_active == True
    ).limit(limit).all()
    return products


@router.get("/new-arrivals", response_model=list[ProductDetailResponse])
async def get_new_products(
    limit: int = 10,
    db: Session = Depends(get_db)
):
    """
    Get new arrivals (public endpoint).
    """
    products = db.query(Product).filter(
        Product.is_new == True,
        Product.is_active == True
    ).limit(limit).all()
    return products


@router.get("/bestsellers", response_model=list[ProductDetailResponse])
async def get_bestsellers(
    limit: int = 10,
    db: Session = Depends(get_db)
):
    """
    Get bestseller products (public endpoint).
    """
    products = db.query(Product).filter(
        Product.is_bestseller == True,
        Product.is_active == True
    ).limit(limit).all()
    return products


@router.get("/slug/{slug}", response_model=ProductDetailResponse)
async def get_product_by_slug(
    slug: str,
    db: Session = Depends(get_db)
):
    """
    Get a product by slug with variants and images (public endpoint).
    """
    product = db.query(Product).filter(Product.slug == slug).first()
    if not product:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Product not found"
        )
    return product


@router.get("/{product_id}", response_model=ProductDetailResponse)
async def get_product(
    product_id: str,
    db: Session = Depends(get_db)
):
    """
    Get a single product with variants and images (public endpoint).
    """
    product = db.query(Product).filter(Product.id == UUID(product_id)).first()
    if not product:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Product not found"
        )
    return product

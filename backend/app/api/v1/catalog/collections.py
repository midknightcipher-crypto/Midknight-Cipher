from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import Optional
from uuid import UUID

from app.core.deps import get_db
from app.modules.catalog.models import Collection
from app.schemas.catalog import CollectionResponse

router = APIRouter()


@router.get("/", response_model=list[CollectionResponse])
async def list_collections(
    is_active: Optional[bool] = True,
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db)
):
    """
    List all collections (public endpoint).
    """
    query = db.query(Collection)

    if is_active is not None:
        query = query.filter(Collection.is_active == is_active)

    collections = query.order_by(Collection.sort_order).offset(skip).limit(limit).all()
    return collections


@router.get("/{collection_id}", response_model=CollectionResponse)
async def get_collection(
    collection_id: str,
    db: Session = Depends(get_db)
):
    """
    Get a single collection by ID (public endpoint).
    """
    collection = db.query(Collection).filter(Collection.id == UUID(collection_id)).first()
    if not collection:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Collection not found"
        )
    return collection


@router.get("/slug/{slug}", response_model=CollectionResponse)
async def get_collection_by_slug(
    slug: str,
    db: Session = Depends(get_db)
):
    """
    Get a collection by slug (public endpoint).
    """
    collection = db.query(Collection).filter(Collection.slug == slug).first()
    if not collection:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Collection not found"
        )
    return collection

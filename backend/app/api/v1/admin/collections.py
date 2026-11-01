from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel
from sqlalchemy.orm import Session
from typing import Optional
from uuid import UUID

from app.core.deps import get_db, get_current_admin_user
from app.modules.auth.models import User
from app.modules.catalog.models import Collection, CollectionProduct
from app.schemas.catalog import CollectionCreate, CollectionUpdate

router = APIRouter()


@router.get("/", response_model=list[dict])
async def list_collections(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_admin_user)
):
    """List all collections."""
    collections = db.query(Collection).offset(skip).limit(limit).all()
    return collections


@router.get("/{collection_id}")
async def get_collection(
    collection_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_admin_user)
):
    """Get collection with products."""
    collection = db.query(Collection).filter(Collection.id == UUID(collection_id)).first()
    if not collection:
        raise HTTPException(status_code=404, detail="Collection not found")
    
    # Get products in collection
    products = db.query(CollectionProduct).filter(
        CollectionProduct.collection_id == collection.id
    ).all()
    
    return {
        "id": str(collection.id),
        "name": collection.name,
        "slug": collection.slug,
        "description": collection.description,
        "sort_order": collection.sort_order,
        "is_active": collection.is_active,
        "products": products
    }


@router.post("/", status_code=status.HTTP_201_CREATED)
async def create_collection(
    collection_data: CollectionCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_admin_user)
):
    """Create a new collection."""
    existing = db.query(Collection).filter(Collection.slug == collection_data.slug).first()
    if existing:
        raise HTTPException(status_code=400, detail="Collection with this slug already exists")
    
    collection = Collection(**collection_data.model_dump())
    db.add(collection)
    db.commit()
    db.refresh(collection)
    return collection


@router.put("/{collection_id}")
async def update_collection(
    collection_id: str,
    collection_data: CollectionUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_admin_user)
):
    """Update collection."""
    collection = db.query(Collection).filter(Collection.id == UUID(collection_id)).first()
    if not collection:
        raise HTTPException(status_code=404, detail="Collection not found")
    
    for field, value in collection_data.model_dump(exclude_unset=True).items():
        setattr(collection, field, value)
    
    db.commit()
    db.refresh(collection)
    return collection


@router.delete("/{collection_id}")
async def delete_collection(
    collection_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_admin_user)
):
    """Delete collection."""
    collection = db.query(Collection).filter(Collection.id == UUID(collection_id)).first()
    if not collection:
        raise HTTPException(status_code=404, detail="Collection not found")
    
    db.delete(collection)
    db.commit()
    return {"message": "Collection deleted successfully"}


@router.post("/{collection_id}/products/{product_id}")
async def add_product_to_collection(
    collection_id: str,
    product_id: str,
    sort_order: int = 0,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_admin_user)
):
    """Add product to collection."""
    existing = db.query(CollectionProduct).filter(
        CollectionProduct.collection_id == UUID(collection_id),
        CollectionProduct.product_id == UUID(product_id)
    ).first()
    
    if existing:
        raise HTTPException(status_code=400, detail="Product already in collection")
    
    collection_product = CollectionProduct(
        collection_id=UUID(collection_id),
        product_id=UUID(product_id),
        sort_order=sort_order
    )
    db.add(collection_product)
    db.commit()
    return {"message": "Product added to collection"}


@router.delete("/{collection_id}/products/{product_id}")
async def remove_product_from_collection(
    collection_id: str,
    product_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_admin_user)
):
    """Remove product from collection."""
    collection_product = db.query(CollectionProduct).filter(
        CollectionProduct.collection_id == UUID(collection_id),
        CollectionProduct.product_id == UUID(product_id)
    ).first()
    
    if not collection_product:
        raise HTTPException(status_code=404, detail="Product not in collection")
    
    db.delete(collection_product)
    db.commit()
    return {"message": "Product removed from collection"}

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session
from uuid import UUID

from app.core.deps import get_db, get_current_user_id
from app.modules.wishlist.models import Wishlist
from app.modules.catalog.models import Product

router = APIRouter()


@router.get("/")
async def list_wishlist(db: Session = Depends(get_db), user_id: str = Depends(get_current_user_id)):
    wishlist = db.query(Wishlist).filter(Wishlist.user_id == UUID(user_id)).all()
    return wishlist


@router.post("/{product_id}")
async def add_to_wishlist(product_id: str, db: Session = Depends(get_db), user_id: str = Depends(get_current_user_id)):
    existing = db.query(Wishlist).filter(
        Wishlist.user_id == UUID(user_id),
        Wishlist.product_id == UUID(product_id)
    ).first()
    
    if existing:
        raise HTTPException(400, "Already in wishlist")
    
    wishlist = Wishlist(user_id=UUID(user_id), product_id=UUID(product_id))
    db.add(wishlist)
    db.commit()
    return {"message": "Added to wishlist"}


@router.delete("/{product_id}")
async def remove_from_wishlist(product_id: str, db: Session = Depends(get_db), user_id: str = Depends(get_current_user_id)):
    wishlist = db.query(Wishlist).filter(
        Wishlist.user_id == UUID(user_id),
        Wishlist.product_id == UUID(product_id)
    ).first()
    
    if not wishlist:
        raise HTTPException(404, "Not in wishlist")
    
    db.delete(wishlist)
    db.commit()
    return {"message": "Removed from wishlist"}

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session
from uuid import UUID
from typing import Optional

from app.core.deps import get_db, get_current_user_id
from app.modules.reviews.models import ProductReview

router = APIRouter()


class ReviewCreate(BaseModel):
    product_id: str
    rating: int
    title: Optional[str] = None
    comment: Optional[str] = None


@router.get("/products/{product_id}")
async def list_product_reviews(product_id: str, db: Session = Depends(get_db)):
    reviews = db.query(ProductReview).filter(
        ProductReview.product_id == UUID(product_id),
        ProductReview.is_approved == True
    ).all()
    return reviews


@router.post("/")
async def create_review(data: ReviewCreate, db: Session = Depends(get_db), user_id: str = Depends(get_current_user_id)):
    existing = db.query(ProductReview).filter(
        ProductReview.user_id == UUID(user_id),
        ProductReview.product_id == UUID(data.product_id)
    ).first()
    
    if existing:
        raise HTTPException(400, "Already reviewed")
    
    review = ProductReview(
        user_id=UUID(user_id),
        product_id=UUID(data.product_id),
        rating=data.rating,
        title=data.title,
        comment=data.comment
    )
    db.add(review)
    db.commit()
    return review

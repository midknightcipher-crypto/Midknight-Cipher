from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from uuid import UUID

from app.core.deps import get_db, get_current_admin_user
from app.modules.auth.models import User
from app.modules.reviews.models import ProductReview

router = APIRouter()


@router.get("/")
async def list_reviews(
    product_id: str = None,
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_admin_user)
):
    """List all reviews with optional product filter."""
    query = db.query(ProductReview)
    
    if product_id:
        query = query.filter(ProductReview.product_id == UUID(product_id))
    
    reviews = query.order_by(ProductReview.created_at.desc()).offset(skip).limit(limit).all()
    return reviews


@router.patch("/{review_id}/approve")
async def approve_review(
    review_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_admin_user)
):
    """Approve a review."""
    review = db.query(ProductReview).filter(ProductReview.id == UUID(review_id)).first()
    if not review:
        raise HTTPException(404, "Review not found")
    
    review.is_approved = True
    db.commit()
    return review


@router.patch("/{review_id}/reject")
async def reject_review(
    review_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_admin_user)
):
    """Reject a review."""
    review = db.query(ProductReview).filter(ProductReview.id == UUID(review_id)).first()
    if not review:
        raise HTTPException(404, "Review not found")
    
    review.is_approved = False
    db.commit()
    return review


@router.delete("/{review_id}")
async def delete_review(
    review_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_admin_user)
):
    """Delete a review."""
    review = db.query(ProductReview).filter(ProductReview.id == UUID(review_id)).first()
    if not review:
        raise HTTPException(404, "Review not found")
    
    db.delete(review)
    db.commit()
    return {"message": "Review deleted"}

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.core.deps import get_db
from app.modules.newsletter.models import NewsletterSubscription

router = APIRouter()


class SubscribeRequest(BaseModel):
    email: str


@router.post("/subscribe")
async def subscribe(data: SubscribeRequest, db: Session = Depends(get_db)):
    existing = db.query(NewsletterSubscription).filter(
        NewsletterSubscription.email == data.email
    ).first()
    
    if existing:
        return {"message": "Already subscribed"}
    
    subscription = NewsletterSubscription(email=data.email)
    db.add(subscription)
    db.commit()
    return {"message": "Subscribed successfully"}


@router.post("/unsubscribe")
async def unsubscribe(data: SubscribeRequest, db: Session = Depends(get_db)):
    subscription = db.query(NewsletterSubscription).filter(
        NewsletterSubscription.email == data.email
    ).first()
    
    if not subscription:
        raise HTTPException(404, "Not subscribed")
    
    subscription.is_active = False
    db.commit()
    return {"message": "Unsubscribed successfully"}

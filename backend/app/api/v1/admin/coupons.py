from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session
from uuid import UUID
from datetime import datetime

from app.core.deps import get_db, get_current_admin_user
from app.modules.auth.models import User
from app.modules.coupons.models import Coupon

router = APIRouter()


class CouponCreate(BaseModel):
    code: str
    description: str = None
    discount_type: str  # percentage, fixed
    discount_value: float
    min_order_value: float = 0
    max_discount: float = None
    usage_limit: int = None
    valid_from: str
    valid_until: str


@router.get("/")
async def list_coupons(db: Session = Depends(get_db), current_user: User = Depends(get_current_admin_user)):
    coupons = db.query(Coupon).filter(Coupon.is_active == True).all()
    return coupons


@router.post("/")
async def create_coupon(data: CouponCreate, db: Session = Depends(get_db), current_user: User = Depends(get_current_admin_user)):
    coupon = Coupon(
        code=data.code.upper(),
        description=data.description,
        discount_type=data.discount_type,
        discount_value=data.discount_value,
        min_order_value=data.min_order_value,
        max_discount=data.max_discount,
        usage_limit=data.usage_limit,
        valid_from=datetime.fromisoformat(data.valid_from),
        valid_until=datetime.fromisoformat(data.valid_until)
    )
    db.add(coupon)
    db.commit()
    return coupon


@router.get("/validate/{code}")
async def validate_coupon(code: str, order_value: float, db: Session = Depends(get_db)):
    coupon = db.query(Coupon).filter(
        Coupon.code == code.upper(),
        Coupon.is_active == True
    ).first()
    
    if not coupon:
        raise HTTPException(404, "Invalid coupon")
    
    if datetime.utcnow() < coupon.valid_from or datetime.utcnow() > coupon.valid_until:
        raise HTTPException(400, "Coupon expired")
    
    if coupon.usage_limit and coupon.used_count >= coupon.usage_limit:
        raise HTTPException(400, "Coupon usage limit reached")
    
    if order_value < coupon.min_order_value:
        raise HTTPException(400, f"Minimum order value: {coupon.min_order_value}")
    
    discount = coupon.discount_value if coupon.discount_type == "fixed" else (order_value * coupon.discount_value / 100)
    
    if coupon.max_discount and discount > coupon.max_discount:
        discount = coupon.max_discount
    
    return {
        "valid": True,
        "discount": discount,
        "discount_type": coupon.discount_type
    }

from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel
from sqlalchemy.orm import Session
from typing import Optional
from uuid import UUID

from app.core.deps import get_db, get_current_admin_user
from app.modules.auth.models import User
from app.modules.inventory.models import Inventory
from app.modules.catalog.models import ProductVariant

router = APIRouter()


class InventoryUpdate(BaseModel):
    quantity: int
    low_stock_threshold: Optional[int] = None


@router.get("/")
async def list_inventory(
    variant_id: Optional[str] = None,
    low_stock_only: bool = False,
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_admin_user)
):
    """List inventory."""
    query = db.query(Inventory).join(ProductVariant)
    
    if variant_id:
        query = query.filter(Inventory.variant_id == UUID(variant_id))
    
    if low_stock_only:
        query = query.filter(Inventory.quantity <= Inventory.low_stock_threshold)
    
    inventory = query.offset(skip).limit(limit).all()
    return inventory


@router.get("/{variant_id}")
async def get_inventory(
    variant_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_admin_user)
):
    """Get inventory for a variant."""
    inventory = db.query(Inventory).filter(Inventory.variant_id == UUID(variant_id)).first()
    if not inventory:
        raise HTTPException(status_code=404, detail="Inventory not found")
    return inventory


@router.put("/{variant_id}")
async def update_inventory(
    variant_id: str,
    data: InventoryUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_admin_user)
):
    """Update inventory."""
    inventory = db.query(Inventory).filter(Inventory.variant_id == UUID(variant_id)).first()
    if not inventory:
        raise HTTPException(status_code=404, detail="Inventory not found")
    
    inventory.quantity = data.quantity
    if data.low_stock_threshold is not None:
        inventory.low_stock_threshold = data.low_stock_threshold
    
    db.commit()
    db.refresh(inventory)
    return inventory

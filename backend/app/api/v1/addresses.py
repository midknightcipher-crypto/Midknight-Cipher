from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session
from uuid import UUID
from typing import Optional

from app.core.deps import get_db, get_current_user_id
from app.modules.auth.models import Address, User

router = APIRouter()


class AddressCreate(BaseModel):
    full_name: str
    phone: str
    address_line1: str
    address_line2: Optional[str] = None
    city: str
    state: str
    postal_code: str
    country: str = "India"
    is_default: bool = False


@router.get("/")
async def list_addresses(db: Session = Depends(get_db), user_id: str = Depends(get_current_user_id)):
    addresses = db.query(Address).filter(Address.user_id == UUID(user_id)).all()
    return addresses


@router.post("/")
async def create_address(data: AddressCreate, db: Session = Depends(get_db), user_id: str = Depends(get_current_user_id)):
    if data.is_default:
        db.query(Address).filter(Address.user_id == UUID(user_id)).update({"is_default": False})
    
    address = Address(user_id=UUID(user_id), **data.model_dump())
    db.add(address)
    db.commit()
    db.refresh(address)
    return address


@router.put("/{address_id}")
async def update_address(address_id: str, data: dict, db: Session = Depends(get_db), user_id: str = Depends(get_current_user_id)):
    address = db.query(Address).filter(Address.id == UUID(address_id), Address.user_id == UUID(user_id)).first()
    if not address:
        raise HTTPException(404, "Address not found")
    
    for key, value in data.items():
        setattr(address, key, value)
    db.commit()
    return address


@router.delete("/{address_id}")
async def delete_address(address_id: str, db: Session = Depends(get_db), user_id: str = Depends(get_current_user_id)):
    address = db.query(Address).filter(Address.id == UUID(address_id), Address.user_id == UUID(user_id)).first()
    if not address:
        raise HTTPException(404, "Address not found")
    db.delete(address)
    db.commit()
    return {"message": "Deleted"}

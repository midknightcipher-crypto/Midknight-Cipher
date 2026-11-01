from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from app.core.deps import get_current_admin_user
from app.modules.auth.models import User

router = APIRouter()


class SiteSettings(BaseModel):
    site_name: str
    site_description: str
    contact_email: str
    contact_phone: str
    social_links: dict


@router.get("/")
async def get_settings(current_user: User = Depends(get_current_admin_user)):
    """Get site settings."""
    return {
        "site_name": "Midknight Cipher",
        "site_description": "Modern fashion and streetwear e-commerce platform",
        "contact_email": "support@midknightcipher.com",
        "contact_phone": "+91-9876543210",
        "social_links": {
            "instagram": "https://instagram.com/midknightcipher",
            "twitter": "https://twitter.com/midknightcipher",
        }
    }


@router.put("/")
async def update_settings(
    settings: SiteSettings,
    current_user: User = Depends(get_current_admin_user)
):
    """Update site settings."""
    # TODO: Store in database or config file
    return {"message": "Settings updated successfully", "settings": settings}

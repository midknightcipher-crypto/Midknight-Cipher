from fastapi import APIRouter, UploadFile, File, HTTPException, status, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.orm import Session
import secrets
from datetime import datetime

from app.core.deps import get_db, get_current_admin_user
from app.modules.auth.models import User
from app.services.storage_service import storage_service

router = APIRouter()
security = HTTPBearer()


@router.post("/image")
async def upload_image(
    file: UploadFile = File(...),
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: Session = Depends(get_db)
):
    """Upload an image to S3/MinIO."""
    # Validate file type
    allowed_types = ["image/jpeg", "image/png", "image/webp"]
    if file.content_type not in allowed_types:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Invalid file type. Allowed: {', '.join(allowed_types)}"
        )
    
    # Validate file size (max 5MB)
    file_data = await file.read()
    if len(file_data) > 5 * 1024 * 1024:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="File too large. Maximum size: 5MB"
        )
    
    # Generate unique filename
    ext = file.filename.split(".")[-1]
    timestamp = datetime.utcnow().strftime("%Y%m%d")
    random_suffix = secrets.token_hex(8)
    filename = f"uploads/{timestamp}/{random_suffix}.{ext}"
    
    # Upload to storage
    url = storage_service.upload_file(file_data, filename, file.content_type)
    
    return {
        "url": url,
        "filename": filename,
        "size": len(file_data),
        "content_type": file.content_type
    }


@router.delete("/image/{filename}")
async def delete_image(
    filename: str,
    credentials: HTTPAuthorizationCredentials = Depends(security)
):
    """Delete an image from storage."""
    success = storage_service.delete_file(filename)
    
    if not success:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to delete image"
        )
    
    return {"message": "Image deleted successfully"}

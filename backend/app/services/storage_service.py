import os
import boto3
from botocore.exceptions import NoCredentialsError
from app.core.config import settings


class StorageService:
    def __init__(self):
        self.s3_client = None
        self.bucket = settings.STORAGE_BUCKET
        
        if settings.STORAGE_ACCESS_KEY_ID and settings.STORAGE_SECRET_ACCESS_KEY:
            try:
                self.s3_client = boto3.client(
                    's3',
                    region_name=settings.STORAGE_REGION,
                    endpoint_url=settings.STORAGE_ENDPOINT_URL,
                    aws_access_key_id=settings.STORAGE_ACCESS_KEY_ID,
                    aws_secret_access_key=settings.STORAGE_SECRET_ACCESS_KEY
                )
            except Exception as e:
                print(f"Failed to initialize S3 client: {e}")
    
    def upload_file(self, file_data: bytes, filename: str, content_type: str = "image/jpeg") -> str:
        if not self.s3_client:
            print(f"Storage service not configured. Would upload {filename}")
            return f"https://placeholder-bucket.s3.amazonaws.com/{filename}"
        
        try:
            self.s3_client.put_object(
                Bucket=self.bucket,
                Key=filename,
                Body=file_data,
                ContentType=content_type,
                ACL='public-read'
            )
            
            if settings.STORAGE_ENDPOINT_URL:
                return f"{settings.STORAGE_ENDPOINT_URL}/{self.bucket}/{filename}"
            else:
                return f"https://{self.bucket}.s3.{settings.STORAGE_REGION}.amazonaws.com/{filename}"
        except NoCredentialsError:
            print("S3 credentials not found")
            return f"https://placeholder-bucket.s3.amazonaws.com/{filename}"
        except Exception as e:
            print(f"Failed to upload file: {e}")
            return f"https://placeholder-bucket.s3.amazonaws.com/{filename}"
    
    def delete_file(self, filename: str) -> bool:
        if not self.s3_client:
            return True
        
        try:
            self.s3_client.delete_object(Bucket=self.bucket, Key=filename)
            return True
        except Exception as e:
            print(f"Failed to delete file: {e}")
            return False


storage_service = StorageService()

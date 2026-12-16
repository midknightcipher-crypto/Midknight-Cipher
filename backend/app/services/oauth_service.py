"""
OAuth service for handling Google and Apple OAuth flows
"""
import httpx
from typing import Optional, Dict, Any
from app.core.config import settings, GOOGLE_REDIRECT_URI, APPLE_REDIRECT_URI


class OAuthService:
    """Service for handling OAuth providers"""

    @staticmethod
    async def get_google_user_info(code: str) -> Optional[Dict[str, Any]]:
        """
        Exchange Google OAuth code for user info
        """
        if not settings.GOOGLE_CLIENT_ID or not settings.GOOGLE_CLIENT_SECRET:
            raise ValueError("Google OAuth not configured")

        # Exchange code for access token
        token_url = "https://oauth2.googleapis.com/token"
        token_data = {
            "code": code,
            "client_id": settings.GOOGLE_CLIENT_ID,
            "client_secret": settings.GOOGLE_CLIENT_SECRET,
            "redirect_uri": GOOGLE_REDIRECT_URI,
            "grant_type": "authorization_code",
        }

        async with httpx.AsyncClient() as client:
            token_response = await client.post(token_url, data=token_data)
            if token_response.status_code != 200:
                return None

            token_info = token_response.json()
            access_token = token_info.get("access_token")

            # Get user info
            user_info_url = "https://www.googleapis.com/oauth2/v2/userinfo"
            headers = {"Authorization": f"Bearer {access_token}"}
            user_response = await client.get(user_info_url, headers=headers)

            if user_response.status_code != 200:
                return None

            return user_response.json()

    @staticmethod
    async def verify_apple_identity_token(id_token: str) -> Optional[Dict[str, Any]]:
        """
        Verify Apple Sign In identity token
        Note: For production, you should use Apple's public keys to verify the signature
        This is a simplified version for development
        """
        if not settings.APPLE_CLIENT_ID:
            raise ValueError("Apple OAuth not configured")

        # In production, verify the JWT signature using Apple's public keys
        # For now, we'll decode the payload (not secure for production)
        import base64
        import json

        try:
            # Split the JWT and decode the payload
            parts = id_token.split(".")
            if len(parts) != 3:
                return None

            payload = parts[1]
            # Add padding if needed
            padding = 4 - len(payload) % 4
            if padding != 4:
                payload += "=" * padding

            decoded = base64.urlsafe_b64decode(payload)
            return json.loads(decoded)
        except Exception:
            return None

    @staticmethod
    def get_google_auth_url() -> str:
        """Generate Google OAuth authorization URL"""
        params = {
            "client_id": settings.GOOGLE_CLIENT_ID,
            "redirect_uri": GOOGLE_REDIRECT_URI,
            "response_type": "code",
            "scope": "openid email profile",
            "access_type": "offline",
        }
        return f"https://accounts.google.com/o/oauth2/v2/auth?{OAuthService._build_query_string(params)}"

    @staticmethod
    def _build_query_string(params: Dict[str, str]) -> str:
        """Build query string from params"""
        return "&".join(f"{k}={v}" for k, v in params.items())


oauth_service = OAuthService()

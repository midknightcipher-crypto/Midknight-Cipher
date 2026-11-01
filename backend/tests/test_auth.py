import pytest
from app.modules.auth.models import User
from app.core.security import get_password_hash, verify_password, create_access_token, decode_token


def test_password_hashing():
    """Test password hashing and verification."""
    password = "TestPassword123"
    hashed = get_password_hash(password)
    
    assert hashed != password
    assert verify_password(password, hashed) is True
    assert verify_password("WrongPassword", hashed) is False


def test_jwt_token_creation():
    """Test JWT token creation and decoding."""
    user_id = "test-user-id"
    token = create_access_token(subject=user_id)
    
    assert token is not None
    assert isinstance(token, str)
    
    payload = decode_token(token)
    assert payload is not None
    assert payload["sub"] == user_id


def test_jwt_token_invalid():
    """Test JWT token decoding with invalid token."""
    invalid_token = "invalid.token.here"
    payload = decode_token(invalid_token)
    
    assert payload is None

import pytest
from fastapi.testclient import TestClient
from app.main import app


client = TestClient(app)


def test_health_endpoint():
    """Test health check endpoint."""
    response = client.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"
    assert "app" in data


def test_ready_endpoint():
    """Test readiness check endpoint."""
    response = client.get("/ready")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "ready"


def test_root_endpoint():
    """Test root endpoint."""
    response = client.get("/")
    assert response.status_code == 200
    data = response.json()
    assert "message" in data
    assert "docs" in data


def test_catalog_categories_list():
    """Test categories list endpoint."""
    response = client.get("/api/v1/catalog/categories")
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)


def test_catalog_products_list():
    """Test products list endpoint."""
    response = client.get("/api/v1/catalog/products")
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)


def test_catalog_collections_list():
    """Test collections list endpoint."""
    response = client.get("/api/v1/catalog/collections")
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)

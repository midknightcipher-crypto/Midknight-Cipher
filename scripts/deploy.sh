#!/bin/bash

set -e

echo "Starting deployment..."

# Run migrations
echo "Running database migrations..."
docker-compose exec backend alembic upgrade head

# Run database backup before deployment
echo "Creating pre-deployment backup..."
./scripts/backup.sh

# Build and start services
echo "Building and starting services..."
docker-compose -f docker-compose.staging.yml build
docker-compose -f docker-compose.staging.yml up -d

# Wait for services to be healthy
echo "Waiting for services to be healthy..."
sleep 30

# Run smoke tests
echo "Running smoke tests..."
curl -f http://localhost/health || exit 1
curl -f http://localhost/api/v1/catalog/categories || exit 1

echo "Deployment completed successfully!"

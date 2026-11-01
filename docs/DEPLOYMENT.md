# Deployment Guide

## Prerequisites

- Docker and Docker Compose
- PostgreSQL 15+
- Redis 7+
- Domain name configured
- SSL certificates

## Environment Variables

### Required for All Environments

```bash
# Database
DATABASE_URL=postgresql://user:password@host:5432/dbname
POSTGRES_USER=postgres
POSTGRES_PASSWORD=your_password
POSTGRES_DB=midknight_cipher

# Redis
REDIS_URL=redis://localhost:6379/0

# JWT
JWT_SECRET=your-super-secret-jwt-key
JWT_ALGORITHM=HS256
JWT_ACCESS_TOKEN_EXPIRE_MINUTES=15
JWT_REFRESH_TOKEN_EXPIRE_DAYS=7

# CORS
CORS_ORIGINS=http://localhost:3000,http://localhost:3002,https://yourdomain.com
```

### Production Required

```bash
# SendGrid (Email)
SENDGRID_API_KEY=your-sendgrid-api-key
SENDGRID_FROM_EMAIL=noreply@yourdomain.com
SENDGRID_FROM_NAME=Your Brand

# Razorpay (Payments)
RAZORPAY_KEY_ID=your-razorpay-key-id
RAZORPAY_KEY_SECRET=your-razorpay-key-secret
RAZORPAY_WEBHOOK_SECRET=your-webhook-secret

# S3/MinIO (Storage)
STORAGE_BUCKET=your-bucket-name
STORAGE_REGION=ap-south-1
STORAGE_ACCESS_KEY_ID=your-access-key
STORAGE_SECRET_ACCESS_KEY=your-secret-key
STORAGE_ENDPOINT_URL=https://s3.amazonaws.com  # or MinIO endpoint
```

## Deployment Steps

### 1. Staging Deployment

```bash
# Build and start staging
docker-compose -f docker-compose.staging.yml up -d

# Run migrations
docker-compose -f docker-compose.staging.yml exec backend alembic upgrade head

# Verify health
curl http://staging.yourdomain.com/health
```

### 2. Production Deployment

```bash
# Create backup
./scripts/backup.sh

# Run deployment script
./scripts/deploy.sh

# Verify smoke tests
curl https://yourdomain.com/health
curl https://yourdomain.com/api/v1/catalog/categories
```

### 3. Rollback Procedure

```bash
# Stop services
docker-compose -f docker-compose.staging.yml down

# Restore database from backup
gunzip < backups/midknight_cipher_YYYYMMDD_HHMMSS.sql.gz | docker-compose exec -T postgres psql -U postgres midknight_cipher

# Restart services
docker-compose -f docker-compose.staging.yml up -d
```

## Monitoring

### Prometheus Metrics

Access metrics at: `http://yourdomain.com/metrics`

### Health Checks

- Backend: `http://yourdomain.com/health`
- Readiness: `http://yourdomain.com/ready`

### Logs

```bash
# View all logs
docker-compose -f docker-compose.staging.yml logs -f

# View specific service
docker-compose -f docker-compose.staging.yml logs -f backend
```

## Backup Schedule

Automated backups run daily via cron:
```bash
0 2 * * * /path/to/scripts/backup.sh
```

Backups retained for 7 days.

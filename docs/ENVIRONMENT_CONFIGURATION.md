# Midknight Cipher - Environment Configuration Guide

**Last Updated:** 2026-10-31

---

## Environment Variables

### Required Environment Variables

Copy `.env.example` to `.env` and configure the following:

### Backend Environment Variables

```bash
# Application
APP_NAME=Midknight Cipher
APP_VERSION=0.1.0
ENVIRONMENT=development
DEBUG=true

# Server
HOST=0.0.0.0
PORT=8000

# Frontend URLs
FRONTEND_URL=http://localhost:3000
BACKEND_URL=http://localhost:8000

# Database (Required)
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/midknight_cipher
DATABASE_POOL_SIZE=20
DATABASE_MAX_OVERFLOW=10

# Redis (Required for production)
REDIS_URL=redis://localhost:6379/0
REDIS_CACHE_TTL=3600

# JWT (Must change in production)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_ALGORITHM=HS256
JWT_ACCESS_TOKEN_EXPIRE_MINUTES=15
JWT_REFRESH_TOKEN_EXPIRE_DAYS=7

# CORS
CORS_ORIGINS=http://localhost:3000,http://localhost:3001,http://localhost:3002

# Storage (S3-compatible - Optional for MVP)
STORAGE_BUCKET=midknight-cipher
STORAGE_REGION=ap-south-1
STORAGE_ACCESS_KEY_ID=
STORAGE_SECRET_ACCESS_KEY=
STORAGE_ENDPOINT_URL=

# Payment (Razorpay - Optional for MVP)
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
RAZORPAY_WEBHOOK_SECRET=

# Email (SendGrid - Optional for MVP)
SENDGRID_API_KEY=
SENDGRID_FROM_EMAIL=noreply@midknightcipher.com
SENDGRID_FROM_NAME=Midknight Cipher

# Security (Must change in production)
SECRET_KEY=your-secret-key-for-session-encryption
ALLOWED_HOSTS=localhost,127.0.0.1

# Logging
LOG_LEVEL=INFO
LOG_FORMAT=json

# Celery (Optional for production)
CELERY_BROKER_URL=redis://localhost:6379/1
CELERY_RESULT_BACKEND=redis://localhost:6379/2

# Rate Limiting
RATE_LIMIT_PER_MINUTE=60
RATE_LIMIT_BURST=10
```

### Frontend Environment Variables

Create `frontend/.env.local`:

```bash
NEXT_PUBLIC_BACKEND_URL=http://localhost:8000
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
```

### Admin Environment Variables

Create `admin/.env`:

```bash
NEXT_PUBLIC_BACKEND_URL=http://localhost:8000
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
```

---

## Database Configuration

### PostgreSQL

**Development:**
- Host: localhost
- Port: 5432
- Database: midknight_cipher
- User: postgres
- Password: postgres

**Production:**
- Use environment variable `DATABASE_URL`
- Format: `postgresql://user:password@host:port/database`
- Use connection pooling for production

### Migration Status

**Current Revision:** 003_add_admin_support
**Pending Revision:** 004_add_wishlist_coupons_reviews_newsletter

**Migration 004 adds:**
- `wishlists` table
- `coupons` table
- `product_reviews` table
- `newsletter_subscriptions` table

**To apply migration:**
```bash
cd backend
alembic upgrade head
```

**To check current revision:**
```bash
cd backend
alembic current
```

**Migration Status:** ⚠️ NOT EXECUTED - Docker/PostgreSQL not available

---

## External Services

### Razorpay (Payment Gateway)

**Required for:** Online payments

**Configuration:**
1. Create Razorpay account
2. Get API Key ID and Key Secret
3. Set environment variables:
   - `RAZORPAY_KEY_ID`
   - `RAZORPAY_KEY_SECRET`
   - `RAZORPAY_WEBHOOK_SECRET`

**Test Mode:**
- Use test keys for development
- Razorpay provides test keys in dashboard

**Production:**
- Use live keys for production
- Never commit live keys to repository

**Status:** ❌ Not configured (credentials not available)

### SendGrid (Email Service)

**Required for:** Email verification, password reset, order confirmation

**Configuration:**
1. Create SendGrid account
2. Get API Key
3. Set environment variable:
   - `SENDGRID_API_KEY`
   - `SENDGRID_FROM_EMAIL`
   - `SENDGRID_FROM_NAME`

**Test Mode:**
- SendGrid sandbox mode for development

**Production:**
- Use production API key
- Configure sender authentication

**Status:** ❌ Not configured (credentials not available)

### S3/MinIO (Image Storage)

**Required for:** Product image upload, customer images

**Configuration:**
1. Create S3 bucket or MinIO instance
2. Get access credentials
3. Set environment variables:
   - `STORAGE_BUCKET`
   - `STORAGE_REGION`
   - `STORAGE_ACCESS_KEY_ID`
   - `STORAGE_SECRET_ACCESS_KEY`
   - `STORAGE_ENDPOINT_URL`

**MinIO (Self-hosted alternative):**
- Run MinIO via Docker
- Configure endpoint URL
- Use same S3-compatible API

**Status:** ❌ Not configured (credentials not available)

### Redis (Caching)

**Required for:** Session caching, rate limiting, Celery

**Configuration:**
1. Install Redis locally or use Redis Cloud
2. Set environment variable:
   - `REDIS_URL`

**Docker Compose:**
```yaml
redis:
  image: redis:7-alpine
  ports:
    - "6379:6379"
```

**Status:** ❌ Not available (Docker not running)

---

## Docker Configuration

### Docker Compose (Development)

**File:** `docker-compose.yml`

**Services:**
- PostgreSQL
- Redis
- Backend (FastAPI)
- Frontend (Next.js)
- Admin (Next.js)

**To start:**
```bash
docker-compose up -d
```

**To stop:**
```bash
docker-compose down
```

**Status:** ✅ Configuration exists, not executed (Docker not running)

### Docker Compose (Staging)

**File:** `docker-compose.staging.yml`

**Status:** ✅ Configuration exists, not executed

---

## Security Configuration

### Secrets Management

**Never commit secrets to repository:**
- JWT_SECRET
- SECRET_KEY
- DATABASE_URL (if contains password)
- RAZORPAY_KEY_SECRET
- RAZORPAY_WEBHOOK_SECRET
- SENDGRID_API_KEY
- STORAGE_ACCESS_KEY_ID
- STORAGE_SECRET_ACCESS_KEY

**Use environment variables for all secrets**
- Add `.env` to `.gitignore`
- Use different `.env` files for different environments
- Use secret management service in production (AWS Secrets Manager, etc.)

### CORS Configuration

**Development:**
```python
CORS_ORIGINS=["http://localhost:3000", "http://localhost:3001", "http://localhost:3002"]
```

**Production:**
```python
CORS_ORIGINS=["https://yourdomain.com"]
```

### JWT Configuration

**Development:**
- Weak secret acceptable
- Short expiration for testing

**Production:**
- Use strong random secret (32+ characters)
- Consider shorter access token expiration
- Implement refresh token rotation

---

## Production Deployment Checklist

### Before Deployment

- [ ] Change all default secrets
- [ ] Configure production database
- [ ] Configure production Redis
- [ ] Configure external services (Razorpay, SendGrid, S3)
- [ ] Set correct CORS origins
- [ ] Set correct ALLOWED_HOSTS
- [ ] Disable DEBUG mode
- [ ] Set ENVIRONMENT=production
- [ ] Run database migrations
- [ ] Execute all tests
- [ ] Configure SSL/TLS
- [ ] Set up monitoring
- [ ] Configure logging
- [ ] Set up backups
- [ ] Configure rate limiting
- [ ] Review security settings

### Deployment Steps

1. **Build Docker images**
   ```bash
   docker-compose -f docker-compose.staging.yml build
   ```

2. **Push to registry**
   ```bash
   docker push your-registry/backend
   docker push your-registry/frontend
   docker push your-registry/admin
   ```

3. **Deploy to production server**
   - Pull images
   - Start containers
   - Run migrations
   - Verify health checks

4. **Post-deployment verification**
   - Check health endpoint
   - Check readiness endpoint
   - Verify database connectivity
   - Verify Redis connectivity
   - Test login flow
   - Test checkout flow
   - Verify email sending
   - Verify image upload

---

## Troubleshooting

### Database Connection Failed

**Error:** `connection refused`

**Solutions:**
1. Check PostgreSQL is running
2. Verify DATABASE_URL is correct
3. Check firewall rules
4. Verify database exists

### Redis Connection Failed

**Error:** `connection refused`

**Solutions:**
1. Check Redis is running
2. Verify REDIS_URL is correct
3. Check firewall rules

### Email Sending Failed

**Error:** `API key invalid`

**Solutions:**
1. Verify SENDGRID_API_KEY
2. Check SendGrid account status
3. Verify sender authentication

### Image Upload Failed

**Error:** `Access denied`

**Solutions:**
1. Verify S3 credentials
2. Check bucket permissions
3. Verify bucket region
4. Check CORS configuration on bucket

---

## Environment-Specific Configurations

### Development
- DEBUG=true
- Local database
- Local Redis
- Test Razorpay keys
- Test SendGrid API key
- Local S3/MinIO

### Staging
- DEBUG=false
- Staging database
- Staging Redis
- Test Razorpay keys
- Test SendGrid API key
- Staging S3/MinIO

### Production
- DEBUG=false
- Production database (RDS, etc.)
- Production Redis (ElastiCache, etc.)
- Live Razorpay keys
- Live SendGrid API key
- Production S3

---

## Monitoring Configuration

### Health Endpoints

- `GET /health` - Basic health check
- `GET /ready` - Readiness check
- `GET /metrics` - Metrics (placeholder)

### Monitoring Tools

**Configured:**
- Prometheus (`infrastructure/monitoring/prometheus.yml`)
- Nginx reverse proxy

**Status:** ⚠️ Not implemented/verified

---

## Backup Configuration

### Database Backups

**Script:** `scripts/backup.sh`

**Status:** ✅ Script exists, not executed

**Manual Backup:**
```bash
pg_dump midknight_cipher > backup_$(date +%Y%m%d).sql
```

---

## Conclusion

**Environment Status:**
- Configuration files exist
- Environment variables documented
- External services not configured
- Docker not running
- Migration not executed

**Required for Production:**
- Configure all external services
- Execute database migration
- Change all default secrets
- Execute all tests
- Verify all integrations

---

**Last Updated:** 2026-10-31

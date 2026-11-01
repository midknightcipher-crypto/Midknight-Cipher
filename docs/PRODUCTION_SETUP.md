# Midknight Cipher - Production Setup Instructions

**Last Updated:** 2026-10-31

---

## Prerequisites

### Software Required
- Docker Desktop (or Docker Engine)
- PostgreSQL 14+ (if not using Docker)
- Redis 7+ (if not using Docker)
- Node.js 18+ (for frontend/admin builds)
- Python 3.11+ (for backend)
- Git

### External Services Required
- Razorpay account (for payments)
- SendGrid account (for emails)
- AWS S3 or MinIO (for image storage)
- Domain name (for production)
- SSL certificate (for production)

---

## Phase 1: Local Development Setup

### 1.1 Clone Repository

```bash
git clone <repository-url>
cd Dripsklub
```

### 1.2 Start Docker Desktop

Open Docker Desktop and wait for it to fully start.

### 1.3 Configure Environment Variables

```bash
# Backend
cd backend
cp .env.example .env
# Edit .env with your configuration

# Frontend
cd ../frontend
cp .env.example .env.local
# Edit .env.local with your configuration

# Admin
cd ../admin
cp .env.example .env
# Edit .env with your configuration
```

### 1.4 Start Services

```bash
cd ..
docker-compose up -d
```

This will start:
- PostgreSQL (port 5432)
- Redis (port 6379)
- Backend (port 8000)
- Frontend (port 3000)
- Admin (port 3002)

### 1.5 Run Database Migrations

```bash
cd backend
docker-compose exec backend alembic upgrade head
```

This will apply all migrations including migration 004.

### 1.6 Verify Services

```bash
# Backend health check
curl http://localhost:8000/health

# Frontend
open http://localhost:3000

# Admin
open http://localhost:3002
```

---

## Phase 2: Initial Data Setup

### 2.1 Create Admin User

```bash
# Use backend API or create via admin registration
curl -X POST http://localhost:8000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@midknightcipher.com",
    "password": "secure_password",
    "first_name": "Admin",
    "last_name": "User"
  }'
```

### 2.2 Set Admin Role

Update user in database to set `is_admin=true`.

### 2.3 Create Initial Categories

Use admin panel at `http://localhost:3002` to create:
- T-shirts
- Shirts
- Jeans
- Hoodies
- Other categories

### 2.4 Create Initial Products

Use admin panel to create products with:
- Images
- Variants (sizes, colors)
- Pricing
- Inventory

---

## Phase 3: External Service Configuration

### 3.1 Razorpay Configuration

1. Create Razorpay account at https://razorpay.com
2. Get API keys from dashboard
3. Add to backend `.env`:
   ```bash
   RAZORPAY_KEY_ID=rzp_test_...
   RAZORPAY_KEY_SECRET=...
   RAZORPAY_WEBHOOK_SECRET=...
   ```
4. Configure webhook in Razorpay dashboard:
   - Webhook URL: `https://yourdomain.com/api/v1/payments/webhook`
   - Events: `payment.captured`, `payment.failed`

### 3.2 SendGrid Configuration

1. Create SendGrid account at https://sendgrid.com
2. Get API key from settings
3. Add to backend `.env`:
   ```bash
   SENDGRID_API_KEY=SG....
   SENDGRID_FROM_EMAIL=noreply@midknightcipher.com
   SENDGRID_FROM_NAME=Midknight Cipher
   ```
4. Verify sender authentication in SendGrid

### 3.3 S3/MinIO Configuration

**Option A: AWS S3**
1. Create S3 bucket
2. Create IAM user with S3 access
3. Add to backend `.env`:
   ```bash
   STORAGE_BUCKET=midknight-cipher
   STORAGE_REGION=ap-south-1
   STORAGE_ACCESS_KEY_ID=AKIA...
   STORAGE_SECRET_ACCESS_KEY=...
   STORAGE_ENDPOINT_URL=https://s3.ap-south-1.amazonaws.com
   ```

**Option B: MinIO (Self-hosted)**
1. Run MinIO via Docker:
   ```bash
   docker run -p 9000:9000 -p 9001:9001 \
     minio/minio server /data --console-address ":9001"
   ```
2. Add to backend `.env`:
   ```bash
   STORAGE_BUCKET=midknight-cipher
   STORAGE_REGION=us-east-1
   STORAGE_ACCESS_KEY_ID=minioadmin
   STORAGE_SECRET_ACCESS_KEY=minioadmin
   STORAGE_ENDPOINT_URL=http://localhost:9000
   ```

---

## Phase 4: Production Deployment

### 4.1 Server Requirements

**Minimum:**
- 2 CPU cores
- 4GB RAM
- 40GB SSD

**Recommended:**
- 4 CPU cores
- 8GB RAM
- 80GB SSD

### 4.2 Production Database

**Option A: AWS RDS**
1. Create PostgreSQL RDS instance
2. Get connection string
3. Update `DATABASE_URL` in production environment

**Option B: DigitalOcean Managed Database**
1. Create PostgreSQL database
2. Get connection string
3. Update `DATABASE_URL`

**Option C: Self-hosted PostgreSQL**
1. Install PostgreSQL on server
2. Configure authentication
3. Create database
4. Update `DATABASE_URL`

### 4.3 Production Redis

**Option A: AWS ElastiCache**
1. Create Redis cluster
2. Get connection string
3. Update `REDIS_URL`

**Option B: DigitalOcean Redis**
1. Create Redis instance
2. Get connection string
3. Update `REDIS_URL`

**Option C: Self-hosted Redis**
1. Install Redis on server
2. Configure security
3. Update `REDIS_URL`

### 4.4 Build Production Images

```bash
# Backend
cd backend
docker build -t midknight-cipher-backend:latest .

# Frontend
cd ../frontend
docker build -t midknight-cipher-frontend:latest .

# Admin
cd ../admin
docker build -t midknight-cipher-admin:latest .
```

### 4.5 Push to Registry

```bash
# Login to registry
docker login

# Push images
docker push midknight-cipher-backend:latest
docker push midknight-cipher-frontend:latest
docker push midknight-cipher-admin:latest
```

### 4.6 Deploy to Server

**Using Docker Compose on Server:**

1. Copy `docker-compose.staging.yml` to server
2. Update image names to point to registry
3. Update environment variables for production
4. Start services:
   ```bash
   docker-compose -f docker-compose.staging.yml up -d
   ```

**Using Kubernetes:**

1. Create Kubernetes manifests
2. Deploy to cluster
3. Configure services and ingress
4. Configure SSL/TLS

### 4.7 Run Production Migrations

```bash
docker exec <backend-container> alembic upgrade head
```

### 4.8 Configure Nginx Reverse Proxy

**File:** `infrastructure/nginx/nginx.conf`

1. Copy nginx config to server
2. Configure SSL certificates
3. Configure upstream servers
4. Start Nginx:
   ```bash
   nginx -s reload
   ```

### 4.9 Configure SSL/TLS

**Using Let's Encrypt:**
```bash
sudo certbot --nginx -d yourdomain.com
```

**Using custom certificates:**
1. Upload certificates to server
2. Configure Nginx to use certificates
3. Restart Nginx

---

## Phase 5: Post-Deployment Verification

### 5.1 Health Checks

```bash
# Backend health
curl https://api.yourdomain.com/health

# Backend readiness
curl https://api.yourdomain.com/ready

# Frontend
curl https://yourdomain.com

# Admin
curl https://admin.yourdomain.com
```

### 5.2 Database Verification

```bash
# Connect to production database
psql $DATABASE_URL

# Check tables
\dt

# Check recent orders
SELECT * FROM orders ORDER BY created_at DESC LIMIT 10;
```

### 5.3 External Service Verification

**Test Email:**
```bash
# Send test email via backend API
curl -X POST https://api.yourdomain.com/api/v1/auth/test-email
```

**Test Image Upload:**
```bash
# Upload test image
curl -X POST https://api.yourdomain.com/api/v1/uploads/image \
  -F "file=@test.jpg"
```

**Test Payment:**
1. Create test order
2. Initiate payment via Razorpay test mode
3. Verify webhook received
4. Check order status updated

### 5.4 Integration Testing

**Test Complete Flow:**
1. Customer registration
2. Email verification
3. Browse products
4. Add to cart
5. Checkout
6. Payment (test mode)
7. Order confirmation
8. View order in admin
9. Update order status
10. Customer sees updated status

---

## Phase 6: Monitoring and Logging

### 6.1 Configure Monitoring

**Prometheus:**
1. Deploy Prometheus server
2. Configure metrics scraping
3. Set up Grafana dashboards

**File:** `infrastructure/monitoring/prometheus.yml`

### 6.2 Configure Logging

**Backend logs:**
- Structured JSON logging configured
- Logs to stdout (captured by Docker)
- Configure log aggregation (ELK, Datadog, etc.)

**Frontend logs:**
- Browser console logs
- Configure error tracking (Sentry, etc.)

### 6.3 Configure Alerts

**Alert on:**
- High error rate
- High response time
- Database connection failures
- Payment failures
- Low inventory

---

## Phase 7: Backup and Recovery

### 7.1 Database Backups

**Automated Backups:**
```bash
# Add to crontab
0 2 * * * pg_dump $DATABASE_URL > /backups/db_$(date +\%Y\%m\%d).sql
```

**Manual Backup:**
```bash
pg_dump $DATABASE_URL > backup.sql
```

**Restore:**
```bash
psql $DATABASE_URL < backup.sql
```

### 7.2 Code Backups

**Git Repository:**
- Push all changes to Git
- Tag releases
- Maintain release branches

### 7.3 Image Backups

**Docker Images:**
- Push to registry
- Tag versions
- Keep previous versions

---

## Phase 8: Security Hardening

### 8.1 Change Default Secrets

**Before production, change:**
- JWT_SECRET
- SECRET_KEY
- All API keys
- Database passwords

### 8.2 Configure Firewall

**Allow only:**
- HTTP (80)
- HTTPS (443)
- SSH (22) - from specific IPs only

### 8.3 Configure Rate Limiting

**Backend:**
- Rate limiting configured in config
- Adjust based on traffic
- Implement IP-based blocking for abuse

### 8.4 Enable HTTPS Only

**Nginx:**
```nginx
server {
    listen 80;
    server_name yourdomain.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl;
    server_name yourdomain.com;
    # SSL configuration
}
```

### 8.5 Security Headers

**Nginx:**
```nginx
add_header X-Frame-Options "SAMEORIGIN";
add_header X-Content-Type-Options "nosniff";
add_header X-XSS-Protection "1; mode=block";
add_header Strict-Transport-Security "max-age=31536000; includeSubDomains";
```

---

## Phase 9: Performance Optimization

### 9.1 Database Optimization

**Add indexes:**
- Frequently queried columns
- Foreign keys
- Composite indexes for common queries

**Connection Pooling:**
- Adjust pool size based on traffic
- Configure max overflow

### 9.2 Caching

**Redis caching:**
- Product listings
- Category trees
- User sessions
- API responses

**CDN:**
- Serve static assets via CDN
- Cache images
- Cache CSS/JS

### 9.3 Image Optimization

**Next.js Image:**
- Use Next.js Image component
- Configure image domains
- Enable WebP format

---

## Phase 10: Maintenance

### 10.1 Regular Tasks

**Daily:**
- Monitor error logs
- Check payment failures
- Verify backups completed

**Weekly:**
- Review inventory levels
- Update featured products
- Review customer feedback

**Monthly:**
- Database maintenance (VACUUM, ANALYZE)
- Review security logs
- Update dependencies
- Performance review

### 10.2 Updates

**Dependency Updates:**
- Security patches (immediate)
- Feature updates (monthly)
- Major version updates (quarterly)

**Platform Updates:**
- Test in staging first
- Schedule maintenance windows
- Communicate with users

---

## Troubleshooting

### Common Issues

**Backend won't start:**
- Check database connection
- Check Redis connection
- Verify environment variables
- Check logs

**Frontend build fails:**
- Check Node.js version
- Clear cache: `rm -rf .next node_modules`
- Reinstall dependencies: `npm install`

**Images not loading:**
- Check S3/MinIO credentials
- Verify bucket permissions
- Check CORS configuration

**Payments failing:**
- Verify Razorpay keys
- Check webhook configuration
- Test in test mode first

**Emails not sending:**
- Verify SendGrid API key
- Check sender authentication
- Check spam folder

---

## Rollback Procedure

### Database Rollback

```bash
# Downgrade to previous migration
alembic downgrade -1

# Restore from backup
psql $DATABASE_URL < backup.sql
```

### Code Rollback

```bash
# Deploy previous Git tag
git checkout <previous-tag>
docker-compose -f docker-compose.staging.yml up -d --build
```

---

## Contact and Support

**Development Team:** [Contact information]
**Documentation:** See `docs/` directory
**Issues:** Use GitHub issues

---

## Appendix

### A. Port Reference

| Service | Local | Staging | Production |
|---|---:|---:|---:|
| Backend | 8000 | 8000 | 443 (HTTPS) |
| Frontend | 3000 | 3000 | 443 (HTTPS) |
| Admin | 3002 | 3002 | 443 (HTTPS) |
| PostgreSQL | 5432 | 5432 | Internal |
| Redis | 6379 | 6379 | Internal |

### B. Environment Reference

| Variable | Required | Default | Notes |
|---|---|---|---|
| DATABASE_URL | Yes | postgresql://... | PostgreSQL connection |
| REDIS_URL | No | redis://localhost:6379/0 | Optional for MVP |
| JWT_SECRET | Yes | your-secret | Must change in production |
| RAZORPAY_KEY_ID | No | Empty | Required for payments |
| SENDGRID_API_KEY | No | Empty | Required for emails |
| STORAGE_* | No | Empty | Required for image upload |

---

**Last Updated:** 2026-10-31
**Version:** 1.0

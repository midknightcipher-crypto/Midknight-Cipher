# Midknight Cipher System Architecture

## Overview

Midknight Cipher is a modular monolith e-commerce platform for an Indian fashion brand. The architecture prioritizes reliability, maintainability, and the ability to sell products reliably, with clear boundaries that allow future extraction into microservices if needed.

## Architectural Principles

1. **Modular Monolith**: Clear domain boundaries within a single deployment
2. **Domain-Driven Design**: Business logic organized by domain
3. **Layered Architecture**: Clear separation between API, service, repository, and model layers
4. **Data Consistency**: Strong emphasis on inventory and payment consistency
5. **Security First**: Secure authentication, payment processing, and data handling
6. **Performance**: Optimized for mobile-first shopping experience
7. **Scalability Prepared**: Architecture supports future growth without premature complexity

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Midknight Cipher                         │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────────┐         ┌──────────────────┐         │
│  │   Frontend       │         │   Admin Panel    │         │
│  │   (Next.js)      │         │   (Next.js)      │         │
│  │                  │         │                  │         │
│  │  - App Router    │         │  - App Router    │         │
│  │  - React         │         │  - React         │         │
│  │  - Tailwind CSS  │         │  - Tailwind CSS  │         │
│  │  - shadcn/ui     │         │  - shadcn/ui     │         │
│  │  - TanStack Q    │         │  - TanStack Q    │         │
│  │  - Zustand       │         │  - Zustand       │         │
│  └────────┬─────────┘         └────────┬─────────┘         │
│           │                            │                    │
│           └────────────┬───────────────┘                    │
│                        │ HTTP/REST API                       │
│                        │                                     │
│  ┌─────────────────────▼─────────────────────┐             │
│  │          Backend (FastAPI)                │             │
│  │                                             │             │
│  │  ┌─────────────────────────────────────┐  │             │
│  │  │           API Layer                  │  │             │
│  │  │  - /api/v1/auth                     │  │             │
│  │  │  - /api/v1/users                     │  │             │
│  │  │  - /api/v1/products                  │  │             │
│  │  │  - /api/v1/categories                 │  │             │
│  │  │  - /api/v1/collections                │  │             │
│  │  │  - /api/v1/designs                    │  │             │
│  │  │  - /api/v1/inventory                  │  │             │
│  │  │  - /api/v1/cart                       │  │             │
│  │  │  - /api/v1/orders                     │  │             │
│  │  │  - /api/v1/payments                   │  │             │
│  │  │  - /api/v1/shipping                   │  │             │
│  │  │  - /api/v1/coupons                    │  │             │
│  │  │  - /api/v1/reviews                    │  │             │
│  │  │  - /api/v1/wishlist                   │  │             │
│  │  │  - /api/v1/recommendations            │  │             │
│  │  │  - /api/v1/ai                         │  │             │
│  │  └─────────────────┬───────────────────┘  │             │
│  │                    │                       │             │
│  │  ┌─────────────────▼───────────────────┐  │             │
│  │  │        Service Layer                │  │             │
│  │  │  - Business logic                   │  │             │
│  │  │  - Transaction management           │  │             │
│  │  │  - Domain operations                │  │             │
│  │  └─────────────────┬───────────────────┘  │             │
│  │                    │                       │             │
│  │  ┌─────────────────▼───────────────────┐  │             │
│  │  │      Repository Layer               │  │             │
│  │  │  - Data access abstraction          │  │             │
│  │  │  - Query optimization               │  │             │
│  │  └─────────────────┬───────────────────┘  │             │
│  │                    │                       │             │
│  │  ┌─────────────────▼───────────────────┐  │             │
│  │  │         Model Layer                 │  │             │
│  │  │  - SQLAlchemy models                │  │             │
│  │  │  - Pydantic schemas                 │  │             │
│  │  └─────────────────────────────────────┘  │             │
│  │                                             │             │
│  └─────────────────────┬─────────────────────┘             │
│                        │                                     │
│  ┌─────────────────────▼─────────────────────┐             │
│  │          Background Workers                │             │
│  │          (Celery + Redis)                  │             │
│  │                                             │             │
│  │  - Email notifications                     │             │
│  │  - Image processing                        │             │
│  │  - Analytics aggregation                   │             │
│  │  - Cache warming                           │             │
│  └─────────────────────────────────────────────┘             │
│                                                              │
└──────────────────────────────────────────────────────────────┘
                        │
                        │
        ┌───────────────┼───────────────┐
        │               │               │
┌───────▼──────┐  ┌─────▼─────┐  ┌─────▼─────┐
│  PostgreSQL  │  │   Redis   │  │ S3 Storage│
│              │  │           │  │           │
│  - Products  │  │  - Cache  │  │  - Images │
│  - Orders    │  │  - Queue  │  │  - Videos │
│  - Users     │  │  - Session│  │  - Artwork│
│  - Inventory │  │           │  │           │
└──────────────┘  └───────────┘  └───────────┘
```

## Backend Domain Modules

### Core Module Boundaries

Each module has clear separation:
- **API Layer**: FastAPI route handlers
- **Schema Layer**: Pydantic models for request/response
- **Service Layer**: Business logic and domain operations
- **Repository Layer**: Data access abstraction
- **Model Layer**: SQLAlchemy ORM models

#### 1. Authentication Module
- User registration and login
- JWT token management
- Password reset
- Email verification
- Session management
- OAuth abstraction (future Google login)

#### 2. Users Module
- User profile management
- Address management
- User preferences
- Customer segmentation data

#### 3. Products Module
- Product catalog
- Product variants
- Base garments
- Product images/videos
- Size guides
- Fit descriptions

#### 4. Categories Module
- Category hierarchy
- Category metadata
- Category-specific attributes

#### 5. Collections Module
- Seasonal collections
- Featured collections
- Campaign collections
- Collection-product relationships

#### 6. Designs Module
- Design artwork management
- Design versioning
- Copyright/licensing tracking
- Design-product associations
- Print specifications

#### 7. Inventory Module
- Stock management
- Inventory movements (history)
- Reservation system
- Low-stock alerts
- Warehouse tracking

#### 8. Cart Module
- Guest cart support
- Authenticated cart
- Cart merge (guest → authenticated)
- Coupon application
- Price calculation

#### 9. Orders Module
- Order creation
- Order state machine
- Order history
- Order status tracking
- Customer order management

#### 10. Payments Module
- Payment provider abstraction
- Payment creation
- Payment verification
- Webhook handling (idempotent)
- Refund processing
- Payment transaction history

#### 11. Shipping Module
- Shipping provider abstraction
- Rate calculation
- Shipment creation
- Tracking integration
- RTO handling

#### 12. Coupons Module
- Coupon creation
- Coupon validation
- Discount calculation
- Usage tracking
- Expiry management

#### 13. Reviews Module
- Product reviews
- Rating system
- Image uploads
- Moderation
- Verified purchase tracking

#### 14. Wishlist Module
- Wishlist management
- Wishlist analytics (future)
- Wishlist-to-cart conversion

#### 15. Recommendations Module
- Product recommendations
- "Complete the Look" system
- Personalized suggestions (future AI integration)

#### 16. Notifications Module
- Email notifications
- SMS notifications (future)
- Push notifications (future)
- Notification preferences

#### 17. Analytics Module
- Sales metrics
- Product performance
- Design performance
- Color/size analytics
- Customer behavior tracking

#### 18. Admin Module
- Admin authentication
- Dashboard metrics
- Content management
- Order management
- Inventory management

## Frontend Architecture

### Technology Stack
- **Framework**: Next.js 14+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Components**: shadcn/ui
- **State Management**: Zustand (global), React Context (local)
- **Data Fetching**: TanStack Query
- **Forms**: React Hook Form + Zod
- **Animations**: Framer Motion (selective)
- **Icons**: Lucide React

### Application Structure

```
frontend/
├── app/                          # Next.js App Router
│   ├── (auth)/                   # Auth routes group
│   │   ├── login/
│   │   ├── register/
│   │   └── reset-password/
│   ├── (shop)/                   # Shop routes group
│   │   ├── products/
│   │   ├── collections/
│   │   ├── category/
│   │   └── search/
│   ├── (account)/                # Account routes group
│   │   ├── profile/
│   │   ├── orders/
│   │   ├── wishlist/
│   │   └── addresses/
│   ├── (checkout)/               # Checkout routes group
│   │   └── checkout/
│   ├── (admin)/                  # Admin routes group
│   │   └── admin/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── ui/                       # shadcn/ui components
│   ├── layout/                   # Layout components
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── MobileNav.tsx
│   ├── product/                  # Product components
│   │   ├── ProductCard.tsx
│   │   ├── ProductImage.tsx
│   │   ├── SizeSelector.tsx
│   │   └── ColorSelector.tsx
│   ├── cart/                     # Cart components
│   ├── checkout/                 # Checkout components
│   ├── account/                  # Account components
│   └── admin/                    # Admin components
├── features/                     # Feature-based modules
│   ├── auth/
│   ├── products/
│   ├── cart/
│   ├── checkout/
│   └── orders/
├── hooks/                        # Custom React hooks
├── lib/                          # Utilities
│   ├── api/                      # API client
│   ├── utils.ts
│   └── constants.ts
├── stores/                       # Zustand stores
│   ├── cart-store.ts
│   ├── user-store.ts
│   └── ui-store.ts
├── types/                        # TypeScript types
├── public/                       # Static assets
└── tests/                        # Tests
```

### Design System

#### Color Tokens
```css
--background: #F7F6F2;
--foreground: #111111;
--muted: #686863;
--surface: #FFFFFF;
--border: #E4E2DC;
--accent: #8B2635;
```

#### Typography
- Clean, modern typography
- Hierarchy for fashion brand feel
- Mobile-optimized sizing

#### Component Principles
- Mobile-first responsive design
- Accessible (semantic HTML, keyboard nav)
- Fast (lazy loading, optimized images)
- Minimal animations (performance)

## API Design

### Versioning
All APIs are versioned: `/api/v1/*`

### Consistent Response Format

**Success Response**
```json
{
  "data": { ... },
  "meta": {
    "request_id": "uuid",
    "timestamp": "ISO-8601"
  }
}
```

**Error Response**
```json
{
  "error": {
    "code": "PRODUCT_OUT_OF_STOCK",
    "message": "The selected variant is currently out of stock.",
    "details": { ... },
    "request_id": "uuid"
  }
}
```

### API Endpoints Overview

#### Authentication
- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/logout`
- `POST /api/v1/auth/refresh`
- `POST /api/v1/auth/forgot-password`
- `POST /api/v1/auth/reset-password`
- `POST /api/v1/auth/verify-email`

#### Users
- `GET /api/v1/users/me`
- `PATCH /api/v1/users/me`
- `GET /api/v1/users/me/addresses`
- `POST /api/v1/users/me/addresses`
- `PATCH /api/v1/users/me/addresses/{id}`
- `DELETE /api/v1/users/me/addresses/{id}`

#### Products
- `GET /api/v1/products`
- `GET /api/v1/products/{id}`
- `GET /api/v1/products/{id}/variants`
- `GET /api/v1/products/search`

#### Categories
- `GET /api/v1/categories`
- `GET /api/v1/categories/{slug}`

#### Collections
- `GET /api/v1/collections`
- `GET /api/v1/collections/{slug}`
- `GET /api/v1/collections/{slug}/products`

#### Designs
- `GET /api/v1/designs` (admin)
- `POST /api/v1/designs` (admin)
- `GET /api/v1/designs/{id}` (admin)
- `PATCH /api/v1/designs/{id}` (admin)

#### Inventory
- `GET /api/v1/inventory/products/{id}` (admin)
- `POST /api/v1/inventory/adjust` (admin)
- `GET /api/v1/inventory/alerts` (admin)

#### Cart
- `GET /api/v1/cart`
- `POST /api/v1/cart/items`
- `PATCH /api/v1/cart/items/{id}`
- `DELETE /api/v1/cart/items/{id}`
- `POST /api/v1/cart/apply-coupon`
- `DELETE /api/v1/cart/coupon`

#### Orders
- `POST /api/v1/orders`
- `GET /api/v1/orders/me`
- `GET /api/v1/orders/me/{id}`
- `POST /api/v1/orders/{id}/cancel`
- `POST /api/v1/orders/{id}/return`

#### Payments
- `POST /api/v1/payments/create`
- `POST /api/v1/payments/webhook` (provider-specific)
- `POST /api/v1/payments/{id}/refund` (admin)

#### Shipping
- `GET /api/v1/shipping/rates`
- `POST /api/v1/shipping/track`

#### Coupons
- `GET /api/v1/coupons/validate`
- `GET /api/v1/coupons` (admin)
- `POST /api/v1/coupons` (admin)

#### Reviews
- `GET /api/v1/products/{id}/reviews`
- `POST /api/v1/products/{id}/reviews`
- `POST /api/v1/reviews/{id}/helpful`

#### Wishlist
- `GET /api/v1/wishlist`
- `POST /api/v1/wishlist`
- `DELETE /api/v1/wishlist/{id}`

#### Recommendations
- `GET /api/v1/recommendations/products/{id}`
- `GET /api/v1/recommendations/complete-the-look/{id}`

#### AI (Future)
- `POST /api/v1/ai/stylist`
- `POST /api/v1/ai/size-recommendation`

#### Health & Metrics
- `GET /health`
- `GET /ready`
- `GET /metrics`

## Data Flow Examples

### Product Browse Flow
```
Customer → Frontend → API (GET /api/v1/products) 
           → Service (ProductService.list()) 
           → Repository (ProductRepository.list()) 
           → PostgreSQL 
           → Repository → Service → API → Frontend → Customer
```

### Checkout Flow
```
Customer → Frontend → API (POST /api/v1/orders)
           → Service (OrderService.create())
           → Transaction:
             - Reserve inventory (InventoryService.reserve())
             - Create payment (PaymentService.create())
             - Create order (OrderRepository.create())
           → Payment Provider
           → Webhook → API (POST /api/v1/payments/webhook)
           → Service (PaymentService.verify())
           → Update order status
           → Release inventory if failed
```

### Inventory Reservation
```
Order Service → Inventory Service → Transaction:
  - Check available stock
  - Create reservation record
  - Decrement available stock
  - Increment reserved stock
  - Create inventory movement
  → Commit
```

## Security Architecture

### Authentication
- HTTP-only secure cookies for JWT
- Short-lived access tokens (15 min)
- Refresh tokens (7 days)
- Secure token storage

### Authorization
- Role-based access control (RBAC)
- Admin vs customer roles
- Resource ownership checks

### API Security
- CORS configuration
- Rate limiting (per endpoint)
- Input validation (Pydantic)
- SQL injection prevention (ORM)
- XSS protection
- CSRF protection

### Payment Security
- Webhook signature verification
- Idempotency keys
- Never trust frontend payment status
- Server-side payment verification

### Data Security
- Environment variable secrets
- No secrets in code
- Encrypted passwords (bcrypt)
- PII protection
- Audit logging

## Performance Architecture

### Caching Strategy
- Redis for:
  - Session storage
  - Cart data (temporary)
  - Frequently accessed products
  - Coupon validation
- CDN for static assets
- Image optimization (Next.js Image)

### Database Optimization
- Connection pooling
- Query optimization
- Strategic indexes
- Pagination
- N+1 query prevention

### Frontend Performance
- Server Components where beneficial
- Lazy loading images
- Code splitting
- Minimal JavaScript
- Optimized bundle size

## Scalability Considerations

### Current Phase (MVP)
- Single deployment
- Modular monolith
- Shared database
- Horizontal scaling via containers

### Future Scaling Path
1. **Service Extraction**: Extract high-traffic domains (e.g., Orders, Payments)
2. **Database Sharding**: Split by customer or product
3. **CQRS**: Separate read/write models for analytics
4. **Event-Driven**: Add message queue (RabbitMQ/Kafka)
5. **Read Replicas**: For analytics and reporting

## Infrastructure Architecture

### Local Development
```
Docker Compose:
- Frontend (Next.js)
- Backend (FastAPI)
- PostgreSQL
- Redis
```

### Production (Future)
```
- AWS EKS or ECS
- RDS PostgreSQL
- ElastiCache Redis
- S3 for storage
- CloudFront CDN
- Application Load Balancer
```

## External Integrations

### Payment Providers (Abstracted)
- Razorpay (India-focused, likely first)
- Stripe (global, future)
- PhonePe/Google Pay (UPI, future)

### Shipping Providers (Abstracted)
- Delhivery
- Shiprocket
- Ecom Express
- Dunzo (hyperlocal, future)

### Email Service
- SendGrid
- AWS SES
- Resend

### Storage
- AWS S3 or compatible
- CloudFront CDN

## Monitoring & Observability

### Logging
- Structured JSON logs
- Request ID correlation
- Log levels: DEBUG, INFO, WARNING, ERROR
- Sensitive data redaction

### Health Checks
- `/health` - Basic health
- `/ready` - Readiness (dependencies)
- `/metrics` - Metrics endpoint

### Error Tracking
- Sentry integration (future)
- Error context logging
- Stack traces (dev only)

### Metrics (Future)
- Request latency
- Error rates
- Order volume
- Payment success rate
- Inventory accuracy

## Risk Mitigation

### Technical Risks
1. **Inventory Overselling**
   - Mitigation: Database transactions, reservation system
2. **Payment Duplication**
   - Mitigation: Idempotency keys, webhook verification
3. **Database Performance**
   - Mitigation: Indexes, query optimization, caching
4. **Session Security**
   - Mitigation: HTTP-only cookies, secure flags

### Business Risks
1. **Payment Failure**
   - Mitigation: Multiple provider abstraction, retry logic
2. **Shipping Delays**
   - Mitigation: Provider abstraction, tracking
3. **High Return Rate**
   - Mitigation: Size guides, accurate descriptions, analytics

## Technology Rationale

### Next.js
- Server-side rendering for SEO
- Built-in optimization
- Strong ecosystem
- Vercel deployment ready

### FastAPI
- Fast performance
- Automatic OpenAPI docs
- Type safety with Pydantic
- Async support

### PostgreSQL
- ACID compliance (critical for inventory/payments)
- Full-text search
- JSON support
- Mature ecosystem

### Redis
- Fast in-memory operations
- Session management
- Background job queue
- Caching

### Docker
- Consistent environments
- Easy deployment
- Service isolation
- Development simplicity

## Development Workflow

### Git Strategy
- Feature branches
- Meaningful commits
- Code review (future)
- CI/CD pipeline (future)

### Quality Gates
- Unit tests
- Integration tests
- Type checking
- Linting
- Manual testing of critical flows

## Next Steps

1. Implement Phase 1: Foundation
2. Implement Phase 2: Authentication
3. Implement Phase 3: Product Catalog
4. Continue through all phases per implementation plan

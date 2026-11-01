# Midknight Cipher

A modern Indian fashion brand e-commerce platform built with Next.js and FastAPI.

## Vision

Midknight Cipher is building its own fashion brand focused on:
- Original graphic T-shirts
- Premium quality garments
- Affordable pricing
- Strong visual identity
- Excellent customer experience

## Tech Stack

### Frontend (Customer Storefront)
- **Framework**: Next.js 14+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Components**: shadcn/ui
- **State Management**: Zustand
- **Data Fetching**: TanStack Query
- **Forms**: React Hook Form + Zod
- **Animations**: Framer Motion

### Admin Panel
- **Framework**: Next.js 14+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Components**: shadcn/ui
- **State Management**: Zustand
- **Data Fetching**: Axios
- **Forms**: React Hook Form + Zod
- **Charts**: Recharts

### Backend
- **Framework**: FastAPI
- **Language**: Python
- **ORM**: SQLAlchemy 2.x
- **Migrations**: Alembic
- **Validation**: Pydantic v2
- **Auth**: JWT with HTTP-only cookies

### Database & Infrastructure
- **Database**: PostgreSQL
- **Cache/Queue**: Redis
- **Background Jobs**: Celery
- **Storage**: S3-compatible
- **Containerization**: Docker

## Project Structure

```
midknight-cipher/
├── admin/             # Admin panel (Next.js)
├── frontend/          # Customer storefront (Next.js)
├── backend/           # FastAPI application
├── infrastructure/    # Docker and deployment configs
├── docs/              # Documentation
├── scripts/           # Utility scripts
└── docker-compose.yml # Local development
```

## Getting Started

### Prerequisites
- Docker and Docker Compose
- Node.js 18+ (for local frontend development)
- Python 3.11+ (for local backend development)

### Quick Start with Docker

```bash
# Clone the repository
git clone <repository-url>
cd midknight-cipher

# Start all services
docker compose up --build

# The application will be available at:
# Frontend: http://localhost:3000
# Admin Panel: http://localhost:3002
# Backend API: http://localhost:8000
# API Docs: http://localhost:8000/docs
```

### Local Development

#### Backend

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Set up environment variables
cp .env.example .env
# Edit .env with your configuration

# Run migrations
alembic upgrade head

# Start development server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

#### Frontend

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

#### Admin Panel

```bash
cd admin

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your configuration

# Start development server
npm run dev
```

## Documentation

- [Architecture](docs/architecture.md) - System architecture and design
- [Database Schema](docs/database.md) - Database design and relationships
- [Implementation Plan](docs/implementation-plan.md) - Phase-by-phase implementation
- [Roadmap](docs/roadmap.md) - Product roadmap and milestones
- [Admin Panel](admin/README.md) - Admin panel documentation

## Implementation Status

### Phase 0: Discovery ✅
- Repository inspection
- Architecture documentation
- Database schema design
- Implementation plan
- Roadmap

### Phase 1: Foundation (Next)
- Repository structure
- Next.js setup
- FastAPI setup
- PostgreSQL configuration
- Redis configuration
- Docker Compose
- Health endpoints

### Phase 2: Authentication
- User registration/login
- JWT authentication
- Password reset
- Email verification
- User profiles
- Address management

### Phase 3: Product Catalog
- Product models
- Product variants
- Categories
- Collections
- Designs
- Search and filters

### Phase 4: Admin ✅ (Foundation)
- Admin panel structure (separate from frontend)
- Admin layout with sidebar and navigation
- Authentication flow
- API client with auth handling
- Admin API endpoints (placeholder)
- Admin roles and permissions models
- Category hierarchy support
- Database migration for admin
- ⏳ Full admin features implementation (in progress)

### Phase 5: Cart + Checkout
- Shopping cart
- Guest cart
- Cart merge
- Coupons
- Checkout flow
- Order creation

### Phase 6: Payments + Orders
- Payment integration
- Payment verification
- Webhook handling
- Order state machine
- Refund processing

### Phase 7: Customer Experience
- Wishlist
- Reviews
- Order history
- Return requests
- Notifications

### Phase 8: Analytics
- Sales dashboard
- Product performance
- Design performance
- Inventory analytics

### Phase 9: AI Foundation
- Recommendation interfaces
- Size recommendation
- Customer preferences

## Design System

### Color Tokens
- Background: `#0B0B0D` (Deep black)
- Primary text: `#F5F3EE` (Warm white)
- Secondary text: `#A6A39B` (Muted neutral)
- Surface: `#151518` (Dark surface)
- Border: `#2A2A2F` (Subtle border)
- Accent: `#B08D57` (Gold)
- Secondary Accent: `#7C1F35` (Burgundy)

### Principles
- Dark editorial design
- Mobile-first responsive
- Clean and minimal
- Premium feel
- Fast performance

## API Documentation

Once the backend is running, visit:
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## Testing

### Backend Tests
```bash
cd backend
pytest
```

### Frontend Tests
```bash
cd frontend
npm test
```

## Contributing

This is a proprietary project. Contribution guidelines will be established as the team grows.

## License

Proprietary - All rights reserved

## Contact

For questions about this project, please contact the development team.

---

**Built with ❤️ for Midknight Cipher**

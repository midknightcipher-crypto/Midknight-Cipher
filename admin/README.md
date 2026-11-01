# Midknight Cipher Admin Panel

A separate administration interface for the Midknight Cipher e-commerce platform.

## Tech Stack

- **Next.js 14.1.0** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **shadcn/ui** components
- **Axios** for API communication
- **React Hook Form + Zod** for form validation
- **Zustand** for state management
- **Recharts** for analytics charts

## Project Structure

```
admin/
├── public/
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   └── login/          # Admin login page
│   │   ├── (dashboard)/
│   │   │   ├── layout.tsx      # Dashboard layout with sidebar
│   │   │   ├── dashboard/      # Dashboard overview
│   │   │   ├── catalog/
│   │   │   │   ├── products/   # Product management
│   │   │   │   ├── categories/ # Category management
│   │   │   │   └── collections/# Collection management
│   │   │   ├── inventory/      # Inventory management
│   │   │   ├── orders/         # Order management
│   │   │   ├── payments/       # Payment management
│   │   │   ├── customers/      # Customer management
│   │   │   ├── payment-methods/# Payment gateway management
│   │   │   └── settings/       # Settings
│   │   ├── globals.css
│   │   └── layout.tsx
│   ├── components/
│   │   ├── layout/              # Layout components (sidebar, top-nav)
│   │   └── ui/                  # shadcn/ui components
│   ├── lib/
│   │   ├── api-client.ts        # API client with auth
│   │   └── utils.ts            # Utility functions
│   └── ...
├── .env.example
├── Dockerfile
├── package.json
├── next.config.mjs
├── tsconfig.json
└── tailwind.config.ts
```

## Getting Started

### Prerequisites

- Node.js 18+
- Backend API running on port 8000

### Installation

1. Copy environment variables:
```bash
cp .env.example .env
```

2. Install dependencies:
```bash
npm install
```

3. Run development server:
```bash
npm run dev
```

The admin panel will be available at `http://localhost:3000`

### Build for Production

```bash
npm run build
npm start
```

### Docker

Build and run with Docker Compose:
```bash
docker-compose up admin
```

## Configuration

### Environment Variables

- `NEXT_PUBLIC_BACKEND_URL`: Backend API URL (default: `http://localhost:8000`)
- `PORT`: Admin panel port (default: 3000, mapped to 3002 in Docker Compose)

### API Client

The admin panel uses a centralized API client (`src/lib/api-client.ts`) that:

- Automatically includes JWT tokens in requests
- Handles token expiration and redirects to login
- Provides typed methods for all admin endpoints

## Features

### Authentication

- Admin-only login via `/api/v1/admin/auth/login`
- JWT token-based authentication
- Automatic token refresh handling
- Protected routes require authentication

### Dashboard

- Overview statistics (revenue, orders, customers, products)
- Date range filters (today, 7 days, 30 days, custom)
- Analytics charts (sales over time, order status, best-selling products)

### Catalog Management

#### Categories
- Hierarchical category structure with parent-child relationships
- Two browsing views:
  - View A: Browse by product type (T-shirts, Shirts, Jeans, etc.)
  - View B: Browse through "Clothing" hierarchy
- CRUD operations for categories
- Category ordering and status management

#### Products
- Product listing with search, filters, and pagination
- Product creation and editing with:
  - Basic information (name, description, category)
  - Variants (sizes, colors, SKUs)
  - Images with ordering
  - Pricing (price, compare-at price)
  - Inventory integration
  - SEO metadata
  - Featured/new/bestseller flags

#### Collections
- Product collection management
- Collection product assignments

### Order Management

- Order listing with comprehensive filters:
  - Date range
  - Order status
  - Payment status
  - Payment method (Online/COD)
  - Customer
  - Order number
  - Order amount
- Order detail views with:
  - Items and variants
  - Shipping and billing addresses
  - Payment information
  - Order status history
- Valid order status transitions

### Payment Management

- Payment listing with filters:
  - Payment status (pending, completed, failed, refunded)
  - Payment method
  - Gateway
  - Date and amount range
- Payment details with:
  - Transaction references
  - Gateway metadata
  - Refund information

### Customer Management

- Customer listing with filters:
  - Registration date
  - Order count
  - Account status
  - Lifetime spend
- Customer detail views with:
  - Profile information
  - Saved addresses
  - Order history
  - Payment history

### Payment Gateway Management

- Gateway configuration and status
- COD availability settings
- Transaction health monitoring
- Secure credential handling (never exposed in frontend)

## Brand and Design

### Brand Colors

- Background: `#F7F6F2` (light gray)
- Primary text: `#111111` (dark gray)
- Accent: `#8B2635` (burgundy)

### Design Principles

- Clean, professional interface
- Responsive design for mobile and tablet
- Accessible keyboard navigation
- Loading skeletons and empty states
- Consistent status badges
- Toast notifications
- Confirmation dialogs

## Security

- Server-side authorization required for all admin operations
- Admin role and permission system
- JWT token-based authentication
- CORS configuration
- No sensitive data exposed in frontend
- Secure token storage in localStorage

## Backend Integration

The admin panel integrates with the backend API at `/api/v1/admin/*`:

- `/api/v1/admin/auth/*` - Authentication
- `/api/v1/admin/dashboard/*` - Dashboard statistics
- `/api/v1/admin/categories/*` - Category management
- `/api/v1/admin/products/*` - Product management
- `/api/v1/admin/orders/*` - Order management
- `/api/v1/admin/payments/*` - Payment management
- `/api/v1/admin/customers/*` - Customer management

## Development

### Type Checking

```bash
npm run type-check
```

### Linting

```bash
npm run lint
```

### Adding New Components

1. Create component in `src/components/`
2. Use shadcn/ui components as base
3. Follow existing code conventions
4. Add TypeScript types

### Adding New Pages

1. Create page in `src/app/(dashboard)/`
2. Use the dashboard layout
3. Implement API client methods
4. Add error handling and loading states

## Current Status

The admin panel foundation is complete with:

- ✅ Next.js 14 + TypeScript + Tailwind setup
- ✅ Admin layout with collapsible sidebar
- ✅ Authentication flow
- ✅ API client with auth handling
- ✅ Basic page structure for all sections
- ✅ shadcn/ui components integration
- ✅ Docker configuration
- ✅ Production build verified

### Backend Integration Status

- ✅ Admin API endpoints created (placeholder implementations)
- ✅ Admin roles and permissions models added
- ✅ Category hierarchy support (parent_id)
- ✅ Database migration for admin support
- ⏳ Full CRUD implementations (TODO)
- ⏳ Real API integrations (TODO)
- ⏳ Analytics calculations (TODO)

### TODO Items

The following features require backend implementation:

1. **Complete Admin Authentication**
   - User lookup and password verification
   - Admin role validation
   - Permission-based access control

2. **Dashboard Analytics**
   - Real statistics calculation
   - Chart data generation
   - Date range filtering

3. **Category Management**
   - Full CRUD with hierarchy
   - Tree view for nested categories
   - Product count per category

4. **Product Management**
   - Complete product forms
   - Image upload handling
   - Variant management
   - Inventory integration

5. **Order Management**
   - Order listing with all filters
   - Order detail views
   - Status transition validation
   - Order history tracking

6. **Payment Management**
   - Payment listing and details
   - Refund operations
   - Gateway integration

7. **Customer Management**
   - Customer profiles
   - Order history
   - Address management

## Contributing

1. Follow existing code style
2. Add TypeScript types for all new code
3. Test thoroughly before committing
4. Update documentation as needed

## License

Part of the Midknight Cipher project.

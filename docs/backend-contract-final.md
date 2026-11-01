# Backend Contract Final

This is the authoritative backend contract document for Midknight Cipher frontend integration.

## API Conventions

### Base URL
```
https://api.midknightcipher.com/api/v1
```

### Authentication
- **Method:** JWT Bearer Token
- **Header:** `Authorization: Bearer {access_token}`
- **Token Lifetime:** 15 minutes (access token)
- **Refresh Token:** 7 days
- **Refresh Endpoint:** POST /auth/refresh

### Response Format
**Success:**
```json
{
  "success": true,
  "data": { ... }
}
```

**Error:**
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable error message",
    "details": { ... }
  },
  "request_id": "uuid"
}
```

### Common Error Codes
- `VALIDATION_ERROR` - Request validation failed
- `UNAUTHORIZED` - Invalid or missing authentication
- `FORBIDDEN` - Insufficient permissions
- `NOT_FOUND` - Resource not found
- `CONFLICT` - Resource conflict (e.g., duplicate)
- `RATE_LIMIT_EXCEEDED` - Too many requests
- `INTERNAL_ERROR` - Server error

### Pagination
**Query Parameters:**
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 20, max: 100)

**Response:**
```json
{
  "items": [...],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 100,
    "total_pages": 5
  }
}
```

### Idempotency
All POST/PUT/PATCH operations should support idempotency via:
- Header: `Idempotency-Key: {uuid}`
- Store key for 24 hours
- Return cached response for duplicate keys

---

## Authentication

### POST /auth/register
Register a new user account.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "SecurePass123",
  "first_name": "John",
  "last_name": "Doe"
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "first_name": "John",
      "last_name": "Doe",
      "is_verified": false
    },
    "access_token": "jwt_token",
    "refresh_token": "jwt_token"
  }
}
```

### POST /auth/login
Authenticate user and return tokens.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "SecurePass123"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "user": { ... },
    "access_token": "jwt_token",
    "refresh_token": "jwt_token"
  }
}
```

### POST /auth/logout
Invalidate refresh token.

**Headers:** `Authorization: Bearer {access_token}`

**Response (204):** No content

### POST /auth/refresh
Refresh access token using refresh token.

**Request:**
```json
{
  "refresh_token": "jwt_token"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "access_token": "new_jwt_token",
    "refresh_token": "new_jwt_token"
  }
}
```

### POST /auth/forgot-password
Initiate password reset.

**Request:**
```json
{
  "email": "user@example.com"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "message": "If an account exists, a reset link has been sent"
  }
}
```

### POST /auth/reset-password
Complete password reset with token.

**Request:**
```json
{
  "token": "reset_token",
  "new_password": "NewSecurePass123"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "message": "Password reset successful"
  }
}
```

### POST /auth/verify-email
Verify email address with token.

**Request:**
```json
{
  "token": "verification_token"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "message": "Email verified successfully"
  }
}
```

### GET /auth/me
Get current authenticated user.

**Headers:** `Authorization: Bearer {access_token}`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "email": "user@example.com",
    "first_name": "John",
    "last_name": "Doe",
    "is_verified": true,
    "created_at": "2024-01-01T00:00:00Z"
  }
}
```

---

## Users

### PATCH /users/me
Update user profile.

**Headers:** `Authorization: Bearer {access_token}`

**Request:**
```json
{
  "first_name": "John",
  "last_name": "Smith",
  "phone": "+91 98765 43210"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": { "user": { ... } }
}
```

---

## Addresses

### GET /addresses
Get user's addresses.

**Headers:** `Authorization: Bearer {access_token}`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "addresses": [
      {
        "id": "uuid",
        "full_name": "John Doe",
        "phone": "+91 98765 43210",
        "address_line1": "123 Street",
        "address_line2": "Apt 4B",
        "city": "Mumbai",
        "state": "Maharashtra",
        "postal_code": "400001",
        "country": "India",
        "is_default": true
      }
    ]
  }
}
```

### POST /addresses
Create new address.

**Headers:** `Authorization: Bearer {access_token}`

**Request:**
```json
{
  "full_name": "John Doe",
  "phone": "+91 98765 43210",
  "address_line1": "123 Street",
  "address_line2": "Apt 4B",
  "city": "Mumbai",
  "state": "Maharashtra",
  "postal_code": "400001",
  "country": "India",
  "is_default": false
}
```

**Response (201):**
```json
{
  "success": true,
  "data": { "address": { ... } }
}
```

### PATCH /addresses/{id}
Update address.

**Headers:** `Authorization: Bearer {access_token}`

**Request:** Same as create (all fields optional)

**Response (200):**
```json
{
  "success": true,
  "data": { "address": { ... } }
}
```

### DELETE /addresses/{id}
Delete address.

**Headers:** `Authorization: Bearer {access_token}`

**Response (204):** No content

---

## Products

### GET /products
List products with filtering, pagination, and sorting.

**Query Parameters:**
- `page` (optional, default: 1)
- `limit` (optional, default: 20, max: 100)
- `category` (optional, slug)
- `collection` (optional, slug)
- `color` (optional, string)
- `size` (optional, enum: XS|S|M|L|XL|XXL)
- `fit` (optional, enum: oversized|relaxed|regular|slim)
- `price_min` (optional, number)
- `price_max` (optional, number)
- `availability` (optional, enum: in_stock|low_stock|out_of_stock)
- `is_new` (optional, boolean)
- `is_featured` (optional, boolean)
- `is_bestseller` (optional, boolean)
- `is_limited` (optional, boolean)
- `search` (optional, string)
- `sort` (optional, enum: featured|newest|best_selling|price_low|price_high)

**Response (200):**
```json
{
  "success": true,
  "data": {
    "products": [
      {
        "id": "uuid",
        "name": "Cipher Oversized Tee",
        "slug": "cipher-oversized-tee",
        "description": "Product description",
        "category_id": "uuid",
        "base_garment_id": "uuid",
        "design_id": "uuid",
        "is_active": true,
        "is_featured": true,
        "is_new": true,
        "is_bestseller": false,
        "is_limited": false,
        "seo_title": "SEO Title",
        "seo_description": "SEO Description",
        "created_at": "2024-01-01T00:00:00Z",
        "updated_at": "2024-01-01T00:00:00Z",
        "images": [
          {
            "id": "uuid",
            "image_url": "https://...",
            "alt_text": "Alt text",
            "sort_order": 0,
            "is_primary": true
          }
        ],
        "variants": [
          {
            "id": "uuid",
            "sku": "MC-PROD-001-BLK-L",
            "color": "Black",
            "color_code": "#000000",
            "size": "L",
            "price": 899.00,
            "compare_at_price": 1078.80,
            "weight": 240,
            "is_active": true,
            "stock_status": "in_stock",
            "available_quantity": 50
          }
        ],
        "base_garment": {
          "id": "uuid",
          "name": "Base Garment",
          "fit_type": "oversized",
          "gsm": 240,
          "garment_type": "T-Shirt",
          "care_instructions": "Care instructions"
        }
      }
    ],
    "pagination": { ... }
  }
}
```

**CRITICAL:** The frontend MUST NOT be authoritative for price, inventory, or availability. The backend provides all authoritative values.

### GET /products/{slug}
Get single product by slug.

**Response (200):** Same product object as above

**Response (404):**
```json
{
  "success": false,
  "error": {
    "code": "NOT_FOUND",
    "message": "Product not found"
  }
}
```

---

## Categories

### GET /categories
List all active categories.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "categories": [
      {
        "id": "uuid",
        "name": "T-Shirts",
        "slug": "tshirts",
        "description": "Description",
        "sort_order": 1,
        "is_active": true
      }
    ]
  }
}
```

### GET /categories/{slug}
Get single category by slug.

**Response (200):** Same category object as above

---

## Collections

### GET /collections
List all active collections.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "collections": [
      {
        "id": "uuid",
        "name": "DROP 001",
        "slug": "drop-001",
        "description": "Description",
        "is_active": true,
        "sort_order": 1
      }
    ]
  }
}
```

### GET /collections/{slug}
Get single collection by slug with products.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "collection": { ... },
    "products": [ ... ]
  }
}
```

---

## Cart

### GET /cart
Get current user's cart.

**Headers:** `Authorization: Bearer {access_token}`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "items": [
      {
        "id": "uuid",
        "variant_id": "uuid",
        "quantity": 2,
        "price_at_add": 899.00,
        "product": {
          "id": "uuid",
          "name": "Cipher Oversized Tee",
          "slug": "cipher-oversized-tee",
          "images": [ ... ]
        },
        "variant": {
          "id": "uuid",
          "sku": "MC-PROD-001-BLK-L",
          "color": "Black",
          "color_code": "#000000",
          "size": "L",
          "price": 899.00,
          "stock_status": "in_stock"
        }
      }
    ],
    "subtotal": 1798.00,
    "discount_amount": 0.00,
    "shipping_amount": 0.00,
    "tax_amount": 0.00,
    "total_amount": 1798.00,
    "created_at": "2024-01-01T00:00:00Z",
    "updated_at": "2024-01-01T00:00:00Z"
  }
}
```

**CRITICAL:** All pricing (subtotal, discount, shipping, tax, total) MUST be calculated authoritatively by the backend. Frontend values are for display only.

### POST /cart/items
Add item to cart.

**Headers:** `Authorization: Bearer {access_token}`

**Request:**
```json
{
  "variant_id": "uuid",
  "quantity": 2
}
```

**Response (201):** Updated cart object

**Validation:**
- Variant must exist and be active
- Variant must have sufficient inventory
- Quantity must be positive and within limits

### PATCH /cart/items/{item_id}
Update item quantity.

**Headers:** `Authorization: Bearer {access_token}`

**Request:**
```json
{
  "quantity": 3
}
```

**Response (200):** Updated cart object

### DELETE /cart/items/{item_id}
Remove item from cart.

**Headers:** `Authorization: Bearer {access_token}`

**Response (200):** Updated cart object

### DELETE /cart
Clear entire cart.

**Headers:** `Authorization: Bearer {access_token}`

**Response (204):** No content

---

## Wishlist

### GET /wishlist
Get current user's wishlist.

**Headers:** `Authorization: Bearer {access_token}`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "items": [
      {
        "id": "uuid",
        "product_id": "uuid",
        "created_at": "2024-01-01T00:00:00Z",
        "product": {
          "id": "uuid",
          "name": "Cipher Oversized Tee",
          "slug": "cipher-oversized-tee",
          "price": 899.00,
          "images": [ ... ]
        }
      }
    ]
  }
}
```

### POST /wishlist/items
Add product to wishlist.

**Headers:** `Authorization: Bearer {access_token}`

**Request:**
```json
{
  "product_id": "uuid"
}
```

**Response (201):** Updated wishlist

### DELETE /wishlist/items/{product_id}
Remove product from wishlist.

**Headers:** `Authorization: Bearer {access_token}`

**Response (200):** Updated wishlist

---

## Checkout

### POST /checkout/validate
Validate checkout data before submission.

**Headers:** `Authorization: Bearer {access_token}`

**Request:**
```json
{
  "contact": {
    "email": "user@example.com",
    "phone": "+91 98765 43210"
  },
  "shipping_address": {
    "full_name": "John Doe",
    "phone": "+91 98765 43210",
    "address_line1": "123 Street",
    "address_line2": "Apt 4B",
    "city": "Mumbai",
    "state": "Maharashtra",
    "postal_code": "400001",
    "country": "India"
  },
  "billing_address": { ... },
  "delivery_method": "standard",
  "payment_method": "razorpay"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "valid": true,
    "errors": {}
  }
}
```

### POST /checkout/quote
Get order quote with calculated totals.

**Headers:** `Authorization: Bearer {access_token}`

**Request:** Same as validate above

**Response (200):**
```json
{
  "success": true,
  "data": {
    "subtotal": 1798.00,
    "discount_amount": 0.00,
    "shipping_amount": 0.00,
    "tax_amount": 0.00,
    "total_amount": 1798.00,
    "breakdown": {
      "items": [ ... ],
      "discounts": [ ... ],
      "shipping": { ... },
      "tax": { ... }
    }
  }
}
```

**CRITICAL:** The backend MUST calculate all totals authoritatively. The frontend MUST NOT be trusted for pricing, discounts, shipping, or tax.

### POST /orders
Create order from cart.

**Headers:** `Authorization: Bearer {access_token}`

**Request:**
```json
{
  "contact": { ... },
  "shipping_address": { ... },
  "billing_address": { ... },
  "delivery_method": "standard",
  "payment_method": "razorpay",
  "coupon_code": "SAVE10"
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "order": {
      "id": "uuid",
      "order_number": "MC-2024-001",
      "status": "pending_payment",
      "currency": "INR",
      "subtotal": 1798.00,
      "discount_amount": 0.00,
      "shipping_amount": 0.00,
      "tax_amount": 0.00,
      "total_amount": 1798.00,
      "shipping_address": { ... },
      "billing_address": { ... },
      "items": [ ... ],
      "payment": {
        "id": "uuid",
        "provider": "razorpay",
        "amount": 1798.00,
        "status": "pending",
        "transaction_id": null
      },
      "created_at": "2024-01-01T00:00:00Z",
      "updated_at": "2024-01-01T00:00:00Z"
    }
  }
}
```

**CRITICAL:**
- Backend MUST validate all prices server-side
- Backend MUST recalculate all totals
- Backend MUST validate inventory availability
- Backend MUST reserve inventory (implement concurrency control)
- Frontend MUST NOT be trusted for any financial calculations

---

## Orders

### GET /orders
Get current user's orders.

**Headers:** `Authorization: Bearer {access_token}`

**Query Parameters:**
- `page` (optional, default: 1)
- `limit` (optional, default: 20)
- `status` (optional, enum: pending_payment|paid|confirmed|processing|shipped|delivered|cancelled|refunded)

**Response (200):**
```json
{
  "success": true,
  "data": {
    "orders": [ ... ],
    "pagination": { ... }
  }
}
```

### GET /orders/{order_id}
Get single order details.

**Headers:** `Authorization: Bearer {access_token}`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "order": {
      "id": "uuid",
      "order_number": "MC-2024-001",
      "status": "delivered",
      "currency": "INR",
      "subtotal": 1798.00,
      "discount_amount": 0.00,
      "shipping_amount": 0.00,
      "tax_amount": 0.00,
      "total_amount": 1798.00,
      "shipping_address": { ... },
      "billing_address": { ... },
      "items": [ ... ],
      "status_history": [
        {
          "id": "uuid",
          "from_status": "confirmed",
          "to_status": "delivered",
          "created_at": "2024-01-05T15:30:00Z"
        }
      ],
      "shipment": {
        "id": "uuid",
        "provider": "Delhivery",
        "tracking_number": "DLH123456789",
        "tracking_url": "https://...",
        "status": "delivered",
        "shipped_at": "2024-01-03T14:00:00Z",
        "estimated_delivery": "2024-01-07"
      },
      "payment": {
        "id": "uuid",
        "provider": "razorpay",
        "amount": 1798.00,
        "status": "completed",
        "transaction_id": "pay_123456",
        "created_at": "2024-01-01T10:00:00Z"
      },
      "created_at": "2024-01-01T10:00:00Z",
      "updated_at": "2024-01-05T15:30:00Z"
    }
  }
}
```

### POST /orders/{order_id}/cancel
Cancel order (if cancellable).

**Headers:** `Authorization: Bearer {access_token}`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "message": "Order cancelled successfully",
    "order": { ... }
  }
}
```

**Order Lifecycle:**
```
pending_payment → paid → confirmed → processing → shipped → delivered
                    ↓
                 cancelled
                    ↓
                 refunded
```

---

## Payments

### POST /payments/create
Create payment intent.

**Headers:** `Authorization: Bearer {access_token}`

**Request:**
```json
{
  "order_id": "uuid",
  "provider": "razorpay",
  "amount": 1798.00,
  "currency": "INR"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "payment_id": "uuid",
    "provider": "razorpay",
    "provider_data": {
      "key": "rzp_live_...",
      "amount": 179800,
      "currency": "INR",
      "order_id": "order_123456",
      "name": "Midknight Cipher",
      "description": "Order MC-2024-001",
      "prefill": {
        "email": "user@example.com",
        "contact": "+91 98765 43210"
      }
    }
  }
}
```

### POST /payments/verify
Verify payment completion.

**Headers:** `Authorization: Bearer {access_token}`

**Request:**
```json
{
  "payment_id": "uuid",
  "order_id": "uuid",
  "signature": "generated_signature",
  "provider": "razorpay"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "verified": true,
    "payment": {
      "id": "uuid",
      "status": "completed",
      "transaction_id": "pay_123456"
    }
  }
}
```

**CRITICAL:**
- Payment verification MUST happen server-side
- Frontend MUST NOT be trusted for payment success status
- Backend MUST verify payment with provider webhook or API
- Order status MUST only transition to "paid" after server-side verification

### POST /payments/webhook
Handle payment provider webhook.

**Request:** Provider-specific webhook payload

**Response (200):** Acknowledgment

**Security:**
- Verify webhook signature from provider
- Process idempotently (handle duplicate webhooks)
- Update order status atomically

---

## MVP vs Future Scope

### MVP - Required
All endpoints above are required for MVP:
- Authentication (8 endpoints)
- Users (1 endpoint)
- Addresses (4 endpoints)
- Products (2 endpoints)
- Categories (2 endpoints)
- Collections (2 endpoints)
- Cart (5 endpoints)
- Wishlist (3 endpoints)
- Checkout (3 endpoints)
- Orders (3 endpoints)
- Payments (3 endpoints)

**Total MVP Endpoints:** 36

### Post-MVP - Future
- Reviews (3 endpoints)
- Coupons (1 endpoint)
- Advanced recommendations
- AI features
- Advanced analytics

---

## Security Requirements

### Authentication
- JWT access tokens (15 min lifetime)
- Refresh tokens (7 day lifetime)
- Secure HTTP-only cookies for refresh tokens (optional)
- Token rotation on refresh

### Authorization
- Role-based access control (RBAC)
- Resource ownership checks (users can only access their own data)
- Admin endpoints separate (documented separately)

### Password Security
- Minimum 8 characters
- Require uppercase, lowercase, number
- Argon2 or bcrypt hashing
- No password complexity hints in errors

### Rate Limiting
- Auth endpoints: 5 requests per minute per IP
- API endpoints: 100 requests per minute per user
- Checkout: 10 requests per minute per user

### Validation
- All inputs validated with Pydantic v2
- SQL injection prevention (parameterized queries)
- XSS prevention (sanitize user content)
- CSRF protection for state-changing operations

### CORS
- Allow only frontend domain
- Allow only required methods
- Expose necessary headers

### Request IDs
- Generate unique request ID for each request
- Include in response headers
- Log for debugging and audit

### Audit Logging
- Log all authentication events
- Log all order operations
- Log all payment operations
- Log failed authorization attempts

### Payment Security
- Never expose payment secrets in frontend
- Verify payments server-side only
- Use provider webhooks for payment confirmation
- Implement idempotency for payment operations

---

## Error Handling

### Validation Errors (400)
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Request validation failed",
    "details": {
      "email": ["Invalid email format"],
      "password": ["Password must be at least 8 characters"]
    }
  },
  "request_id": "uuid"
}
```

### Not Found (404)
```json
{
  "success": false,
  "error": {
    "code": "NOT_FOUND",
    "message": "Resource not found",
    "details": {}
  },
  "request_id": "uuid"
}
```

### Conflict (409)
```json
{
  "success": false,
  "error": {
    "code": "CONFLICT",
    "message": "Resource already exists",
    "details": {
      "field": "email",
      "value": "user@example.com"
    }
  },
  "request_id": "uuid"
}
```

### Out of Stock (400)
```json
{
  "success": false,
  "error": {
    "code": "PRODUCT_OUT_OF_STOCK",
    "message": "Selected variant is no longer available",
    "details": {
      "variant_id": "uuid",
      "available_quantity": 0
    }
  },
  "request_id": "uuid"
}
```

### Internal Error (500)
```json
{
  "success": false,
  "error": {
    "code": "INTERNAL_ERROR",
    "message": "An unexpected error occurred",
    "details": {}
  },
  "request_id": "uuid"
}
```

---

## Final Notes

1. **Authoritative Calculations:** Backend is the single source of truth for all pricing, inventory, discounts, shipping, tax, and order totals. Frontend is for display only.

2. **Variant-Based Commerce:** The purchasable unit is a variant/SKU, not a product. All cart and order operations must reference variant_id.

3. **Inventory Concurrency:** Implement optimistic locking or reservation mechanism to handle concurrent purchases.

4. **Payment Verification:** Never trust frontend payment success. Always verify server-side with provider API or webhook.

5. **Guest Support:** carts.user_id and orders.user_id nullable allows guest cart and guest checkout (if business requirement).

6. **Modular Monolith:** Start with a clean modular monolith. Do not introduce microservices, Kafka, Kubernetes, or CQRS unless genuinely required.

7. **Idempotency:** All state-changing operations should support idempotency via Idempotency-Key header.

8. **Pagination:** Use consistent page-based pagination. Cursor-based pagination can be added post-MVP if needed for infinite scroll.

This contract is the authoritative source for backend implementation.

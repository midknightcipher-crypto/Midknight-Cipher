# Backend API Requirements from Frontend

This document defines the exact API contracts required by the Midknight Cipher frontend implementation.

## Authentication

### POST /api/v1/auth/register
**Purpose:** User registration

**Request Body:**
```json
{
  "email": "string",
  "password": "string",
  "firstName": "string",
  "lastName": "string"
}
```

**Response (201):**
```json
{
  "user": {
    "id": "string",
    "email": "string",
    "firstName": "string",
    "lastName": "string",
    "isVerified": false
  },
  "accessToken": "string",
  "refreshToken": "string"
}
```

### POST /api/v1/auth/login
**Purpose:** User login

**Request Body:**
```json
{
  "email": "string",
  "password": "string"
}
```

**Response (200):**
```json
{
  "user": {
    "id": "string",
    "email": "string",
    "firstName": "string",
    "lastName": "string",
    "isVerified": boolean
  },
  "accessToken": "string",
  "refreshToken": "string"
}
```

### POST /api/v1/auth/logout
**Purpose:** User logout (invalidate refresh token)

**Headers:** `Authorization: Bearer {accessToken}`

**Response (204):** No content

### POST /api/v1/auth/refresh
**Purpose:** Refresh access token

**Request Body:**
```json
{
  "refreshToken": "string"
}
```

**Response (200):**
```json
{
  "accessToken": "string",
  "refreshToken": "string"
}
```

### POST /api/v1/auth/forgot-password
**Purpose:** Initiate password reset

**Request Body:**
```json
{
  "email": "string"
}
```

**Response (200):**
```json
{
  "message": "If an account exists, a reset link has been sent"
}
```

### POST /api/v1/auth/reset-password
**Purpose:** Complete password reset with token

**Request Body:**
```json
{
  "token": "string",
  "newPassword": "string"
}
```

**Response (200):**
```json
{
  "message": "Password reset successful"
}
```

### POST /api/v1/auth/verify-email
**Purpose:** Verify email address with token

**Request Body:**
```json
{
  "token": "string"
}
```

**Response (200):**
```json
{
  "message": "Email verified successfully"
}
```

### GET /api/v1/auth/me
**Purpose:** Get current authenticated user

**Headers:** `Authorization: Bearer {accessToken}`

**Response (200):**
```json
{
  "id": "string",
  "email": "string",
  "firstName": "string",
  "lastName": "string",
  "isVerified": boolean,
  "createdAt": "ISO8601"
}
```

---

## Products

### GET /api/v1/products
**Purpose:** List products with filtering, pagination, and sorting

**Query Parameters:**
- `page` (optional, default: 1)
- `limit` (optional, default: 20)
- `category` (optional, slug)
- `collection` (optional, slug)
- `color` (optional, string)
- `size` (optional, enum: XS|S|M|L|XL|XXL)
- `fit` (optional, enum: oversized|relaxed|regular|slim)
- `priceMin` (optional, number)
- `priceMax` (optional, number)
- `availability` (optional, enum: in_stock|low_stock|out_of_stock)
- `isNew` (optional, boolean)
- `isFeatured` (optional, boolean)
- `isBestseller` (optional, boolean)
- `isLimited` (optional, boolean)
- `search` (optional, string)
- `sort` (optional, enum: featured|newest|best_selling|price_low|price_high)

**Response (200):**
```json
{
  "products": [
    {
      "id": "string",
      "name": "string",
      "slug": "string",
      "description": "string",
      "categoryId": "string",
      "baseGarmentId": "string",
      "designId": "string|null",
      "isActive": boolean,
      "isFeatured": boolean,
      "isNew": boolean,
      "isBestseller": boolean,
      "isLimited": boolean,
      "seoTitle": "string",
      "seoDescription": "string",
      "createdAt": "ISO8601",
      "updatedAt": "ISO8601",
      "images": [
        {
          "id": "string",
          "productId": "string",
          "imageUrl": "string",
          "altText": "string",
          "sortOrder": number,
          "isPrimary": boolean
        }
      ],
      "variants": [
        {
          "id": "string",
          "productId": "string",
          "sku": "string",
          "color": "string",
          "colorCode": "string",
          "size": "XS|S|M|L|XL|XXL",
          "price": number,
          "compareAtPrice": number|null,
          "weight": number,
          "isActive": boolean,
          "stockStatus": "in_stock|low_stock|out_of_stock",
          "availableQuantity": number
        }
      ],
      "baseGarment": {
        "id": "string",
        "name": "string",
        "description": "string|null",
        "materialId": "string|null",
        "gsm": number,
        "fitType": "oversized|relaxed|regular|slim",
        "garmentType": "string",
        "supplier": "string|null",
        "careInstructions": "string|null"
      }
    }
  ],
  "pagination": {
    "page": number,
    "limit": number,
    "total": number,
    "totalPages": number
  }
}
```

### GET /api/v1/products/{slug}
**Purpose:** Get single product by slug

**Response (200):** Same product object as above

**Response (404):**
```json
{
  "error": "Product not found"
}
```

---

## Categories

### GET /api/v1/categories
**Purpose:** List all active categories

**Response (200):**
```json
{
  "categories": [
    {
      "id": "string",
      "name": "string",
      "slug": "string",
      "description": "string",
      "sortOrder": number,
      "isActive": boolean
    }
  ]
}
```

### GET /api/v1/categories/{slug}
**Purpose:** Get single category by slug

**Response (200):** Same category object as above

---

## Collections

### GET /api/v1/collections
**Purpose:** List all active collections

**Response (200):**
```json
{
  "collections": [
    {
      "id": "string",
      "name": "string",
      "slug": "string",
      "description": "string",
      "isActive": boolean,
      "sortOrder": number
    }
  ]
}
```

### GET /api/v1/collections/{slug}
**Purpose:** Get single collection by slug with products

**Response (200):**
```json
{
  "collection": {
    "id": "string",
    "name": "string",
    "slug": "string",
    "description": "string",
    "isActive": boolean,
    "sortOrder": number
  },
  "products": [Product[]] // Same product structure as above
}
```

---

## Cart

### GET /api/v1/cart
**Purpose:** Get current user's cart

**Headers:** `Authorization: Bearer {accessToken}`

**Response (200):**
```json
{
  "id": "string",
  "items": [
    {
      "id": "string",
      "cartId": "string",
      "variantId": "string",
      "quantity": number,
      "priceAtAdd": number,
      "product": {
        "id": "string",
        "name": "string",
        "slug": "string",
        "images": [ProductImage[]]
      },
      "variant": {
        "id": "string",
        "sku": "string",
        "color": "string",
        "colorCode": "string",
        "size": "string",
        "price": number,
        "stockStatus": "in_stock|low_stock|out_of_stock"
      }
    }
  ],
  "subtotal": number,
  "discountAmount": number,
  "shippingAmount": number,
  "taxAmount": number,
  "totalAmount": number,
  "createdAt": "ISO8601",
  "updatedAt": "ISO8601"
}
```

### POST /api/v1/cart/items
**Purpose:** Add item to cart

**Headers:** `Authorization: Bearer {accessToken}`

**Request Body:**
```json
{
  "variantId": "string",
  "quantity": number
}
```

**Response (201):** Updated cart object

### PATCH /api/v1/cart/items/{item_id}
**Purpose:** Update item quantity

**Headers:** `Authorization: Bearer {accessToken}`

**Request Body:**
```json
{
  "quantity": number
}
```

**Response (200):** Updated cart object

### DELETE /api/v1/cart/items/{item_id}
**Purpose:** Remove item from cart

**Headers:** `Authorization: Bearer {accessToken}`

**Response (200):** Updated cart object

### DELETE /api/v1/cart
**Purpose:** Clear entire cart

**Headers:** `Authorization: Bearer {accessToken}`

**Response (204):** No content

---

## Wishlist

### GET /api/v1/wishlist
**Purpose:** Get current user's wishlist

**Headers:** `Authorization: Bearer {accessToken}`

**Response (200):**
```json
{
  "items": [
    {
      "id": "string",
      "userId": "string",
      "productId": "string",
      "createdAt": "ISO8601",
      "product": {
        "id": "string",
        "name": "string",
        "slug": "string",
        "price": number,
        "images": [ProductImage[]]
      }
    }
  ]
}
```

### POST /api/v1/wishlist/items
**Purpose:** Add product to wishlist

**Headers:** `Authorization: Bearer {accessToken}`

**Request Body:**
```json
{
  "productId": "string"
}
```

**Response (201):** Updated wishlist

### DELETE /api/v1/wishlist/items/{product_id}
**Purpose:** Remove product from wishlist

**Headers:** `Authorization: Bearer {accessToken}`

**Response (200):** Updated wishlist

---

## Checkout

### POST /api/v1/checkout/validate
**Purpose:** Validate checkout data before submission

**Headers:** `Authorization: Bearer {accessToken}`

**Request Body:**
```json
{
  "contact": {
    "email": "string",
    "phone": "string"
  },
  "shippingAddress": {
    "fullName": "string",
    "phone": "string",
    "addressLine1": "string",
    "addressLine2": "string|null",
    "city": "string",
    "state": "string",
    "postalCode": "string",
    "country": "string"
  },
  "billingAddress": {
    "fullName": "string",
    "phone": "string",
    "addressLine1": "string",
    "addressLine2": "string|null",
    "city": "string",
    "state": "string",
    "postalCode": "string",
    "country": "string"
  },
  "deliveryMethod": "string",
  "paymentMethod": "string"
}
```

**Response (200):**
```json
{
  "valid": true,
  "errors": {}
}
```

### POST /api/v1/checkout/quote
**Purpose:** Get order quote with calculated totals

**Headers:** `Authorization: Bearer {accessToken}`

**Request Body:** Same as validate above

**Response (200):**
```json
{
  "subtotal": number,
  "discountAmount": number,
  "shippingAmount": number,
  "taxAmount": number,
  "totalAmount": number,
  "breakdown": {
    "items": [
      {
        "productId": "string",
        "variantId": "string",
        "quantity": number,
        "unitPrice": number,
        "lineTotal": number
      }
    ],
    "discounts": [
      {
        "code": "string",
        "amount": number,
        "description": "string"
      }
    ],
    "shipping": {
      "method": "string",
      "amount": number
    },
    "tax": {
      "rate": number,
      "amount": number
    }
  }
}
```

### POST /api/v1/orders
**Purpose:** Create order from cart

**Headers:** `Authorization: Bearer {accessToken}`

**Request Body:**
```json
{
  "contact": {
    "email": "string",
    "phone": "string"
  },
  "shippingAddress": {
    "fullName": "string",
    "phone": "string",
    "addressLine1": "string",
    "addressLine2": "string|null",
    "city": "string",
    "state": "string",
    "postalCode": "string",
    "country": "string"
  },
  "billingAddress": {
    "fullName": "string",
    "phone": "string",
    "addressLine1": "string",
    "addressLine2": "string|null",
    "city": "string",
    "state": "string",
    "postalCode": "string",
    "country": "string"
  },
  "deliveryMethod": "string",
  "paymentMethod": "string",
  "couponCode": "string|null"
}
```

**Response (201):**
```json
{
  "order": {
    "id": "string",
    "orderNumber": "string",
    "userId": "string",
    "status": "pending|confirmed|processing|shipped|delivered|cancelled|refunded",
    "currency": "INR",
    "subtotal": number,
    "discountAmount": number,
    "shippingAmount": number,
    "taxAmount": number,
    "totalAmount": number,
    "shippingAddress": Address,
    "billingAddress": Address,
    "items": [OrderItem[]],
    "payment": {
      "id": "string",
      "provider": "string",
      "amount": number,
      "status": "pending|completed|failed|refunded",
      "transactionId": "string|null"
    },
    "createdAt": "ISO8601",
    "updatedAt": "ISO8601"
  }
}
```

**Note:** Backend must calculate all totals authoritatively. Frontend values are for display only.

---

## Orders

### GET /api/v1/orders
**Purpose:** Get current user's orders

**Headers:** `Authorization: Bearer {accessToken}`

**Query Parameters:**
- `page` (optional, default: 1)
- `limit` (optional, default: 20)
- `status` (optional, enum: pending|confirmed|processing|shipped|delivered|cancelled|refunded)

**Response (200):**
```json
{
  "orders": [
    {
      "id": "string",
      "orderNumber": "string",
      "status": "string",
      "currency": "string",
      "totalAmount": number,
      "createdAt": "ISO8601",
      "items": [
        {
          "id": "string",
          "productName": "string",
          "variantDescription": "string",
          "quantity": number,
          "unitPrice": number,
          "totalPrice": number
        }
      ]
    }
  ],
  "pagination": {
    "page": number,
    "limit": number,
    "total": number,
    "totalPages": number
  }
}
```

### GET /api/v1/orders/{order_id}
**Purpose:** Get single order details

**Headers:** `Authorization: Bearer {accessToken}`

**Response (200):**
```json
{
  "id": "string",
  "orderNumber": "string",
  "userId": "string",
  "status": "string",
  "currency": "string",
  "subtotal": number,
  "discountAmount": number,
  "shippingAmount": number,
  "taxAmount": number,
  "totalAmount": number,
  "shippingAddress": Address,
  "billingAddress": Address,
  "items": [OrderItem[]],
  "statusHistory": [
    {
      "id": "string",
      "orderId": "string",
      "fromStatus": "string|null",
      "toStatus": "string",
      "createdAt": "ISO8601"
    }
  ],
  "shipment": {
    "id": "string",
    "orderId": "string",
    "provider": "string",
    "trackingNumber": "string",
    "trackingUrl": "string",
    "status": "pending|picked_up|in_transit|out_for_delivery|delivered",
    "shippedAt": "ISO8601",
    "estimatedDelivery": "string",
    "events": [
      {
        "id": "string",
        "shipmentId": "string",
        "status": "string",
        "location": "string",
        "description": "string",
        "occurredAt": "ISO8601"
      }
    ]
  },
  "payment": {
    "id": "string",
    "provider": "string",
    "amount": number,
    "status": "string",
    "transactionId": "string|null",
    "createdAt": "ISO8601"
  },
  "createdAt": "ISO8601",
  "updatedAt": "ISO8601"
}
```

### POST /api/v1/orders/{order_id}/cancel
**Purpose:** Cancel order (if cancellable)

**Headers:** `Authorization: Bearer {accessToken}`

**Response (200):**
```json
{
  "message": "Order cancelled successfully",
  "order": Order
}
```

---

## Payments

### POST /api/v1/payments/create
**Purpose:** Create payment intent

**Headers:** `Authorization: Bearer {accessToken}`

**Request Body:**
```json
{
  "orderId": "string",
  "provider": "razorpay", // Currently using Razorpay
  "amount": number,
  "currency": "INR"
}
```

**Response (200):**
```json
{
  "paymentId": "string",
  "provider": "string",
  "providerData": {
    "key": "string",
    "amount": number,
    "currency": "string",
    "orderId": "string",
    "name": "string",
    "description": "string",
    "prefill": {
      "email": "string",
      "contact": "string"
    }
  }
}
```

### POST /api/v1/payments/verify
**Purpose:** Verify payment completion

**Headers:** `Authorization: Bearer {accessToken}`

**Request Body:**
```json
{
  "paymentId": "string",
  "orderId": "string",
  "signature": "string",
  "provider": "razorpay"
}
```

**Response (200):**
```json
{
  "verified": true,
  "payment": {
    "id": "string",
    "status": "completed",
    "transactionId": "string"
  }
}
```

### POST /api/v1/payments/webhook
**Purpose:** Handle payment provider webhook

**Request Body:** Provider-specific webhook payload

**Response (200):** Acknowledgment

---

## Reviews

### GET /api/v1/products/{product_id}/reviews
**Purpose:** Get reviews for a product

**Query Parameters:**
- `page` (optional, default: 1)
- `limit` (optional, default: 20)
- `rating` (optional, 1-5)
- `verified` (optional, boolean)

**Response (200):**
```json
{
  "reviews": [
    {
      "id": "string",
      "productId": "string",
      "userId": "string",
      "userName": "string",
      "rating": number,
      "title": "string",
      "content": "string",
      "isVerifiedPurchase": boolean,
      "helpfulCount": number,
      "images": [
        {
          "id": "string",
          "reviewId": "string",
          "imageUrl": "string"
        }
      ],
      "createdAt": "ISO8601",
      "updatedAt": "ISO8601"
    }
  ],
  "summary": {
    "averageRating": number,
    "totalReviews": number,
    "ratingDistribution": {
      "5": number,
      "4": number,
      "3": number,
      "2": number,
      "1": number
    }
  },
  "pagination": {
    "page": number,
    "limit": number,
    "total": number,
    "totalPages": number
  }
}
```

### POST /api/v1/products/{product_id}/reviews
**Purpose:** Submit product review

**Headers:** `Authorization: Bearer {accessToken}`

**Request Body:**
```json
{
  "rating": number,
  "title": "string",
  "content": "string",
  "images": ["string"] // Optional image URLs
}
```

**Response (201):**
```json
{
  "review": Review
}
```

### POST /api/v1/reviews/{review_id}/helpful
**Purpose:** Mark review as helpful

**Headers:** `Authorization: Bearer {accessToken}`

**Response (200):**
```json
{
  "helpfulCount": number
}
```

---

## Addresses

### GET /api/v1/addresses
**Purpose:** Get user's addresses

**Headers:** `Authorization: Bearer {accessToken}`

**Response (200):**
```json
{
  "addresses": [
    {
      "id": "string",
      "userId": "string",
      "fullName": "string",
      "phone": "string",
      "addressLine1": "string",
      "addressLine2": "string|null",
      "city": "string",
      "state": "string",
      "postalCode": "string",
      "country": "string",
      "isDefault": boolean,
      "createdAt": "ISO8601",
      "updatedAt": "ISO8601"
    }
  ]
}
```

### POST /api/v1/addresses
**Purpose:** Create new address

**Headers:** `Authorization: Bearer {accessToken}`

**Request Body:**
```json
{
  "fullName": "string",
  "phone": "string",
  "addressLine1": "string",
  "addressLine2": "string|null",
  "city": "string",
  "state": "string",
  "postalCode": "string",
  "country": "string",
  "isDefault": boolean
}
```

**Response (201):** Address object

### PATCH /api/v1/addresses/{id}
**Purpose:** Update address

**Headers:** `Authorization: Bearer {accessToken}`

**Request Body:** Same as create (all fields optional)

**Response (200):** Updated address object

### DELETE /api/v1/addresses/{id}
**Purpose:** Delete address

**Headers:** `Authorization: Bearer {accessToken}`

**Response (204):** No content

---

## Coupons

### POST /api/v1/coupons/validate
**Purpose:** Validate coupon code

**Headers:** `Authorization: Bearer {accessToken}`

**Request Body:**
```json
{
  "code": "string",
  "cartValue": number
}
```

**Response (200):**
```json
{
  "valid": true,
  "coupon": {
    "code": "string",
    "description": "string",
    "discountType": "percentage|fixed",
    "discountValue": number,
    "minCartValue": number,
    "maxDiscountAmount": number|null
  },
  "discountAmount": number
}
```

**Response (400):**
```json
{
  "valid": false,
  "error": "Coupon code is invalid or expired"
}
```

---

## User Profile

### GET /api/v1/users/me
**Purpose:** Get current user profile

**Headers:** `Authorization: Bearer {accessToken}`

**Response (200):**
```json
{
  "id": "string",
  "email": "string",
  "firstName": "string",
  "lastName": "string",
  "phone": "string|null",
  "isVerified": boolean,
  "createdAt": "ISO8601",
  "updatedAt": "ISO8601"
}
```

### PATCH /api/v1/users/me
**Purpose:** Update user profile

**Headers:** `Authorization: Bearer {accessToken}`

**Request Body:**
```json
{
  "firstName": "string",
  "lastName": "string",
  "phone": "string"
}
```

**Response (200):** Updated user object

---

## Notes

1. **Authentication:** All protected endpoints require `Authorization: Bearer {accessToken}` header
2. **Error Responses:** All endpoints should return consistent error format:
   ```json
   {
     "error": "Error message",
     "code": "ERROR_CODE",
     "details": {}
   }
   ```
3. **Pagination:** All list endpoints support pagination with `page` and `limit` parameters
4. **Price Calculation:** Backend must calculate all totals authoritatively. Frontend never trusts client-side calculations for pricing, discounts, shipping, or tax.
5. **Inventory:** Backend must validate stock status before allowing cart additions and order creation
6. **Rate Limiting:** Implement rate limiting on authentication and checkout endpoints

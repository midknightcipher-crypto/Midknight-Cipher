# Database Contract Review

This document reviews the database requirements from a frontend perspective, identifying MVP requirements and future scope.

## Tables Review

| Table | Domain | MVP | Required | Relationships | Important Constraints | Issues |
|-------|--------|-----|----------|---------------|----------------------|--------|
| users | Identity | YES | YES | user_profiles, addresses, carts, orders, wishlists, refresh_tokens | email UNIQUE, password_hash required | None |
| user_profiles | Identity | NO | NO | users | user_id FK | Can defer to post-MVP |
| addresses | Identity | YES | YES | users, orders | user_id FK, is_default per user | None |
| refresh_tokens | Identity | YES | YES | users | user_id FK, expires_at, is_revoked | None |
| audit_logs | System | NO | NO | users | user_id FK (nullable) | Can defer to post-MVP |
| categories | Catalog | YES | YES | products | slug UNIQUE, is_active | None |
| collections | Catalog | YES | YES | collection_products, products | slug UNIQUE, is_active | None |
| collection_products | Catalog | YES | YES | collections, products | (collection_id, product_id) UNIQUE | None |
| base_garments | Catalog | YES | YES | products | material_id FK (nullable) | None |
| materials | Catalog | NO | NO | base_garments | None | Can defer to post-MVP |
| designs | Catalog | YES | YES | products | None | None |
| products | Catalog | YES | YES | product_variants, product_images, categories, base_garments, designs, collection_products | slug UNIQUE, category_id FK, base_garment_id FK (nullable), design_id FK (nullable) | None |
| product_images | Catalog | YES | YES | products | product_id FK, is_primary boolean (should enforce single true per product) | Add constraint for single primary image |
| product_variants | Catalog | YES | YES | products, inventory | product_id FK, sku UNIQUE, is_active | None |
| inventory | Inventory | YES | YES | product_variants, inventory_movements | variant_id UNIQUE, stock_status | None |
| inventory_movements | Inventory | NO | NO | inventory, product_variants | variant_id FK, reference_id FK (nullable) | Can defer to post-MVP |
| carts | Commerce | YES | YES | cart_items, users | user_id FK (nullable for guest cart), session_id, is_active | None |
| cart_items | Commerce | YES | YES | carts, product_variants | cart_id FK, variant_id FK, (cart_id, variant_id) UNIQUE | None |
| wishlists | Commerce | YES | YES | wishlist_items, users | user_id FK | None |
| wishlist_items | Commerce | YES | YES | wishlists, products | wishlist_id FK, product_id FK, (wishlist_id, product_id) UNIQUE | None |
| orders | Orders | YES | YES | order_items, order_status_history, users, addresses, shipments, payments | order_number UNIQUE, user_id FK (nullable for guest), shipping_address_id FK, billing_address_id FK | None |
| order_items | Orders | YES | YES | orders, product_variants | order_id FK, variant_id FK | None |
| order_status_history | Orders | YES | YES | orders | order_id FK | None |
| shipments | Orders | YES | YES | orders, shipment_events | order_id FK, tracking_number UNIQUE | None |
| shipment_events | Orders | NO | NO | shipments | shipment_id FK | Can defer to post-MVP |
| payments | Orders | YES | YES | orders, payment_transactions | order_id FK, transaction_id UNIQUE | None |
| payment_transactions | Orders | YES | YES | payments | payment_id FK | None |
| reviews | Reviews | NO | NO | products, users, review_images | product_id FK, user_id FK | Can defer to post-MVP |
| review_images | Reviews | NO | NO | reviews | review_id FK | Can defer to post-MVP |
| coupons | Marketing | NO | NO | coupon_usages | code UNIQUE, valid_from, valid_until | Can defer to post-MVP |
| coupon_usages | Marketing | NO | NO | coupons, users, orders | coupon_id FK, user_id FK, order_id FK | Can defer to post-MVP |

## Summary

### MVP Tables (16)
**Identity (3):**
- users
- addresses
- refresh_tokens

**Catalog (8):**
- categories
- collections
- collection_products
- base_garments
- designs
- products
- product_images
- product_variants

**Inventory (1):**
- inventory

**Commerce (4):**
- carts
- cart_items
- wishlists
- wishlist_items

**Orders (6):**
- orders
- order_items
- order_status_history
- shipments
- payments
- payment_transactions

**Total MVP Tables:** 22

### Post-MVP Tables (13)
- user_profiles
- materials
- inventory_movements
- audit_logs
- shipment_events
- reviews
- review_images
- coupons
- coupon_usages

**Total Post-MVP Tables:** 9

## Important Constraints

### Must Implement
1. **users.email** - UNIQUE constraint
2. **categories.slug** - UNIQUE constraint
3. **collections.slug** - UNIQUE constraint
4. **products.slug** - UNIQUE constraint
5. **product_variants.sku** - UNIQUE constraint
6. **orders.order_number** - UNIQUE constraint
7. **payments.transaction_id** - UNIQUE constraint
8. **shipments.tracking_number** - UNIQUE constraint
9. **collection_products** - (collection_id, product_id) UNIQUE
10. **cart_items** - (cart_id, variant_id) UNIQUE
11. **wishlist_items** - (wishlist_id, product_id) UNIQUE

### Should Implement
12. **product_images** - Constraint to ensure only one image has is_primary = true per product

### Index Recommendations
- users.email (already unique)
- products.slug (already unique)
- products.category_id
- products.is_active
- product_variants.sku (already unique)
- product_variants.product_id
- product_variants.is_active
- inventory.variant_id (already unique)
- inventory.stock_status
- orders.user_id
- orders.order_number (already unique)
- orders.status
- orders.created_at
- carts.user_id
- carts.session_id
- carts.is_active
- refresh_tokens.token (already unique)
- refresh_tokens.expires_at

## Domain Separation

### Identity Domain
**Owner:** Authentication & User Management
**Tables:** users, addresses, refresh_tokens
**Access:** Auth service only

### Catalog Domain
**Owner:** Product Management
**Tables:** categories, collections, base_garments, designs, products, product_images, product_variants, collection_products
**Access:** Product service (read-only for frontend)

### Inventory Domain
**Owner:** Inventory Management
**Tables:** inventory
**Access:** Inventory service (read-only for frontend during browsing, write for orders)

### Commerce Domain
**Owner:** Shopping Experience
**Tables:** carts, cart_items, wishlists, wishlist_items
**Access:** Cart service

### Orders Domain
**Owner:** Order Management
**Tables:** orders, order_items, order_status_history, shipments, payments, payment_transactions
**Access:** Order service

## MVP vs Future

### MVP - Required for Basic E-commerce
REGISTER → LOGIN → BROWSE → VIEW PRODUCT → SELECT VARIANT → ADD TO CART → CHECKOUT → PAY → CREATE ORDER → TRACK ORDER

**Core Requirements:**
- User authentication
- Product catalog with variants
- Inventory tracking
- Cart management
- Order creation
- Payment processing
- Basic order tracking

### Post-MVP - Future Enhancements
- User profiles
- Advanced inventory movements
- Audit logging
- Shipment event tracking
- Reviews system
- Coupon/promotion system

## Notes

1. **UUID Primary Keys:** All tables use UUID for primary keys - good for distributed systems and security
2. **Timestamps:** All tables should have created_at and updated_at
3. **Soft Deletes:** Not included in MVP but recommended for orders and products
4. **Foreign Keys:** All foreign key relationships should be indexed
5. **Concurrency:** Inventory needs optimistic locking or reservation mechanism for concurrent purchases
6. **Guest Cart:** carts.user_id nullable allows guest cart functionality
7. **Guest Orders:** orders.user_id nullable allows guest checkout (if business requirement)

## Final Recommendation

**MVP Database Schema:** 22 tables
**Post-MVP Additions:** 9 tables
**Total Final Schema:** 31 tables (vs 35 originally documented - 4 removed/deferred)

The MVP schema supports the complete customer journey without over-engineering. Post-MVP features can be added incrementally.

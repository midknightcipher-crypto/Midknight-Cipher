# Frontend-Backend Gaps Analysis

This document identifies gaps between the current frontend implementation and the required backend functionality.

## P0 — Blocking Issues

### 1. Missing Auth Routes
**Issue:** Frontend has references to auth routes that don't exist
- `/auth/reset-password` - Route does not exist
- `/auth/verify-email` - Route does not exist

**Location:** Brand migration requirements, frontend navigation

**Impact:** Users cannot complete password reset or email verification flows

**Recommended Fix:** Create the missing auth pages
- Create `frontend/app/auth/reset-password/page.tsx`
- Create `frontend/app/auth/verify-email/page.tsx`

**Status:** ✅ RESOLVED - Both routes implemented with proper validation and mock service integration

---

### 2. Missing Account Settings Route
**Issue:** Frontend requirements mention `/account/settings` but route doesn't exist

**Location:** Audit requirements

**Impact:** Users cannot access account settings/preferences

**Recommended Fix:** Create `frontend/app/account/settings/page.tsx`

**Status:** ✅ RESOLVED - Account settings page implemented with profile, notifications, and security sections

---

### 3. Product Info Does Not Validate Size Selection Before Add to Cart
**Issue:** In `product-info.tsx`, the `handleAddToCart` function allows adding without explicit size validation

**Location:** `frontend/components/product/product/product-info.tsx` (lines 38-42)

**Impact:** Users might add invalid or incomplete variant selections to cart

**Recommended Fix:** Add validation to ensure size is selected before allowing add to cart:
```typescript
const handleAddToCart = () => {
  if (!selectedSize) {
    // Show error: Please select a size
    return
  }
  if (!selectedVariant || selectedVariant.stockStatus === 'out_of_stock') return
  addItem(selectedVariant, product, quantity)
  openCart()
}
```

**Status:** ✅ RESOLVED - Added explicit size validation with error message and disabled add-to-cart when no size selected

---

### 4. Cart Uses Client-Side Price Calculations
**Issue:** Cart store calculates totals on the client side (`cart-store.ts` lines 73-84, 100-113, 151-164)

**Location:** `frontend/stores/cart-store.ts`

**Impact:** Security risk - frontend cannot be trusted for authoritative pricing. Backend must validate and recalculate all totals.

**Recommended Fix:** This is expected for frontend-only implementation. Backend API must:
- Validate all prices server-side
- Recalculate totals on every cart operation
- Never trust client-side price calculations
- Return authoritative totals from API

**Status:** EXPECTED - Will be resolved by backend implementation

---

### 5. Mock Data Contains Old Brand References
**Issue:** `mock-orders.ts` contains product names and order numbers with old brand references
- Order numbers: `DK-2024-001`, `DK-2024-002` (DK = DripsKlub)
- Product names: "Oversized Chaos Tee", "Winter Core Hoodie" (old names)

**Location:** `frontend/data/mock-orders.ts`

**Impact:** Inconsistent brand presentation in order history UI

**Recommended Fix:** Update mock order data to use Midknight Cipher branding:
- Change order numbers to `MC-2024-001`, `MC-2024-002`
- Update product names to match current mock products

**Status:** ✅ RESOLVED - Updated order numbers to MC-2024-001 and MC-2024-002, updated product names to match current Midknight Cipher products

---

## P1 — Important Issues

### 6. Wishlist Functionality is Incomplete
**Issue:** Wishlist toggle exists but has no real persistence or API integration

**Location:**
- `frontend/components/product/product-info.tsx` (line 51-54)
- `frontend/components/product/product-card.tsx` (line 35-39)
- `frontend/app/account/wishlist/page.tsx` (uses mock data)

**Impact:** Wishlist state is lost on page refresh, not persisted

**Recommended Fix:** Implement wishlist state management similar to cart store with persistence and API integration

**Status:** MOCK IMPLEMENTATION ONLY

---

### 7. Search Results Empty State Could Be Improved
**Issue:** Search empty state exists but could be more polished

**Location:** `frontend/app/search/page.tsx`

**Impact:** Poor UX when no results found

**Recommended Fix:** Enhance empty state with:
- "Did you mean?" suggestions
- Popular products fallback
- Clear search button more prominent

**Status:** MINOR - Functional but could be improved

---

### 8. Filter State Does Not Persist Across Page Navigation
**Issue:** Shop page filters reset when navigating away and back

**Location:** `frontend/app/shop/page.tsx`

**Impact:** Poor UX - users lose filter selections

**Recommended Fix:** Consider persisting filter state in URL or localStorage

**Status:** MINOR - Expected behavior for current implementation

---

### 9. Product Gallery Uses Native `<img>` Tags
**Issue:** Product gallery uses native `<img>` instead of Next.js `<Image>` component

**Location:** `frontend/components/product/product-gallery.tsx`

**Impact:** Not optimized for performance, no automatic optimization

**Recommended Fix:** Migrate to Next.js Image component once real product images are available (currently using placeholder URLs)

**Status:** ACCEPTABLE - Placeholder images make Next.js Image impractical currently

---

### 10. Checkout Does Not Validate Real Addresses
**Issue:** Checkout form validation is only client-side with regex patterns

**Location:** `frontend/app/checkout/page.tsx`

**Impact:** Fake addresses could be submitted (backend must validate)

**Recommended Fix:** Backend must validate addresses, implement address verification API

**Status:** EXPECTED - Backend will provide authoritative validation

---

### 11. Order Success Page Uses Mock Order Number
**Issue:** Order success page shows hardcoded order number `DK-2024-003`

**Location:** `frontend/app/order/success/page.tsx` (line 20)

**Impact:** Misleading - shows fake order number

**Recommended Fix:** Update to use dynamic order number from backend response

**Status:** MOCK IMPLEMENTATION

---

### 12. Mobile Product Page May Need Sticky Add-to-Bag
**Issue:** On mobile, Add to Bag button might scroll out of view

**Location:** `frontend/app/product/[slug]/page.tsx`

**Impact:** Poor mobile UX - CTA not always accessible

**Recommended Fix:** Consider implementing sticky mobile footer with Add to Bag button

**Status:** MINOR - Needs mobile testing to confirm

---

### 13. Collection Filtering is Limited
**Issue:** Collection pages only show all products in collection, no filtering options

**Location:** `frontend/app/collections/[slug]/page.tsx`

**Impact:** Users cannot filter within collections

**Recommended Fix:** Add filter sidebar to collection pages similar to shop page

**Status:** FEATURE ENHANCEMENT

---

### 14. No Size Guide Modal
**Issue:** Size selector has "Size Guide" link but no modal/content

**Location:** `frontend/components/product/size-selector.tsx`

**Impact:** Users cannot access size information

**Recommended Fix:** Implement size guide modal with measurements and fitting information

**Status:** NOT IMPLEMENTED

---

### 15. Newsletter Subscription Not Implemented
**Issue:** Footer has newsletter form but no functionality

**Location:** `frontend/components/layout/footer.tsx`

**Impact:** Newsletter subscription cannot be completed

**Recommended Fix:** Implement newsletter subscription API and form handling

**Status:** NOT IMPLEMENTED

---

## P2 — Future Enhancements

### 16. No Recently Viewed Products
**Issue:** No recently viewed products tracking or display

**Location:** N/A (feature not implemented)

**Impact:** Missed opportunity for cross-selling

**Recommended Fix:** Implement recently viewed tracking and display on product pages

**Status:** NOT IMPLEMENTED

---

### 17. No Product Recommendations
**Issue:** No "You might also like" or related products

**Location:** N/A (feature not implemented)

**Impact:** Missed cross-selling opportunities

**Recommended Fix:** Implement product recommendation algorithm and UI

**Status:** NOT IMPLEMENTED

---

### 18. No Live Chat or Support
**Issue:** No customer support chat or contact form

**Location:** N/A (feature not implemented)

**Impact:** Users cannot get real-time support

**Recommended Fix:** Implement live chat or contact form

**Status:** NOT IMPLEMENTED

---

### 19. No Social Sharing on Products
**Issue:** Product pages have no social sharing buttons

**Location:** N/A (feature not implemented)

**Impact:** Missed social media marketing opportunities

**Recommended Fix:** Add social sharing buttons to product pages

**Status:** NOT IMPLEMENTED

---

### 20. No Product Comparison
**Issue:** No product comparison functionality

**Location:** N/A (feature not implemented)

**Impact:** Users cannot compare products side-by-side

**Recommended Fix:** Implement product comparison feature

**Status:** NOT IMPLEMENTED

---

### 21. Limited Product Sorting Options
**Issue:** Shop page has basic sorting, could have more options

**Location:** `frontend/components/shop/sort-dropdown.tsx`

**Impact:** Users have limited sorting flexibility

**Recommended Fix:** Add more sorting options (price range, newest, popularity, rating)

**Status:** MINOR - Current options are adequate

---

### 22. No Product Quick View
**Issue:** No quick view modal for products without leaving page

**Location:** N/A (feature not implemented)

**Impact:** Users must navigate away to see product details

**Recommended Fix:** Implement quick view modal on product cards

**Status:** NOT IMPLEMENTED

---

### 23. No Inventory Countdown
**Issue:** Low stock products don't show inventory countdown

**Location:** N/A (feature not implemented)

**Impact:** Missed urgency/purchase motivation

**Recommended Fix:** Add inventory countdown for low-stock items

**Status:** NOT IMPLEMENTED

---

### 24. No Back in Stock Notifications
**Issue:** No way for users to request notifications for out-of-stock items

**Location:** N/A (feature not implemented)

**Impact:** Lost sales when products come back in stock

**Recommended Fix:** Implement back-in-stock notification system

**Status:** NOT IMPLEMENTED

---

### 25. No Guest Checkout
**Issue:** Checkout requires account (implied by auth dependency)

**Location:** Checkout flow

**Impact:** Users must create account to purchase

**Recommended Fix:** Implement guest checkout option

**Status:** DESIGN DECISION - May be intentional

---

## Architecture Notes

### Price Security
**Current State:** Frontend calculates and displays prices, discounts, shipping, and totals.

**Required State:** Backend must be the single source of truth for all pricing calculations.

**Impact:** Critical for security and fraud prevention.

**Status:** Expected for frontend-only implementation. Backend API contract includes authoritative calculations.

---

### Authentication State
**Current State:** No real authentication, mock auth forms only.

**Required State:** JWT-based authentication with refresh tokens.

**Impact:** Security requirement for all protected routes.

**Status:** Expected for frontend-only implementation.

---

### Image Optimization
**Current State:** Using native `<img>` tags with placeholder URLs.

**Required State:** Next.js Image component with CDN/optimized images.

**Impact:** Performance and LCP scores.

**Status:** Blocked by lack of real product images.

---

## Summary

### Critical Path Before Backend Integration (P0)
1. Create missing auth routes (reset-password, verify-email)
2. Create account settings route
3. Add size validation to product add-to-cart
4. Update mock order data with Midknight Cipher branding

### Should Fix Before Production (P1)
5. Implement real wishlist persistence
6. Improve search empty state
7. Implement size guide modal
8. Implement newsletter subscription
9. Update order success page with dynamic data

### Can Wait for Future Releases (P2)
10. Product recommendations
11. Recently viewed
12. Social sharing
13. Product comparison
14. Quick view
15. Inventory countdown
16. Back-in-stock notifications

### Expected Backend Resolution
- Client-side price calculations (backend will be authoritative)
- Client-side address validation (backend will validate)
- Mock order data (will use real orders from backend)
- Mock auth (will use real JWT authentication)

### Overall Assessment
The frontend is **substantially complete** for a Release Candidate status. The identified P0 issues are minor and can be quickly resolved. The P1 issues are UX enhancements that would improve the experience but are not blocking. The P2 items are future feature additions.

The core customer journey is functional:
- Browse products ✅
- View product details ✅
- Add to cart ✅
- Checkout flow ✅
- Account pages ✅
- Auth pages ✅

**Recommendation:** Address P0 issues, then proceed with backend implementation. P1 issues can be addressed in parallel or in a follow-up release.

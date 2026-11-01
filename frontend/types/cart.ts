// Cart-related type definitions
import { Product, ProductVariant } from './products'

export interface CartItem {
  id: string
  cartId: string
  variantId: string
  quantity: number
  priceAtAdd: number
  product: Product
  variant: ProductVariant
}

export interface Cart {
  id: string
  userId?: string
  sessionId?: string
  couponId?: string
  items: CartItem[]
  coupon?: Coupon
  subtotal: number
  discountAmount: number
  shippingAmount: number
  taxAmount: number
  totalAmount: number
  createdAt: string
  updatedAt: string
}

export interface Coupon {
  id: string
  code: string
  description?: string
  discountType: 'percentage' | 'fixed'
  discountValue: number
  minimumCartValue: number
  maximumDiscountAmount?: number
  usageLimit?: number
  usageCount: number
  perUserLimit?: number
  validFrom: string
  validUntil: string
  isActive: boolean
  isFirstOrderOnly: boolean
}

export interface AddToCartRequest {
  variantId: string
  quantity: number
}

export interface UpdateCartItemRequest {
  quantity: number
}

export interface ApplyCouponRequest {
  code: string
}

export interface CartSummary {
  subtotal: number
  discountAmount: number
  shippingAmount: number
  taxAmount: number
  totalAmount: number
  itemCount: number
}

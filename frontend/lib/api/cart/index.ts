import apiClient from '../client'
import { Cart as UICart, CartItem as UICartItem } from '@/types/cart'

export interface CartItem {
  id: string
  cart_id: string
  variant_id: string
  quantity: number
  price_at_add: number
  created_at: string
  updated_at: string
}

export interface Cart {
  id: string
  user_id: string | null
  session_id: string
  created_at: string
  updated_at: string
  items: CartItem[]
  subtotal: number
  discount_amount: number
  shipping_amount: number
  tax_amount: number
  total_amount: number
}

const toUICartItem = (item: CartItem): UICartItem => ({
  id: item.id,
  cartId: item.cart_id,
  variantId: item.variant_id,
  quantity: item.quantity,
  priceAtAdd: item.price_at_add,
  product: {} as any,
  variant: {} as any,
})

const toUICart = (cart: Cart): UICart => ({
  id: cart.id,
  userId: cart.user_id || undefined,
  sessionId: cart.session_id,
  items: cart.items.map(toUICartItem),
  subtotal: cart.subtotal,
  discountAmount: cart.discount_amount,
  shippingAmount: cart.shipping_amount,
  taxAmount: cart.tax_amount,
  totalAmount: cart.total_amount,
  createdAt: cart.created_at,
  updatedAt: cart.updated_at,
})

export interface AddToCartRequest {
  variant_id: string
  quantity: number
}

export const cartApi = {
  getCart: async (sessionId?: string) => {
    const headers = sessionId ? { 'X-Session-ID': sessionId } : {}
    const response = await apiClient.get<Cart>('/api/v1/cart', { headers })
    return toUICart(response.data)
  },

  createCart: async (sessionId?: string) => {
    const headers = sessionId ? { 'X-Session-ID': sessionId } : {}
    const response = await apiClient.post<Cart>('/api/v1/cart', {}, { headers })
    return toUICart(response.data)
  },

  addToCart: async (data: AddToCartRequest, sessionId?: string) => {
    const headers = sessionId ? { 'X-Session-ID': sessionId } : {}
    const response = await apiClient.post<CartItem>('/api/v1/cart/items', data, { headers })
    return toUICartItem(response.data)
  },

  updateCartItem: async (variantId: string, quantity: number, sessionId?: string) => {
    const headers = sessionId ? { 'X-Session-ID': sessionId } : {}
    const response = await apiClient.put<CartItem>(`/api/v1/cart/items/${variantId}`, { quantity }, { headers })
    return toUICartItem(response.data)
  },

  removeCartItem: async (variantId: string, sessionId?: string) => {
    const headers = sessionId ? { 'X-Session-ID': sessionId } : {}
    const response = await apiClient.delete<{ message: string }>(`/api/v1/cart/items/${variantId}`, { headers })
    return response.data
  },

  clearCart: async (sessionId?: string) => {
    const headers = sessionId ? { 'X-Session-ID': sessionId } : {}
    const response = await apiClient.delete<{ message: string }>('/api/v1/cart', { headers })
    return response.data
  },
}

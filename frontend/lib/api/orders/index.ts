import apiClient from '../client'

export interface OrderItem {
  id: string
  order_id: string
  variant_id: string
  product_name: string
  variant_description: string
  quantity: number
  unit_price: number
  total_price: number
  discount_amount: number
}

export interface Order {
  id: string
  order_number: string
  user_id: string | null
  status: string
  currency: string
  subtotal: number
  discount_amount: number
  shipping_amount: number
  tax_amount: number
  total_amount: number
  shipping_address_id: string
  billing_address_id: string
  delivery_method: string | null
  payment_method: string | null
  coupon_code: string | null
  notes: string | null
  created_at: string
  updated_at: string
  items: OrderItem[]
}

export interface CreateOrderRequest {
  user_id?: string
  shipping_address_id: string
  billing_address_id: string
  delivery_method?: string
  payment_method?: string
  coupon_code?: string
  notes?: string
  items: Omit<OrderItem, 'id' | 'order_id'>[]
  subtotal: number
  discount_amount: number
  shipping_amount: number
  tax_amount: number
  total_amount: number
}

export const ordersApi = {
  createOrder: async (data: CreateOrderRequest) => {
    const response = await apiClient.post<Order>('/api/v1/orders', data)
    return response.data
  },

  getOrder: async (orderId: string) => {
    const response = await apiClient.get<Order>(`/api/v1/orders/${orderId}`)
    return response.data
  },

  listOrders: async (skip = 0, limit = 100) => {
    const response = await apiClient.get<Order[]>('/api/v1/orders', { params: { skip, limit } })
    return response.data
  },
}

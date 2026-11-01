// Order-related type definitions

export type OrderStatus =
  | 'pending_payment'
  | 'paid'
  | 'confirmed'
  | 'processing'
  | 'packed'
  | 'shipped'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled'
  | 'return_requested'
  | 'returned'
  | 'refunded'

export interface Address {
  id: string
  userId?: string
  fullName: string
  phone: string
  addressLine1: string
  addressLine2?: string
  city: string
  state: string
  postalCode: string
  country: string
  isDefault: boolean
}

export interface OrderItem {
  id: string
  orderId: string
  variantId: string
  productName: string
  variantDescription: string
  quantity: number
  unitPrice: number
  totalPrice: number
  discountAmount: number
  productImage?: string
}

export interface OrderStatusHistory {
  id: string
  orderId: string
  fromStatus?: OrderStatus
  toStatus: OrderStatus
  reason?: string
  changedBy?: string
  createdAt: string
}

export interface Shipment {
  id: string
  orderId: string
  provider: string
  providerShipmentId?: string
  trackingNumber?: string
  trackingUrl?: string
  status: string
  shippedAt?: string
  estimatedDelivery?: string
  actualDelivery?: string
}

export interface Order {
  id: string
  orderNumber: string
  userId?: string
  guestEmail?: string
  guestPhone?: string
  status: OrderStatus
  currency: string
  subtotal: number
  discountAmount: number
  shippingAmount: number
  taxAmount: number
  totalAmount: number
  shippingAddressId?: string
  billingAddressId?: string
  shippingAddress?: Address
  billingAddress?: Address
  notes?: string
  items: OrderItem[]
  statusHistory: OrderStatusHistory[]
  shipment?: Shipment
  createdAt: string
  updatedAt: string
}

export interface CreateOrderRequest {
  items: {
    variantId: string
    quantity: number
  }[]
  shippingAddressId: string
  billingAddressId?: string
  couponCode?: string
  notes?: string
}

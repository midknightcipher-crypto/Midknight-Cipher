import { useMutation, useQuery } from '@tanstack/react-query'
import { ordersApi, type CreateOrderRequest, type Order } from '@/lib/api/orders'

export const useCreateOrder = () => {
  return useMutation({
    mutationFn: (data: CreateOrderRequest) => ordersApi.createOrder(data),
  })
}

export const useOrder = (orderId: string) => {
  return useQuery({
    queryKey: ['order', orderId],
    queryFn: () => ordersApi.getOrder(orderId),
    enabled: !!orderId,
  })
}

export const useOrderById = (orderId: string) => {
  return useQuery({
    queryKey: ['order', orderId],
    queryFn: () => ordersApi.getOrder(orderId),
    enabled: !!orderId,
  })
}

export const useOrders = (skip = 0, limit = 100) => {
  return useQuery({
    queryKey: ['orders', skip, limit],
    queryFn: () => ordersApi.listOrders(skip, limit),
  })
}

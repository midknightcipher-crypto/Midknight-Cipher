'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useCartStore, useCartTotal } from '@/stores/cart-store'
import { useCreateOrder } from '@/hooks/use-orders'
import { useAuthGuard } from '@/hooks/use-auth-guard'

export default function CheckoutPage() {
  const router = useRouter()
  const { cart } = useCartStore()
  const cartTotal = useCartTotal()
  const createOrder = useCreateOrder()
  const { requireAuth } = useAuthGuard()
  const [step, setStep] = useState(1)

  // Require authentication to access checkout
  useEffect(() => {
    requireAuth()
  }, [requireAuth])

  if (!cart || cart.items.length === 0) {
    return (
      <div className="container-custom py-20 text-center">
        <h1 className="text-heading mb-4">Checkout</h1>
        <p className="text-body">Your cart is empty</p>
      </div>
    )
  }

  const handlePlaceOrder = async () => {
    try {
      const orderData = {
        shipping_address_id: 'placeholder-id',
        billing_address_id: 'placeholder-id',
        items: cart.items.map(item => ({
          variant_id: item.variantId,
          product_name: item.product?.name || '',
          variant_description: `${item.variant?.color} - ${item.variant?.size}`,
          quantity: item.quantity,
          unit_price: item.priceAtAdd,
          total_price: item.priceAtAdd * item.quantity,
          discount_amount: 0
        })),
        subtotal: cartTotal,
        discount_amount: 0,
        shipping_amount: 0,
        tax_amount: 0,
        total_amount: cartTotal
      }

      const order = await createOrder.mutateAsync(orderData)
      router.push(`/order/success?orderId=${order.id}`)
    } catch (error) {
      console.error('Order creation failed:', error)
    }
  }

  return (
    <div className="container-custom py-20">
      <h1 className="text-heading mb-8">Checkout</h1>
      
      <div className="grid md:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div className="p-6 border border-border rounded">
            <h2 className="text-xl font-semibold mb-4">Shipping Address</h2>
            <p className="text-muted">Address form would go here</p>
          </div>

          <div className="p-6 border border-border rounded">
            <h2 className="text-xl font-semibold mb-4">Payment Method</h2>
            <p className="text-muted">Payment options would go here</p>
          </div>
        </div>

        <div className="p-6 border border-border rounded h-fit">
          <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
          <div className="space-y-2 mb-4">
            {cart.items.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span>{item.product?.name} x {item.quantity}</span>
                <span>₹{(item.priceAtAdd * item.quantity).toLocaleString()}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-between text-xl font-bold pt-4 border-t border-border">
            <span>Total</span>
            <span>₹{cartTotal.toLocaleString()}</span>
          </div>
          <button
            onClick={handlePlaceOrder}
            disabled={createOrder.isPending}
            className="w-full mt-6 py-3 bg-accent text-white rounded hover:bg-accent/90"
          >
            {createOrder.isPending ? 'Processing...' : 'Place Order'}
          </button>
        </div>
      </div>
    </div>
  )
}

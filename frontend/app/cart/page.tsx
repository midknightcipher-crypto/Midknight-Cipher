'use client'

import { useRouter } from 'next/navigation'
import { useCartStore, useCartItemCount, useCartTotal } from '@/stores/cart-store'
import { useEffect } from 'react'
import { useAuthGuard } from '@/hooks/use-auth-guard'

export default function CartPage() {
  const router = useRouter()
  const { cart, loadCart, clearCart } = useCartStore()
  const itemCount = useCartItemCount()
  const cartTotal = useCartTotal()
  const { requireAuth } = useAuthGuard()

  useEffect(() => {
    loadCart()
  }, [loadCart])

  if (!cart || cart.items.length === 0) {
    return (
      <div className="container-custom py-20 text-center">
        <h1 className="text-heading mb-4">Your Cart</h1>
        <p className="text-body">Your cart is empty</p>
      </div>
    )
  }

  return (
    <div className="container-custom py-20">
      <h1 className="text-heading mb-8">Your Cart ({itemCount} items)</h1>
      
      <div className="space-y-4 mb-8">
        {cart.items.map((item) => (
          <div key={item.id} className="flex items-center justify-between p-4 border border-border rounded">
            <div>
              <h3 className="font-semibold">{item.product?.name}</h3>
              <p className="text-sm text-muted">Qty: {item.quantity}</p>
            </div>
            <p className="font-semibold">₹{(item.priceAtAdd * item.quantity).toLocaleString()}</p>
          </div>
        ))}
      </div>

      <div className="flex justify-between items-center text-xl font-bold mb-8">
        <span>Total:</span>
        <span>₹{cartTotal.toLocaleString()}</span>
      </div>

      <div className="space-x-4">
        <button onClick={() => requireAuth(() => router.push('/checkout'))} className="px-6 py-3 bg-accent text-white rounded hover:bg-accent/90">
          Checkout
        </button>
        <button onClick={clearCart} className="px-6 py-3 border border-border rounded hover:border-accent">
          Clear Cart
        </button>
      </div>
    </div>
  )
}

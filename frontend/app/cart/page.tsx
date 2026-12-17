'use client'

import { useRouter } from 'next/navigation'
import { useCartStore, useCartItemCount, useCartTotal } from '@/stores/cart-store'
import { useEffect } from 'react'
import { useAuthGuard } from '@/hooks/use-auth-guard'
import { brand } from '@/config/brand'
import { Minus, Plus, Trash2 } from 'lucide-react'

export default function CartPage() {
  const router = useRouter()
  const { cart, loadCart, clearCart, updateQuantity, removeItem } = useCartStore()
  const itemCount = useCartItemCount()
  const cartTotal = useCartTotal()
  const { requireAuth } = useAuthGuard()

  useEffect(() => {
    loadCart()
  }, [loadCart])

  const handleQuantityChange = (itemId: string, newQuantity: number) => {
    if (newQuantity > 0) {
      updateQuantity(itemId, newQuantity)
    } else {
      removeItem(itemId)
    }
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="container-custom py-20 text-center">
        <h1 className="text-heading mb-4">Your Cart</h1>
        <p className="text-body mb-6">Your cart is empty</p>
        <button
          onClick={() => router.push('/shop')}
          className="px-6 py-3 bg-accent text-white rounded hover:bg-accent/90"
        >
          Continue Shopping
        </button>
      </div>
    )
  }

  return (
    <div className="container-custom py-20">
      <h1 className="text-heading mb-8">Your Cart ({itemCount} items)</h1>

      <div className="space-y-4 mb-8">
        {cart.items.map((item) => (
          <div key={item.id} className="flex items-center justify-between p-4 border border-border rounded">
            <div className="flex-1">
              <h3 className="font-semibold">{item.product?.name}</h3>
              <p className="text-sm text-muted">
                {item.variant?.color} - {item.variant?.size}
              </p>
              <p className="text-sm font-semibold mt-1">₹{item.priceAtAdd.toLocaleString()}</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                  className="p-1 hover:bg-accent rounded"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-8 text-center">{item.quantity}</span>
                <button
                  onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                  className="p-1 hover:bg-accent rounded"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <p className="font-semibold w-24 text-right">₹{(item.priceAtAdd * item.quantity).toLocaleString()}</p>
              <button
                onClick={() => removeItem(item.id)}
                className="p-2 hover:bg-destructive/20 text-destructive rounded"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-between items-center text-xl font-bold mb-8">
        <span>Total:</span>
        <span>₹{cartTotal.toLocaleString()}</span>
      </div>

      <div className="flex flex-wrap gap-4">
        <button onClick={() => requireAuth(() => router.push('/checkout'))} className="px-6 py-3 bg-accent text-white rounded hover:bg-accent/90">
          Checkout
        </button>
        <button onClick={clearCart} className="px-6 py-3 border border-border rounded hover:border-accent">
          Clear Cart
        </button>
        <button onClick={() => router.push('/shop')} className="px-6 py-3 border border-border rounded hover:border-accent">
          Continue Shopping
        </button>
      </div>
    </div>
  )
}

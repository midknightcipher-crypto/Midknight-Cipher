'use client'

import { useEffect } from 'react'
import { X, ShoppingBag, ArrowRight } from 'lucide-react'
import { useCartStore } from '@/stores/cart-store'
import { CartItem } from './cart-item'
import { CartSummary } from './cart-summary'
import { EmptyCart } from '@/components/ui/empty-state'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export function CartDrawer() {
  const { isOpen, closeCart, cart } = useCartStore()

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }

    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]"
        onClick={closeCart}
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-background z-50 shadow-2xl flex flex-col animate-[slideInRight_0.3s_ease-out]">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center gap-3">
            <ShoppingBag className="h-6 w-6" />
            <h2 className="text-xl font-display uppercase tracking-tight">Your Bag</h2>
            <span className="text-sm text-muted-foreground font-medium">
              ({cart?.items.length || 0})
            </span>
          </div>
          <button
            onClick={closeCart}
            className="p-2 hover:bg-accent rounded-full transition-all duration-300 hover:scale-110"
            aria-label="Close cart"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {!cart || cart.items.length === 0 ? (
            <EmptyCart />
          ) : (
            <div className="space-y-6">
              {cart.items.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart && cart.items.length > 0 && (
          <div className="border-t border-border p-6 space-y-6 bg-muted/30">
            <CartSummary cart={cart} />
            <Link href="/checkout" onClick={closeCart} className="block">
              <Button className="w-full h-14 bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 transform hover:scale-[1.02] font-semibold" size="lg">
                CHECKOUT
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
            </Link>
            <Button
              variant="ghost"
              onClick={closeCart}
              className="w-full h-12 hover:bg-accent hover:text-accent-foreground transition-all duration-300"
            >
              Continue Shopping
            </Button>
          </div>
        )}
      </div>
    </>
  )
}

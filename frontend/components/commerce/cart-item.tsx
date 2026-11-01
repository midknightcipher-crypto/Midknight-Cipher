'use client'

import { CartItem as CartItemType } from '@/types'
import { X, Plus, Minus } from 'lucide-react'
import { useCartStore } from '@/stores/cart-store'
import { ImagePlaceholder } from '@/components/ui/image-placeholder'
import { Button } from '@/components/ui/button'

interface CartItemProps {
  item: CartItemType
}

export function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeItem } = useCartStore()

  const handleQuantityChange = (newQuantity: number) => {
    updateQuantity(item.id, newQuantity)
  }

  const handleRemove = () => {
    removeItem(item.id)
  }

  const primaryImage = item.product.images.find(img => img.isPrimary) || item.product.images[0]

  return (
    <div className="flex gap-5 p-4 bg-card border border-border rounded-lg hover:border-accent/30 transition-all duration-300">
      {/* Product Image */}
      <div className="relative w-28 h-28 flex-shrink-0 bg-muted rounded-lg overflow-hidden">
        {primaryImage ? (
          <img
            src={primaryImage.imageUrl}
            alt={primaryImage.altText}
            className="w-full h-full object-cover"
          />
        ) : (
          <ImagePlaceholder width={112} height={112} text={item.product.name} />
        )}
      </div>

      {/* Product Info */}
      <div className="flex-1 space-y-3">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <h3 className="font-semibold text-base line-clamp-2 mb-1">{item.product.name}</h3>
            <p className="text-sm text-muted-foreground">
              {item.variant.color} / {item.variant.size}
            </p>
          </div>
          <button
            onClick={handleRemove}
            className="p-2 hover:bg-accent rounded-full transition-all duration-300 hover:scale-110"
            aria-label="Remove item"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Price and Quantity */}
        <div className="flex items-center justify-between">
          <p className="text-lg font-semibold">₹{item.priceAtAdd.toLocaleString()}</p>
          <div className="flex items-center gap-2">
            <div className="flex items-center border-2 border-border rounded-lg overflow-hidden">
              <button
                onClick={() => handleQuantityChange(item.quantity - 1)}
                className="p-2 hover:bg-accent transition-colors"
                disabled={item.quantity <= 1}
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="px-3 text-sm font-semibold min-w-[32px] text-center">{item.quantity}</span>
              <button
                onClick={() => handleQuantityChange(item.quantity + 1)}
                className="p-2 hover:bg-accent transition-colors"
                disabled={item.quantity >= 10}
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Total */}
        <p className="text-sm font-medium text-muted-foreground">
          Total: ₹{(item.priceAtAdd * item.quantity).toLocaleString()}
        </p>
      </div>
    </div>
  )
}

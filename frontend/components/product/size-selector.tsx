'use client'

import { Size, ProductVariant, StockStatus } from '@/types'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface SizeSelectorProps {
  sizes: Size[]
  selectedSize: Size | null
  onSizeSelect: (size: Size) => void
  variants: ProductVariant[]
  color?: string
}

export function SizeSelector({ sizes, selectedSize, onSizeSelect, variants, color }: SizeSelectorProps) {
  const getStockStatus = (size: Size): StockStatus => {
    const variant = variants.find(v => v.size === size && (!color || v.color === color))
    return variant?.stockStatus || 'out_of_stock'
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        {sizes.map((size) => {
          const stockStatus = getStockStatus(size)
          const isSelected = selectedSize === size
          const isOutOfStock = stockStatus === 'out_of_stock'
          const isLowStock = stockStatus === 'low_stock'

          return (
            <button
              key={size}
              onClick={() => !isOutOfStock && onSizeSelect(size)}
              disabled={isOutOfStock}
              className={cn(
                'w-14 h-14 border-2 rounded-lg text-sm font-semibold transition-all duration-300 relative',
                isSelected
                  ? 'border-accent bg-accent text-accent-foreground scale-105'
                  : 'border-border hover:border-accent hover:scale-105',
                isOutOfStock && 'opacity-40 cursor-not-allowed bg-muted border-border hover:border-border hover:scale-100'
              )}
              aria-label={`Select size ${size}`}
            >
              {size}
              {isLowStock && !isSelected && (
                <span className="absolute -top-1 -right-1 h-2 w-2 bg-accent rounded-full animate-pulse" />
              )}
            </button>
          )
        })}
      </div>
      {selectedSize && (
        <p className="text-sm text-muted-foreground">
          Selected: <span className="font-semibold text-foreground">{selectedSize}</span>
        </p>
      )}
    </div>
  )
}

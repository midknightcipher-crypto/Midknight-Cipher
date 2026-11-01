'use client'

import { ProductVariant } from '@/types'
import { cn } from '@/lib/utils'

interface ColorSelectorProps {
  variants: ProductVariant[]
  selectedColor: string | null
  onColorSelect: (color: string) => void
}

export function ColorSelector({ variants, selectedColor, onColorSelect }: ColorSelectorProps) {
  const uniqueColors = Array.from(new Set(variants.map(v => v.color)))

  return (
    <div className="flex flex-wrap gap-3">
      {uniqueColors.map((color) => {
        const variant = variants.find(v => v.color === color)
        const isSelected = selectedColor === color

        return (
          <button
            key={color}
            onClick={() => onColorSelect(color)}
            className={cn(
              'w-12 h-12 rounded-full border-2 transition-all duration-300 relative hover:scale-110',
              isSelected ? 'border-accent ring-4 ring-accent/20 scale-110' : 'border-border hover:border-accent'
            )}
            style={{
              backgroundColor: variant?.colorCode || color
            }}
            aria-label={`Select color ${color}`}
            title={color}
          >
            {isSelected && (
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="w-3 h-3 bg-white rounded-full shadow-md" />
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}

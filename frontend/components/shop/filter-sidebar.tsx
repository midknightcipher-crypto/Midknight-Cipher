'use client'

import { useState } from 'react'
import { ProductFilter, Size, FitType, StockStatus } from '@/types'
import { Slider } from '@/components/ui/slider'
import { Button } from '@/components/ui/button'
import { X } from 'lucide-react'

interface FilterSidebarProps {
  filters: ProductFilter
  onFiltersChange: (filters: ProductFilter) => void
  availableColors: string[]
  availableSizes: Size[]
  availableFits: FitType[]
}

export function FilterSidebar({
  filters,
  onFiltersChange,
  availableColors,
  availableSizes,
  availableFits,
}: FilterSidebarProps) {
  const [localFilters, setLocalFilters] = useState<ProductFilter>(filters)

  const handleColorToggle = (color: string) => {
    const currentColors = localFilters.color || []
    const newColors = currentColors.includes(color)
      ? currentColors.filter(c => c !== color)
      : [...currentColors, color]

    const updated = { ...localFilters, color: newColors }
    setLocalFilters(updated)
    onFiltersChange(updated)
  }

  const handleSizeToggle = (size: Size) => {
    const currentSizes = localFilters.size || []
    const newSizes = currentSizes.includes(size)
      ? currentSizes.filter(s => s !== size)
      : [...currentSizes, size]

    const updated = { ...localFilters, size: newSizes }
    setLocalFilters(updated)
    onFiltersChange(updated)
  }

  const handleFitToggle = (fit: FitType) => {
    const currentFits = localFilters.fit || []
    const newFits = currentFits.includes(fit)
      ? currentFits.filter(f => f !== fit)
      : [...currentFits, fit]

    const updated = { ...localFilters, fit: newFits }
    setLocalFilters(updated)
    onFiltersChange(updated)
  }

  const handlePriceChange = (values: number[]) => {
    const updated = {
      ...localFilters,
      priceMin: values[0],
      priceMax: values[1],
    }
    setLocalFilters(updated)
    onFiltersChange(updated)
  }

  const handleAvailabilityChange = (availability: StockStatus) => {
    const updated = {
      ...localFilters,
      availability: localFilters.availability === availability ? undefined : availability,
    }
    setLocalFilters(updated)
    onFiltersChange(updated)
  }

  const clearFilters = () => {
    const cleared: ProductFilter = {}
    setLocalFilters(cleared)
    onFiltersChange(cleared)
  }

  const hasActiveFilters = Object.keys(localFilters).length > 0

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Filters</h3>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1"
          >
            <X className="h-3 w-3" />
            Clear all
          </button>
        )}
      </div>

      {/* Availability */}
      <div className="space-y-3">
        <h4 className="text-sm font-medium">Availability</h4>
        <div className="space-y-2">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={localFilters.availability === 'in_stock'}
              onChange={() => handleAvailabilityChange('in_stock')}
              className="rounded border-border"
            />
            <span className="text-sm">In Stock</span>
          </label>
        </div>
      </div>

      {/* Price Range */}
      <div className="space-y-3">
        <h4 className="text-sm font-medium">Price Range</h4>
        <div className="space-y-4">
          <Slider
            min={0}
            max={5000}
            step={100}
            value={[localFilters.priceMin || 0, localFilters.priceMax || 5000]}
            onValueChange={handlePriceChange}
            className="w-full"
          />
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>₹{localFilters.priceMin || 0}</span>
            <span>₹{localFilters.priceMax || 5000}</span>
          </div>
        </div>
      </div>

      {/* Colors */}
      {availableColors.length > 0 && (
        <div className="space-y-3">
          <h4 className="text-sm font-medium">Color</h4>
          <div className="flex flex-wrap gap-2">
            {availableColors.map((color) => (
              <button
                key={color}
                onClick={() => handleColorToggle(color)}
                className={`w-8 h-8 rounded-full border-2 transition-all ${
                  localFilters.color?.includes(color)
                    ? 'border-primary ring-2 ring-primary ring-offset-2'
                    : 'border-border hover:border-accent'
                }`}
                style={{ backgroundColor: color.toLowerCase() === 'black' ? '#000000' : color.toLowerCase() === 'white' ? '#FFFFFF' : color.toLowerCase() === 'burgundy' ? '#8B2635' : '#36454F' }}
                title={color}
                aria-label={`Filter by ${color}`}
              />
            ))}
          </div>
        </div>
      )}

      {/* Sizes */}
      {availableSizes.length > 0 && (
        <div className="space-y-3">
          <h4 className="text-sm font-medium">Size</h4>
          <div className="flex flex-wrap gap-2">
            {availableSizes.map((size) => (
              <button
                key={size}
                onClick={() => handleSizeToggle(size)}
                className={`px-3 py-2 border rounded-sm text-sm transition-colors ${
                  localFilters.size?.includes(size)
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border hover:border-accent'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Fit */}
      {availableFits.length > 0 && (
        <div className="space-y-3">
          <h4 className="text-sm font-medium">Fit</h4>
          <div className="space-y-2">
            {availableFits.map((fit) => (
              <label key={fit} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={localFilters.fit?.includes(fit)}
                  onChange={() => handleFitToggle(fit)}
                  className="rounded border-border"
                />
                <span className="text-sm capitalize">{fit.replace('_', ' ')}</span>
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

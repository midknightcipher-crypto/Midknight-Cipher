'use client'

import { useState } from 'react'
import { Product, ProductVariant, Size } from '@/types'
import { Button } from '@/components/ui/button'
import { ShoppingBag, Heart, Truck, Shield, RotateCcw, Ruler } from 'lucide-react'
import { useCartStore } from '@/stores/cart-store'
import { useAuthGuard } from '@/hooks/use-auth-guard'
import { SizeSelector } from './size-selector'
import { ColorSelector } from './color-selector'

interface ProductInfoProps {
  product: Product
}

export function ProductInfo({ product }: ProductInfoProps) {
  const [selectedColor, setSelectedColor] = useState<string | null>(
    product.variants[0]?.color || null
  )
  const [selectedSize, setSelectedSize] = useState<Size | null>(null)
  const [quantity, setQuantity] = useState(1)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [sizeError, setSizeError] = useState(false)

  const { addItem, openCart } = useCartStore()
  const { requireAuth } = useAuthGuard()

  const availableSizes: Size[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
  const colorVariants = product.variants.filter(v => !selectedColor || v.color === selectedColor)
  const selectedVariant = product.variants.find(
    v => v.color === selectedColor && v.size === selectedSize
  ) || product.variants[0]

  const hasDiscount = Boolean(selectedVariant.compareAtPrice && selectedVariant.compareAtPrice > selectedVariant.price)
  const discountPercent = hasDiscount
    ? Math.round(((selectedVariant.compareAtPrice! - selectedVariant.price) / selectedVariant.compareAtPrice!) * 100)
    : 0

  const handleAddToCart = () => {
    if (!selectedSize) {
      setSizeError(true)
      return
    }
    if (!selectedVariant || selectedVariant.stockStatus === 'out_of_stock') return
    setSizeError(false)
    requireAuth(() => {
      addItem(selectedVariant, product, quantity)
      openCart()
    })
  }

  const handleBuyNow = () => {
    if (!selectedSize) {
      setSizeError(true)
      return
    }
    if (!selectedVariant || selectedVariant.stockStatus === 'out_of_stock') return
    setSizeError(false)
    requireAuth(() => {
      addItem(selectedVariant, product, quantity)
      window.location.href = '/checkout'
    })
  }

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted)
    // TODO: Implement wishlist functionality
  }

  const isOutOfStock = selectedVariant.stockStatus === 'out_of_stock'
  const isLowStock = selectedVariant.stockStatus === 'low_stock'

  return (
    <div className="space-y-8">
      {/* Badges */}
      <div className="flex gap-2">
        {product.isNew && <span className="badge badge-new text-xs font-semibold">NEW</span>}
        {product.isBestseller && <span className="badge badge-limited text-xs font-semibold">BESTSELLER</span>}
        {product.isLimited && <span className="badge badge-limited text-xs font-semibold">LIMITED</span>}
        {hasDiscount && <span className="badge badge-sale text-xs font-semibold">-{discountPercent}%</span>}
      </div>

      {/* Product Name */}
      <div>
        <h1 className="text-heading text-3xl md:text-4xl lg:text-5xl leading-tight mb-3">{product.name}</h1>
        <p className="text-muted-foreground text-sm md:text-base">{product.description || product.baseGarment?.fitType}</p>
      </div>

      {/* Price */}
      <div className="flex items-baseline gap-4">
        <span className="text-3xl font-semibold">₹{selectedVariant.price.toLocaleString()}</span>
        {hasDiscount && (
          <>
            <span className="text-xl text-muted-foreground line-through">
              ₹{selectedVariant.compareAtPrice?.toLocaleString()}
            </span>
            <span className="text-sm text-accent font-semibold bg-accent/10 px-2 py-1 rounded">
              Save ₹{(selectedVariant.compareAtPrice! - selectedVariant.price).toLocaleString()}
            </span>
          </>
        )}
      </div>

      {/* Stock Status */}
      <div>
        {isOutOfStock ? (
          <p className="text-sm text-destructive font-medium">Out of Stock</p>
        ) : isLowStock ? (
          <p className="text-sm text-destructive font-medium">Low Stock - Only {selectedVariant.availableQuantity} left</p>
        ) : (
          <p className="text-sm text-muted-foreground flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            In Stock
          </p>
        )}
      </div>

      {/* Color Selector */}
      {Array.from(new Set(product.variants.map(v => v.color))).length > 1 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold uppercase tracking-wider">Color</h3>
            <span className="text-sm text-muted-foreground">{selectedColor}</span>
          </div>
          <ColorSelector
            variants={product.variants}
            selectedColor={selectedColor}
            onColorSelect={setSelectedColor}
          />
        </div>
      )}

      {/* Size Selector */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold uppercase tracking-wider">Size</h3>
          <button className="text-sm text-accent hover:text-accent/80 flex items-center gap-1">
            <Ruler className="h-4 w-4" />
            Size Guide
          </button>
        </div>
        <SizeSelector
          sizes={availableSizes}
          selectedSize={selectedSize}
          onSizeSelect={(size) => {
            setSelectedSize(size)
            setSizeError(false)
          }}
          variants={product.variants}
          color={selectedColor || undefined}
        />
        {sizeError && (
          <p className="text-sm text-destructive font-medium">Please select a size</p>
        )}
      </div>

      {/* Quantity */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold uppercase tracking-wider">Quantity</h3>
        <div className="flex items-center gap-4">
          <div className="flex items-center border-2 border-border rounded-lg overflow-hidden">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="px-5 py-3 hover:bg-accent transition-colors font-semibold"
              disabled={quantity <= 1}
            >
              -
            </button>
            <span className="px-6 py-3 min-w-[80px] text-center font-semibold">{quantity}</span>
            <button
              onClick={() => setQuantity(Math.min(10, quantity + 1))}
              className="px-5 py-3 hover:bg-accent transition-colors font-semibold"
              disabled={quantity >= 10}
            >
              +
            </button>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-4 pt-4">
        <Button
          onClick={handleAddToCart}
          disabled={isOutOfStock || !selectedSize}
          className="w-full h-14 text-base font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 transform hover:scale-[1.02]"
          size="lg"
        >
          <ShoppingBag className="h-5 w-5 mr-2" />
          {isOutOfStock ? 'OUT OF STOCK' : 'ADD TO BAG'}
        </Button>
        <div className="flex gap-3">
          <Button
            onClick={handleBuyNow}
            disabled={isOutOfStock || !selectedSize}
            variant="outline"
            className="flex-1 h-14 text-base font-semibold border-2 transition-all duration-300 hover:scale-[1.02]"
            size="lg"
          >
            BUY NOW
          </Button>
          <Button
            onClick={handleWishlist}
            variant="outline"
            className="w-14 h-14 border-2 hover:border-accent hover:text-accent transition-all duration-300"
            size="lg"
          >
            <Heart className={`h-5 w-5 transition-all duration-300 ${isWishlisted ? 'fill-accent text-accent scale-110' : ''}`} />
          </Button>
        </div>
      </div>

      {/* Trust Signals */}
      <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
        <div className="flex flex-col items-center text-center p-4 space-y-2">
          <Truck className="h-5 w-5 text-muted-foreground" />
          <span className="text-xs font-medium">Free Shipping</span>
          <span className="text-xs text-muted-foreground">Above ₹999</span>
        </div>
        <div className="flex flex-col items-center text-center p-4 space-y-2">
          <Shield className="h-5 w-5 text-muted-foreground" />
          <span className="text-xs font-medium">Secure Payment</span>
          <span className="text-xs text-muted-foreground">100% Protected</span>
        </div>
        <div className="flex flex-col items-center text-center p-4 space-y-2">
          <RotateCcw className="h-5 w-5 text-muted-foreground" />
          <span className="text-xs font-medium">Easy Returns</span>
          <span className="text-xs text-muted-foreground">7 Days Return</span>
        </div>
      </div>

      {/* Product Details */}
      <div className="space-y-4 pt-6 border-t border-border">
        <h3 className="text-sm font-semibold uppercase tracking-wider">The Piece</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {product.description}
        </p>
      </div>

      {/* Product Specifications */}
      <div className="space-y-4 pt-6 border-t border-border">
        <h3 className="text-sm font-semibold uppercase tracking-wider">Specifications</h3>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex justify-between py-2 border-b border-border/50">
            <span className="text-muted-foreground">Fit:</span>
            <span className="font-medium capitalize">
              {product.baseGarment?.fitType ? product.baseGarment.fitType.replace('_', ' ') : 'Regular'}
            </span>
          </div>
          <div className="flex justify-between py-2 border-b border-border/50">
            <span className="text-muted-foreground">Material:</span>
            <span className="font-medium">100% Cotton</span>
          </div>
          <div className="flex justify-between py-2 border-b border-border/50">
            <span className="text-muted-foreground">Weight:</span>
            <span className="font-medium">{selectedVariant.weight || product.baseGarment?.gsm || 220} GSM</span>
          </div>
          <div className="flex justify-between py-2 border-b border-border/50">
            <span className="text-muted-foreground">Print:</span>
            <span className="font-medium">Graphic Print</span>
          </div>
        </div>
      </div>

      {/* Care Instructions */}
      <div className="space-y-4 pt-6 border-t border-border">
        <h3 className="text-sm font-semibold uppercase tracking-wider">Care</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {product.baseGarment?.careInstructions || 'Machine wash cold, inside out. Tumble dry low. Do not bleach. Cool iron if needed.'}
        </p>
      </div>
    </div>
  )
}

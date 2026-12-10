'use client'

import Link from 'next/link'
import { Heart, ShoppingBag, Eye, Flame } from 'lucide-react'
import { Product, ProductVariant } from '@/types'
import { useCartStore } from '@/stores/cart-store'
import { useWishlistStore } from '@/stores/wishlist-store'
import { useAddToWishlist, useRemoveFromWishlist } from '@/hooks/use-wishlist'
import { useAuthGuard } from '@/hooks/use-auth-guard'
import { Button } from '@/components/ui/button'
import { ImagePlaceholder } from '@/components/ui/image-placeholder'
import { useState, useEffect } from 'react'

interface ProductCardProps {
  product: Product
  variant?: ProductVariant
}

export function ProductCard({ product, variant }: ProductCardProps) {
  const { addItem, openCart } = useCartStore()
  const { isInWishlist } = useWishlistStore()
  const addToWishlist = useAddToWishlist()
  const removeFromWishlist = useRemoveFromWishlist()
  const [liveViewers, setLiveViewers] = useState(Math.floor(Math.random() * 20) + 5)

  const primaryVariant = variant || product.variants?.[0]
  const primaryImage = product.images?.find(img => img.isPrimary) || product.images?.[0]
  const hoverImage = product.images && product.images.length > 1 ? product.images[1] : null

  const hasDiscount = Boolean(primaryVariant?.compareAtPrice && primaryVariant.compareAtPrice > primaryVariant.price)
  const discountPercent = hasDiscount
    ? Math.round(((primaryVariant!.compareAtPrice! - primaryVariant!.price) / primaryVariant!.compareAtPrice!) * 100)
    : 0

  const isWishlisted = isInWishlist(product.id)

  // Simulate live viewers changing
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveViewers(prev => Math.max(2, prev + Math.floor(Math.random() * 5) - 2))
    }, 8000)
    return () => clearInterval(interval)
  }, [])

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    if (!primaryVariant) return
    addItem(primaryVariant, product, 1)
    openCart()
  }

  const { requireAuth } = useAuthGuard()

  const handleWishlist = async () => {
    if (isWishlisted) {
      await removeFromWishlist.mutateAsync(product.id)
    } else {
      await addToWishlist.mutateAsync(product.id)
    }
  }

  return (
    <Link href={`/product/${product.slug}`} className="group block">
      <div className="card-product card-hover relative">
        {/* Image Container - Larger aspect ratio for fashion */}
        <div className="relative aspect-[3/4] overflow-hidden bg-muted">
          {/* Primary Image */}
          <div className="relative w-full h-full transition-opacity duration-500 group-hover:opacity-0">
            {primaryImage ? (
              <img
                src={primaryImage.imageUrl}
                alt={primaryImage.altText}
                className="w-full h-full object-cover"
              />
            ) : (
              <ImagePlaceholder width={600} height={800} text={product.name} />
            )}
          </div>

          {/* Hover Image */}
          {hoverImage && (
            <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              <img
                src={hoverImage.imageUrl}
                alt={hoverImage.altText}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
            {product.isNew && (
              <span className="badge badge-new text-xs font-semibold animate-pulse">NEW</span>
            )}
            {product.isBestseller && (
              <span className="badge badge-limited text-xs font-semibold">BESTSELLER</span>
            )}
            {product.isLimited && (
              <span className="badge badge-limited text-xs font-semibold">LIMITED</span>
            )}
            {hasDiscount && (
              <span className="badge badge-sale text-xs font-semibold">-{discountPercent}%</span>
            )}
          </div>

          {/* Live Viewers Indicator */}
          <div className="absolute bottom-4 left-3 flex items-center gap-1.5 bg-background/90 backdrop-blur-md px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
            <Eye className="h-3 w-3 text-accent" />
            <span className="text-xs font-medium text-foreground">{liveViewers}</span>
          </div>

          {/* Wishlist Button */}
          <button
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); requireAuth(handleWishlist) }}
            className="absolute top-3 right-3 p-2.5 bg-background/90 backdrop-blur-md rounded-full hover:bg-background transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110 z-10"
            aria-label="Add to wishlist"
          >
            <Heart
              className={`h-5 w-5 transition-all duration-300 ${isWishlisted ? 'fill-accent text-accent scale-110' : ''}`}
            />
          </button>

          {/* Quick Add Button */}
          <button
            onClick={handleAddToCart}
            className="absolute bottom-4 left-4 right-4 p-4 bg-foreground text-background font-semibold text-sm rounded-lg opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-accent hover:scale-105 flex items-center justify-center gap-2 z-10"
            disabled={!primaryVariant || primaryVariant.stockStatus === 'out_of_stock'}
          >
            <ShoppingBag className="h-4 w-4" />
            {!primaryVariant || primaryVariant.stockStatus === 'out_of_stock' ? 'SOLD OUT' : 'ADD TO BAG'}
          </button>
        </div>

        {/* Product Info */}
        <div className="p-5 space-y-3">
          {/* Color Variants */}
          {product.variants && product.variants.length > 0 && (
            <div className="flex gap-2">
              {Array.from(new Set(product.variants.map(v => v.color))).slice(0, 5).map((color, index) => (
                <div
                  key={index}
                  className="w-4 h-4 rounded-full border-2 border-border transition-transform hover:scale-110"
                  style={{
                    backgroundColor: product.variants.find(v => v.color === color)?.colorCode
                  }}
                  title={color}
                />
              ))}
              {Array.from(new Set(product.variants.map(v => v.color))).length > 5 && (
                <span className="text-xs text-muted-foreground font-medium">+{Array.from(new Set(product.variants.map(v => v.color))).length - 5}</span>
              )}
            </div>
          )}

          {/* Product Name */}
          <h3 className="font-semibold text-base line-clamp-2 group-hover:text-accent transition-colors duration-300">
            {product.name}
          </h3>

          {/* Short Description */}
          <p className="text-sm text-muted-foreground line-clamp-1">
            {product.description || product.baseGarment?.fitType}
          </p>

          {/* Price */}
          <div className="flex items-center gap-3">
            <span className="text-price text-lg">₹{(primaryVariant?.price ?? 0).toLocaleString()}</span>
            {hasDiscount && (
              <span className="text-price-compare">
                ₹{primaryVariant.compareAtPrice?.toLocaleString()}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}

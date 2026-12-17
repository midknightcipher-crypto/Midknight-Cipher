'use client'

import { ProductCard } from '@/components/product/product-card'
import { EmptyWishlist } from '@/components/ui/empty-state'
import { useWishlist } from '@/hooks/use-wishlist'
import { useProducts } from '@/hooks/use-products'
import { Loader2 } from 'lucide-react'

export default function WishlistPage() {
  const { data: wishlist, isLoading } = useWishlist()
  const productIds = wishlist?.map((item) => item.product_id) || []
  const { data: products = [] } = useProducts()

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader2 className="animate-spin h-8 w-8" />
      </div>
    )
  }

  const wishlistProducts = products.filter((p) => productIds.includes(p.id))

  return (
    <div className="section">
      <div className="container-custom">
        <div className="mb-8">
          <h1 className="text-heading mb-2">My Wishlist</h1>
          <p className="text-body">Items you&apos;ve saved for later</p>
        </div>

        {wishlistProducts.length === 0 ? (
          <EmptyWishlist />
        ) : (
          <div className="grid-products">
            {wishlistProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

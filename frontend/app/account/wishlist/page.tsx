import { ProductCard } from '@/components/product/product-card'
import { EmptyWishlist } from '@/components/ui/empty-state'
import { mockProducts } from '@/data/mock-products'

export default function WishlistPage() {
  // Mock wishlist - in real app this would come from backend
  const wishlistProducts = mockProducts.slice(0, 3)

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

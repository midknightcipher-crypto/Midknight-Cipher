'use client';

import { useWishlist } from '@/hooks/use-wishlist';
import { useWishlistStore } from '@/stores/wishlist-store';
import { useProducts } from '@/hooks/use-products';
import { ProductCard } from '@/components/product/product-card';
import { Loader2 } from 'lucide-react';

export default function WishlistPage() {
  const { data: wishlist, isLoading } = useWishlist();
  const wishlistStore = useWishlistStore();
  const productIds = wishlist?.map((item) => item.product_id) || [];

  const { data: products, isLoading: productsLoading } = useProducts({
    ids: productIds,
  });

  if (isLoading || productsLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader2 className="animate-spin h-8 w-8" />
      </div>
    );
  }

  const wishlistProducts = products?.items?.filter((p: any) =>
    wishlistStore.isInWishlist(p.id)
  ) || [];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">My Wishlist</h1>

      {wishlistProducts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 mb-4">Your wishlist is empty</p>
          <a href="/shop" className="text-blue-600 hover:underline">
            Continue Shopping
          </a>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlistProducts.map((product: any) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

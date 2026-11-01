'use client'

import { useProductBySlug } from '@/hooks/use-products'
import { useParams } from 'next/navigation'
import { ProductReviews } from '@/components/product/product-reviews'

export default function ProductDetailPage() {
  const params = useParams()
  const { data: product, isLoading, error } = useProductBySlug(params.slug as string)

  if (isLoading) return <div className="container-custom py-20">Loading...</div>
  if (error) return <div className="container-custom py-20">Error loading product</div>
  if (!product) return <div className="container-custom py-20">Product not found</div>

  return (
    <div className="container-custom py-20">
      <div className="grid md:grid-cols-2 gap-12">
        <div className="space-y-4">
          {product.images.map((image) => (
            <img
              key={image.id}
              src={image.image_url}
              alt={image.alt_text || product.name}
              className="w-full rounded-lg"
            />
          ))}
        </div>

        <div>
          <h1 className="text-heading mb-4">{product.name}</h1>
          <p className="text-2xl mb-6">₹{parseFloat(product.variants[0]?.price || 0).toLocaleString()}</p>
          <p className="text-body mb-8">{product.description}</p>

          <div className="space-y-4">
            <h3 className="font-semibold">Variants</h3>
            {product.variants.map((variant) => (
              <div key={variant.id} className="flex items-center justify-between p-4 border border-border rounded">
                <span>{variant.color} - {variant.size}</span>
                <span>₹{parseFloat(variant.price).toLocaleString()}</span>
              </div>
            ))}
          </div>

          <button className="w-full py-4 bg-accent text-white font-semibold rounded mt-8 hover:bg-accent/90 transition-colors">
            Add to Cart
          </button>
        </div>
      </div>

      <ProductReviews productId={product.id} />
    </div>
  )
}

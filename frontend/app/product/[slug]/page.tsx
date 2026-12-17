'use client'

import { useProductBySlug } from '@/hooks/use-products'
import { useParams } from 'next/navigation'
import { ProductReviews } from '@/components/product/product-reviews'
import { useEffect, useState } from 'react'
import Image from 'next/image'

export default function ProductDetailPage() {
  const params = useParams()
  const { data: product, isLoading, error } = useProductBySlug(params.slug as string)
  const [selectedVariant, setSelectedVariant] = useState<any>(null)

  // Save to recently viewed
  useEffect(() => {
    if (product) {
      const stored = localStorage.getItem('recentlyViewed')
      const recentlyViewed = stored ? JSON.parse(stored) : []
      const updated = [product.id, ...recentlyViewed.filter((id: string) => id !== product.id)].slice(0, 10)
      localStorage.setItem('recentlyViewed', JSON.stringify(updated))
    }
  }, [product])

  useEffect(() => {
    if (product && product.variants.length > 0) {
      setSelectedVariant(product.variants[0])
    }
  }, [product])

  if (isLoading) return <div className="container-custom py-20">Loading...</div>
  if (error) return <div className="container-custom py-20">Error loading product</div>
  if (!product) return <div className="container-custom py-20">Product not found</div>

  const handleAddToCart = () => {
    if (selectedVariant) {
      // TODO: Implement cart functionality
      console.log('Adding to cart:', { productId: product.id, variantId: selectedVariant.id })
    }
  }

  return (
    <div className="container-custom py-20">
      <div className="grid md:grid-cols-2 gap-12">
        <div className="space-y-4">
          {product.images.map((image) => (
            <Image
              key={image.id}
              src={image.imageUrl}
              alt={image.altText || product.name}
              width={600}
              height={600}
              className="w-full rounded-lg"
            />
          ))}
        </div>

        <div>
          <h1 className="text-heading mb-4">{product.name}</h1>
          <p className="text-2xl mb-6">₹{Number(selectedVariant?.price || product.variants[0]?.price || 0).toLocaleString()}</p>
          <p className="text-body mb-8">{product.description}</p>

          <div className="space-y-4 mb-8">
            <h3 className="font-semibold">Select Variant</h3>
            <div className="space-y-2">
              {product.variants.map((variant) => (
                <button
                  key={variant.id}
                  onClick={() => setSelectedVariant(variant)}
                  className={`w-full flex items-center justify-between p-4 border rounded transition-colors ${
                    selectedVariant?.id === variant.id
                      ? 'border-accent bg-accent/10'
                      : 'border-border hover:border-accent'
                  }`}
                >
                  <span>{variant.color} - {variant.size}</span>
                  <span>₹{Number(variant.price).toLocaleString()}</span>
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            className="w-full py-4 bg-accent text-white font-semibold rounded hover:bg-accent/90 transition-colors"
          >
            Add to Cart
          </button>
        </div>
      </div>

      <ProductReviews productId={product.id} />
    </div>
  )
}

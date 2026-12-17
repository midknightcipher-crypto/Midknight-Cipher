'use client'

import { useProducts } from '@/hooks/use-products'
import { ProductCard } from '@/components/product/product-card'
import { useState } from 'react'
import Image from 'next/image'

export default function ShopPage() {
  const [search, setSearch] = useState('')
  const { data: products, isLoading, error } = useProducts({ search })

  if (isLoading) return <div className="container-custom py-20">Loading...</div>
  if (error) return <div className="container-custom py-20">Error loading products</div>

  return (
    <>
      {/* Hero Section */}
      <div className="relative h-[50vh] min-h-[400px] bg-muted">
        <Image
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&q=80"
          alt="Shop"
          width={1920}
          height={400}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white max-w-2xl px-4">
            <h1 className="text-display mb-4">SHOP ALL</h1>
            <p className="text-xl md:text-2xl font-light">Discover our complete collection of modern streetwear</p>
          </div>
        </div>
      </div>

      <div className="container-custom py-20">
        <div className="mb-12">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full max-w-md px-4 py-3 border border-border bg-card rounded-lg focus:outline-none focus:border-accent"
          />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          {products?.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {products?.length === 0 && (
          <div className="text-center py-20">
            <p className="text-body">No products found</p>
          </div>
        )}
      </div>
    </>
  )
}

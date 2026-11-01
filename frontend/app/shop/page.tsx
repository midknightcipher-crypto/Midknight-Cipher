'use client'

import { useProducts } from '@/hooks/use-products'
import { ProductCard } from '@/components/product/product-card'
import { useState } from 'react'

export default function ShopPage() {
  const [search, setSearch] = useState('')
  const { data: products, isLoading, error } = useProducts({ search })

  if (isLoading) return <div className="container-custom py-20">Loading...</div>
  if (error) return <div className="container-custom py-20">Error loading products</div>

  return (
    <div className="container-custom py-20">
      <div className="mb-12">
        <h1 className="text-heading mb-4">Shop All</h1>
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-md px-4 py-3 border border-border bg-surface rounded-lg focus:outline-none focus:border-accent"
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
  )
}

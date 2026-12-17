'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { ProductCard } from '@/components/product/product-card'
import { EmptySearch } from '@/components/ui/empty-state'
import { useProducts } from '@/hooks/use-products'
import Image from 'next/image'

export const dynamic = 'force-dynamic'

function SearchContent() {
  const searchParams = useSearchParams()
  const [query, setQuery] = useState('')
  const [recentSearches, setRecentSearches] = useState<string[]>(['oversized tee', 'hoodie', 'winter'])
  const [suggestedSearches] = useState<string[]>(['graphic t-shirts', 'oversized', 'hoodies', 'winter collection', 'new drop'])

  const { data: products = [], isLoading } = useProducts({
    search: query || undefined,
    limit: query ? 50 : 4,
  })

  // Get query from URL on mount
  useEffect(() => {
    const searchQuery = searchParams.get('q')
    if (searchQuery) {
      setQuery(searchQuery)
    }
  }, [searchParams])

  const handleRecentSearchClick = (search: string) => {
    setQuery(search)
  }

  const clearRecentSearches = () => {
    setRecentSearches([])
  }

  return (
    <>
      {/* Hero Section */}
      <div className="relative h-[40vh] min-h-[300px] bg-muted">
        <Image
          src="https://images.unsplash.com/photo-1550263112-589fbc918884?w=1920&q=80"
          alt="Search"
          width={1920}
          height={300}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white max-w-2xl px-4">
            <h1 className="text-display mb-4">SEARCH</h1>
            <p className="text-xl md:text-2xl font-light">Find exactly what you&apos;re looking for</p>
          </div>
        </div>
      </div>

      <div className="section">
        <div className="container-custom">
        {/* Search Results */}
        {query ? (
          <div>
            {isLoading ? (
              <p className="text-body">Searching...</p>
            ) : (
              <>
                <p className="text-body mb-6">
                  {products.length} {products.length === 1 ? 'result' : 'results'} for &quot;{query}&quot;
                </p>

                {products.length > 0 ? (
                  <div className="grid-products">
                    {products.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                ) : (
                  <EmptySearch />
                )}
              </>
            )}
          </div>
        ) : (
          <div className="space-y-8">
            {/* Recent Searches */}
            {recentSearches.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold">Recent Searches</h2>
                  <button
                    onClick={clearRecentSearches}
                    className="text-sm text-muted-foreground hover:text-foreground"
                  >
                    Clear
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {recentSearches.map((search) => (
                    <button
                      key={search}
                      onClick={() => handleRecentSearchClick(search)}
                      className="px-4 py-2 bg-card border border-border rounded-sm hover:border-accent transition-colors text-sm"
                    >
                      {search}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Suggested Searches */}
            <div>
              <h2 className="text-lg font-semibold mb-4">Popular Searches</h2>
              <div className="flex flex-wrap gap-2">
                {suggestedSearches.map((search) => (
                  <button
                    key={search}
                    onClick={() => handleRecentSearchClick(search)}
                    className="px-4 py-2 bg-card border border-border rounded-sm hover:border-accent transition-colors text-sm"
                  >
                    {search}
                  </button>
                ))}
              </div>
            </div>

            {/* Popular Products */}
            <div>
              <h2 className="text-lg font-semibold mb-4">Popular Products</h2>
              <div className="grid-products">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
    </>
  )
}

export default function SearchPage() {
  return (
    <Suspense fallback={
      <div className="section">
        <div className="container-custom py-20 text-center">
          <p>Loading...</p>
        </div>
      </div>
    }>
      <SearchContent />
    </Suspense>
  )
}

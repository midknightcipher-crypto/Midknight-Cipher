'use client'

import { useState } from 'react'
import { Search as SearchIcon, X } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { ProductCard } from '@/components/product/product-card'
import { EmptySearch } from '@/components/ui/empty-state'
import { mockProducts } from '@/data/mock-products'

export default function SearchPage() {
  const [query, setQuery] = useState('')
  const [recentSearches, setRecentSearches] = useState<string[]>(['oversized tee', 'hoodie', 'winter'])
  const [suggestedSearches] = useState<string[]>(['graphic t-shirts', 'oversized', 'hoodies', 'winter collection', 'new drop'])

  const filteredProducts = mockProducts.filter(product =>
    product.name.toLowerCase().includes(query.toLowerCase()) ||
    product.description?.toLowerCase().includes(query.toLowerCase())
  )

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    // Add to recent searches
    if (query && !recentSearches.includes(query)) {
      setRecentSearches([query, ...recentSearches.slice(0, 4)])
    }
  }

  const handleRecentSearchClick = (search: string) => {
    setQuery(search)
  }

  const clearRecentSearches = () => {
    setRecentSearches([])
  }

  return (
    <div className="section">
      <div className="container-custom">
        {/* Search Header */}
        <div className="mb-8">
          <h1 className="text-heading mb-4">Search</h1>
          <form onSubmit={handleSearch} className="relative">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search products, collections, designs..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-10 pr-10 h-12 text-base"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2"
              >
                <X className="h-5 w-5 text-muted-foreground" />
              </button>
            )}
          </form>
        </div>

        {/* Search Results */}
        {query ? (
          <div>
            <p className="text-body mb-6">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'result' : 'results'} for &quot;{query}&quot;
            </p>

            {filteredProducts.length > 0 ? (
              <div className="grid-products">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <EmptySearch />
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
                {mockProducts.slice(0, 4).map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

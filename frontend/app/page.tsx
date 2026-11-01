'use client'

import { Hero } from '@/components/home/hero'
import { FeaturedProducts } from '@/components/home/featured-products'
import { EditorialSection } from '@/components/home/editorial-section'
import { useFeaturedProducts, useNewArrivals, useBestsellers } from '@/hooks/use-products'
import { brand } from '@/config/brand'

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <Hero />

      {/* New Drop - Drop 001 */}
      <NewArrivalsSection />

      {/* Editorial: Night Archive */}
      <EditorialSection
        title="NIGHT ARCHIVE"
        description="A journey through darkness and design. The pieces that started it all, reimagined for the present moment."
        ctaText="EXPLORE ARCHIVE"
        ctaLink="/collections/new-drop"
      />

      {/* Best Sellers */}
      <BestsellersSection />

      {/* Editorial: Built After Dark */}
      <EditorialSection
        title="BUILT AFTER DARK"
        description="Designed for those who move differently. Premium streetwear crafted for the night."
        ctaText="SHOP THE COLLECTION"
        ctaLink="/shop"
        reverse
      />

      {/* Featured Products */}
      <FeaturedSection />
    </main>
  )
}

function NewArrivalsSection() {
  const { data: products, isLoading, error } = useNewArrivals(6)

  if (isLoading) return <div>Loading...</div>
  if (error) return <div>Error loading products</div>
  if (!products || products.length === 0) return null

  return (
    <FeaturedProducts
      title="DROP 001"
      subtitle="Limited edition pieces that define the season. Available while stocks last."
      products={products}
      viewAllLink="/collections/new-drop"
    />
  )
}

function BestsellersSection() {
  const { data: products, isLoading, error } = useBestsellers(6)

  if (isLoading) return <div>Loading...</div>
  if (error) return <div>Error loading products</div>
  if (!products || products.length === 0) return null

  return (
    <FeaturedProducts
      title="BESTSELLERS"
      subtitle="The pieces everyone's wearing. Timeless designs that never go out of style."
      products={products}
      viewAllLink="/collections/bestsellers"
    />
  )
}

function FeaturedSection() {
  const { data: products, isLoading, error } = useFeaturedProducts(6)

  if (isLoading) return <div>Loading...</div>
  if (error) return <div>Error loading products</div>
  if (!products || products.length === 0) return null

  return (
    <FeaturedProducts
      title="FEATURED"
      subtitle="Our curated selection of standout pieces."
      products={products}
      viewAllLink="/shop"
    />
  )
}

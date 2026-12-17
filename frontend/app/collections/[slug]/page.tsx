'use client'

import { useCollectionBySlug } from '@/hooks/use-collections'
import { useParams } from 'next/navigation'
import Image from 'next/image'

export default function CollectionPage() {
  const params = useParams()
  const { data: collection, isLoading, error } = useCollectionBySlug(params.slug as string)

  if (isLoading) return <div className="container-custom py-20">Loading...</div>
  if (error) return <div className="container-custom py-20">Error loading collection</div>
  if (!collection) return <div className="container-custom py-20">Collection not found</div>

  return (
    <>
      {/* Hero Section */}
      <div className="relative h-[50vh] min-h-[400px] bg-muted">
        <Image
          src="https://images.unsplash.com/photo-1520256862855-39db508080b6?w=1920&q=80"
          alt={collection.name}
          width={1920}
          height={400}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white max-w-2xl px-4">
            <h1 className="text-display mb-4">{collection.name}</h1>
            <p className="text-xl md:text-2xl font-light">{collection.description}</p>
          </div>
        </div>
      </div>

      <div className="container-custom py-20">
        <p className="text-muted">Collection products would be displayed here</p>
      </div>
    </>
  )
}

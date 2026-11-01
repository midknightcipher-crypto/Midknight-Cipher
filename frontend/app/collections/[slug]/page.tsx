'use client'

import { useCollectionBySlug } from '@/hooks/use-collections'
import { useParams } from 'next/navigation'

export default function CollectionPage() {
  const params = useParams()
  const { data: collection, isLoading, error } = useCollectionBySlug(params.slug as string)

  if (isLoading) return <div className="container-custom py-20">Loading...</div>
  if (error) return <div className="container-custom py-20">Error loading collection</div>
  if (!collection) return <div className="container-custom py-20">Collection not found</div>

  return (
    <div className="container-custom py-20">
      <h1 className="text-heading mb-4">{collection.name}</h1>
      <p className="text-body mb-12">{collection.description}</p>
      <p className="text-muted">Collection products would be displayed here</p>
    </div>
  )
}

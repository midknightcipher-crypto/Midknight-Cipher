import { useQuery } from '@tanstack/react-query'
import { collectionsApi, type Collection } from '@/lib/api/catalog'

export const useCollections = (params?: { is_active?: boolean; skip?: number; limit?: number }) => {
  return useQuery({
    queryKey: ['collections', params],
    queryFn: () => collectionsApi.list(params),
  })
}

export const useCollection = (id: string) => {
  return useQuery({
    queryKey: ['collection', id],
    queryFn: () => collectionsApi.getById(id),
    enabled: !!id,
  })
}

export const useCollectionBySlug = (slug: string) => {
  return useQuery({
    queryKey: ['collection', slug],
    queryFn: () => collectionsApi.getBySlug(slug),
    enabled: !!slug,
  })
}

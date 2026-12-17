import { publicApiClient } from '../client'

export interface Collection {
  id: string
  name: string
  slug: string
  description: string | null
  sort_order: number
  is_active: boolean
  created_at: string
  updated_at: string
}

export const collectionsApi = {
  list: async (params?: { is_active?: boolean; skip?: number; limit?: number }) => {
    const response = await publicApiClient.get<Collection[]>('/api/v1/catalog/collections', { params })
    return response.data
  },

  getById: async (id: string) => {
    const response = await publicApiClient.get<Collection>(`/api/v1/catalog/collections/${id}`)
    return response.data
  },

  getBySlug: async (slug: string) => {
    const response = await publicApiClient.get<Collection>(`/api/v1/catalog/collections/slug/${slug}`)
    return response.data
  },
}

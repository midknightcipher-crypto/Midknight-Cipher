import { publicApiClient } from '../client'

export interface Category {
  id: string
  name: string
  slug: string
  description: string | null
  parent_id: string | null
  sort_order: number
  is_active: boolean
  created_at: string
  updated_at: string
}

export const categoriesApi = {
  list: async (params?: { is_active?: boolean; skip?: number; limit?: number }) => {
    const response = await publicApiClient.get<Category[]>('/api/v1/catalog/categories', { params })
    return response.data
  },

  getById: async (id: string) => {
    const response = await publicApiClient.get<Category>(`/api/v1/catalog/categories/${id}`)
    return response.data
  },

  getBySlug: async (slug: string) => {
    const response = await publicApiClient.get<Category>(`/api/v1/catalog/categories/slug/${slug}`)
    return response.data
  },
}

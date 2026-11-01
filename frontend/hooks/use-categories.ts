import { useQuery } from '@tanstack/react-query'
import { categoriesApi, type Category } from '@/lib/api/catalog'

export const useCategories = (params?: { is_active?: boolean; skip?: number; limit?: number }) => {
  return useQuery({
    queryKey: ['categories', params],
    queryFn: () => categoriesApi.list(params),
  })
}

export const useCategory = (id: string) => {
  return useQuery({
    queryKey: ['category', id],
    queryFn: () => categoriesApi.getById(id),
    enabled: !!id,
  })
}

export const useCategoryBySlug = (slug: string) => {
  return useQuery({
    queryKey: ['category', slug],
    queryFn: () => categoriesApi.getBySlug(slug),
    enabled: !!slug,
  })
}

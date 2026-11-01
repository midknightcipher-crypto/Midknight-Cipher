import { useQuery } from '@tanstack/react-query'
import { productsApi, type Product, type ProductDetail, type ProductListParams } from '@/lib/api/catalog'

export const useProducts = (params?: ProductListParams) => {
  return useQuery({
    queryKey: ['products', params],
    queryFn: () => productsApi.list(params),
  })
}

export const useProduct = (id: string) => {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => productsApi.getById(id),
    enabled: !!id,
  })
}

export const useProductBySlug = (slug: string) => {
  return useQuery({
    queryKey: ['product', slug],
    queryFn: () => productsApi.getBySlug(slug),
    enabled: !!slug,
  })
}

export const useFeaturedProducts = (limit: number = 10) => {
  return useQuery({
    queryKey: ['products', 'featured', limit],
    queryFn: () => productsApi.getFeatured(limit),
  })
}

export const useNewArrivals = (limit: number = 10) => {
  return useQuery({
    queryKey: ['products', 'new-arrivals', limit],
    queryFn: () => productsApi.getNewArrivals(limit),
  })
}

export const useBestsellers = (limit: number = 10) => {
  return useQuery({
    queryKey: ['products', 'bestsellers', limit],
    queryFn: () => productsApi.getBestsellers(limit),
  })
}

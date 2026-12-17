import { publicApiClient } from '../client'
import type { Product as UiProduct, ProductImage as UiProductImage, ProductVariant as UiProductVariant, Size, StockStatus } from '@/types'

export interface ProductVariant {
  id: string
  product_id: string
  sku: string
  color: string
  color_code: string | null
  size: string
  price: number
  compare_at_price: number | null
  weight: number | null
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface ProductImage {
  id: string
  product_id: string
  image_url: string
  alt_text: string | null
  sort_order: number
  is_primary: boolean
  created_at: string
  updated_at: string
}

export interface Product {
  id: string
  name: string
  slug: string
  description: string | null
  category_id: string
  base_garment_id: string | null
  design_id: string | null
  is_active: boolean
  is_featured: boolean
  is_new: boolean
  is_bestseller: boolean
  is_limited: boolean
  seo_title: string | null
  seo_description: string | null
  created_at: string
  updated_at: string
}

export interface ProductDetail extends Product {
  variants: ProductVariant[]
  images: ProductImage[]
}

const toUiVariant = (v: ProductVariant): UiProductVariant => ({
  id: v.id,
  productId: v.product_id,
  sku: v.sku,
  color: v.color,
  colorCode: v.color_code ?? undefined,
  size: v.size as Size,
  price: Number(v.price),
  compareAtPrice: v.compare_at_price != null ? Number(v.compare_at_price) : undefined,
  weight: v.weight ?? undefined,
  isActive: v.is_active,
  stockStatus: 'in_stock' as StockStatus,
})

const toUiImage = (img: ProductImage): UiProductImage => ({
  id: img.id,
  productId: img.product_id,
  imageUrl: img.image_url,
  altText: img.alt_text ?? '',
  sortOrder: img.sort_order,
  isPrimary: img.is_primary,
})

export const toUiProduct = (p: ProductDetail): UiProduct => ({
  id: p.id,
  name: p.name,
  slug: p.slug,
  description: p.description ?? undefined,
  categoryId: p.category_id,
  baseGarmentId: p.base_garment_id ?? undefined,
  designId: p.design_id ?? undefined,
  isActive: p.is_active,
  isFeatured: p.is_featured,
  isNew: p.is_new,
  isBestseller: p.is_bestseller,
  isLimited: p.is_limited,
  seoTitle: p.seo_title ?? undefined,
  seoDescription: p.seo_description ?? undefined,
  createdAt: p.created_at,
  updatedAt: p.updated_at,
  images: (p.images ?? []).map(toUiImage),
  variants: (p.variants ?? []).map(toUiVariant),
})

export interface ProductListParams {
  category_id?: string
  is_active?: boolean
  is_featured?: boolean
  is_new?: boolean
  is_bestseller?: boolean
  is_limited?: boolean
  search?: string
  skip?: number
  limit?: number
}

export const productsApi = {
  list: async (params?: ProductListParams): Promise<UiProduct[]> => {
    const response = await publicApiClient.get<ProductDetail[]>('/api/v1/catalog/products', { params })
    return response.data.map(toUiProduct)
  },

  getById: async (id: string): Promise<UiProduct> => {
    const response = await publicApiClient.get<ProductDetail>(`/api/v1/catalog/products/${id}`)
    return toUiProduct(response.data)
  },

  getBySlug: async (slug: string): Promise<UiProduct> => {
    const response = await publicApiClient.get<ProductDetail>(`/api/v1/catalog/products/slug/${slug}`)
    return toUiProduct(response.data)
  },

  getFeatured: async (limit: number = 10): Promise<UiProduct[]> => {
    const response = await publicApiClient.get<ProductDetail[]>('/api/v1/catalog/products/featured', { params: { limit } })
    return response.data.map(toUiProduct)
  },

  getNewArrivals: async (limit: number = 10): Promise<UiProduct[]> => {
    const response = await publicApiClient.get<ProductDetail[]>('/api/v1/catalog/products/new-arrivals', { params: { limit } })
    return response.data.map(toUiProduct)
  },

  getBestsellers: async (limit: number = 10): Promise<UiProduct[]> => {
    const response = await publicApiClient.get<ProductDetail[]>('/api/v1/catalog/products/bestsellers', { params: { limit } })
    return response.data.map(toUiProduct)
  },
}

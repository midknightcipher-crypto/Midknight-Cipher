// Product-related type definitions

export type ProductStatus = 'active' | 'inactive' | 'draft'
export type FitType = 'oversized' | 'relaxed' | 'regular' | 'slim'
export type PrintMethod = 'dtf' | 'screen_print' | 'embroidery' | 'all_over'
export type PrintLocation = 'front' | 'back' | 'sleeve' | 'all_over'
export type Size = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL'
export type StockStatus = 'in_stock' | 'low_stock' | 'out_of_stock'

export interface ProductImage {
  id: string
  productId: string
  variantId?: string
  imageUrl: string
  altText: string
  sortOrder: number
  isPrimary: boolean
}

export interface ProductVideo {
  id: string
  productId: string
  videoUrl: string
  thumbnailUrl?: string
  altText?: string
  sortOrder: number
}

export interface BaseGarment {
  id: string
  name: string
  description?: string
  materialId?: string
  gsm?: number
  fitType?: FitType
  garmentType: string
  supplier?: string
  careInstructions?: string
}

export interface Design {
  id: string
  name: string
  slug: string
  description?: string
  artworkUrl?: string
  currentVersion?: string
  designer?: string
  copyrightOwner?: string
  licenseType?: string
  status: string
}

export interface ProductVariant {
  id: string
  productId: string
  sku: string
  color: string
  colorCode?: string
  size: Size
  price: number
  compareAtPrice?: number
  weight?: number
  barcode?: string
  isActive: boolean
  stockStatus: StockStatus
  availableQuantity?: number
}

export interface Product {
  id: string
  name: string
  slug: string
  description?: string
  categoryId?: string
  baseGarmentId?: string
  isActive: boolean
  isFeatured: boolean
  isNew: boolean
  isBestseller: boolean
  isLimited: boolean
  designId?: string
  seoTitle?: string
  seoDescription?: string
  createdAt: string
  updatedAt: string
  images: ProductImage[]
  videos?: ProductVideo[]
  variants: ProductVariant[]
  baseGarment?: BaseGarment
  design?: Design
  category?: Category
}

export interface Category {
  id: string
  name: string
  slug: string
  description?: string
  parentId?: string
  imageUrl?: string
  icon?: string
  sortOrder: number
  isActive: boolean
  seoTitle?: string
  seoDescription?: string
}

export interface Collection {
  id: string
  name: string
  slug: string
  description?: string
  heroImageUrl?: string
  bannerImageUrl?: string
  startDate?: string
  endDate?: string
  isActive: boolean
  isFeatured: boolean
  sortOrder: number
  seoTitle?: string
  seoDescription?: string
}

export interface SizeGuide {
  id: string
  name: string
  garmentType?: string
  description?: string
  measurements: SizeMeasurement[]
}

export interface SizeMeasurement {
  size: Size
  chest?: number
  length?: number
  shoulder?: number
  sleeve?: number
  recommendedFit?: string
}

export interface ProductFilter {
  category?: string
  collection?: string
  color?: string[]
  size?: Size[]
  fit?: FitType[]
  priceMin?: number
  priceMax?: number
  availability?: StockStatus
  isNew?: boolean
  isFeatured?: boolean
  isBestseller?: boolean
  isLimited?: boolean
}

export type SortOption = 'featured' | 'newest' | 'best_selling' | 'price_low' | 'price_high'

export interface ProductSearchParams {
  query?: string
  filters?: ProductFilter
  sort?: SortOption
  page?: number
  limit?: number
}

// Mock product data for development
// These are placeholder products for frontend development
// They will be replaced with real products from the backend

import { Product, ProductVariant, ProductImage, Category, Collection, BaseGarment } from '@/types/products'

export const mockCategories: Category[] = [
  {
    id: 'cat-1',
    name: 'T-Shirts',
    slug: 'tshirts',
    description: 'Premium graphic tees with original designs',
    sortOrder: 1,
    isActive: true,
  },
  {
    id: 'cat-2',
    name: 'Hoodies',
    slug: 'hoodies',
    description: 'Premium fleece hoodies for winter layering',
    sortOrder: 2,
    isActive: true,
  },
  {
    id: 'cat-3',
    name: 'Jackets',
    slug: 'jackets',
    description: 'Outerwear for every occasion',
    sortOrder: 3,
    isActive: true,
  },
  {
    id: 'cat-4',
    name: 'Jeans',
    slug: 'jeans',
    description: 'Classic denim with modern fits',
    sortOrder: 4,
    isActive: true,
  },
  {
    id: 'cat-5',
    name: 'Sweatshirts',
    slug: 'sweatshirts',
    description: 'Comfortable sweatshirts for casual wear',
    sortOrder: 5,
    isActive: true,
  },
]

export const mockCollections: Collection[] = [
  {
    id: 'col-1',
    name: 'DROP 001',
    slug: 'new-drop',
    description: 'The first collection. Enter the night.',
    isActive: true,
    isFeatured: true,
    sortOrder: 1,
  },
  {
    id: 'col-2',
    name: 'WINTER SYSTEM',
    slug: 'winter-system',
    description: 'Layer after dark.',
    isActive: true,
    isFeatured: true,
    sortOrder: 2,
  },
  {
    id: 'col-3',
    name: 'AFTER DARK',
    slug: 'after-dark',
    description: 'Graphic designs that speak after sunset.',
    isActive: true,
    isFeatured: false,
    sortOrder: 3,
  },
  {
    id: 'col-4',
    name: 'BEST SELLERS',
    slug: 'best-sellers',
    description: 'The pieces everyone wears.',
    isActive: true,
    isFeatured: false,
    sortOrder: 4,
  },
]

const createMockVariants = (productId: string, basePrice: number, fitType: 'oversized' | 'relaxed' | 'regular' = 'oversized'): ProductVariant[] => {
  const colors = ['Black', 'White', 'Burgundy', 'Charcoal']
  const sizes: Array<'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL'> = ['XS', 'S', 'M', 'L', 'XL', 'XXL']

  return colors.flatMap((color, colorIndex) =>
    sizes.map((size, sizeIndex) => ({
      id: `var-${productId}-${colorIndex}-${sizeIndex}`,
      productId,
      sku: `MC-${productId.substring(0, 4).toUpperCase()}-${color.substring(0, 3).toUpperCase()}-${size}`,
      color,
      colorCode: color === 'Black' ? '#000000' : color === 'White' ? '#FFFFFF' : color === 'Burgundy' ? '#8B2635' : '#36454F',
      size,
      price: basePrice,
      compareAtPrice: basePrice * 1.2,
      weight: fitType === 'oversized' ? 240 : fitType === 'relaxed' ? 220 : 200,
      isActive: true,
      stockStatus: size === 'L' ? 'in_stock' : size === 'M' ? 'in_stock' : 'low_stock',
      availableQuantity: size === 'L' ? 50 : size === 'M' ? 30 : 10,
    }))
  )
}

const createMockImages = (productId: string): ProductImage[] => {
  const tshirtImages = [
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1622445275576-721325763afe?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1618519764620-7403abdbdfe9?w=600&h=800&fit=crop',
  ]
  const hoodieImages = [
    'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=800&fit=crop',
  ]
  const images = productId.includes('hoodie') ? hoodieImages : tshirtImages
  return [
    {
      id: `img-${productId}-1`,
      productId,
      imageUrl: images[0],
      altText: `Product ${productId} front view`,
      sortOrder: 0,
      isPrimary: true,
    },
    {
      id: `img-${productId}-2`,
      productId,
      imageUrl: images[1],
      altText: `Product ${productId} back view`,
      sortOrder: 1,
      isPrimary: false,
    },
    {
      id: `img-${productId}-3`,
      productId,
      imageUrl: images[2],
      altText: `Product ${productId} detail view`,
      sortOrder: 2,
      isPrimary: false,
    },
  ]
}

const createMockBaseGarment = (productId: string, fitType: 'oversized' | 'relaxed' | 'regular' = 'oversized', gsm: number = 240): BaseGarment => {
  return {
    id: `garment-${productId}`,
    name: `Base Garment ${productId}`,
    fitType,
    gsm,
    garmentType: 'T-Shirt',
    careInstructions: 'Machine wash cold, inside out. Tumble dry low. Do not bleach. Cool iron if needed.',
  }
}

export const mockProducts: Product[] = [
  {
    id: 'prod-1',
    name: 'Cipher Oversized Tee',
    slug: 'cipher-oversized-tee',
    description: 'Premium 240 GSM cotton oversized t-shirt with bold graphic print. Features our signature cipher artwork on the back with minimal branding on the front.',
    categoryId: 'cat-1',
    baseGarmentId: 'garment-1',
    isActive: true,
    isFeatured: true,
    isNew: true,
    isBestseller: false,
    isLimited: false,
    designId: 'design-1',
    seoTitle: 'Cipher Oversized Tee - Midknight Cipher',
    seoDescription: 'Premium oversized t-shirt with bold graphic print. 240 GSM cotton.',
    createdAt: '2026-09-01T00:00:00Z',
    updatedAt: '2026-09-01T00:00:00Z',
    images: createMockImages('prod-1'),
    variants: createMockVariants('prod-1', 899, 'oversized'),
    baseGarment: createMockBaseGarment('prod-1', 'oversized', 240),
  },
  {
    id: 'prod-2',
    name: 'Night Signal Tee',
    slug: 'night-signal-tee',
    description: 'Dark aesthetic meets premium comfort. This relaxed-fit tee features our Night Signal artwork, perfect for late-night vibes.',
    categoryId: 'cat-1',
    baseGarmentId: 'garment-2',
    isActive: true,
    isFeatured: true,
    isNew: true,
    isBestseller: false,
    isLimited: false,
    designId: 'design-2',
    seoTitle: 'Night Signal Tee - Midknight Cipher',
    seoDescription: 'Dark aesthetic graphic tee with premium cotton. Relaxed fit.',
    createdAt: '2026-09-01T00:00:00Z',
    updatedAt: '2026-09-01T00:00:00Z',
    images: createMockImages('prod-2'),
    variants: createMockVariants('prod-2', 899, 'relaxed'),
    baseGarment: createMockBaseGarment('prod-2', 'relaxed', 220),
  },
  {
    id: 'prod-3',
    name: 'After Dark Graphic Tee',
    slug: 'after-dark-graphic-tee',
    description: 'Where the night meets tomorrow. Our After Dark collection celebrates contemporary Indian streetwear with modern aesthetics.',
    categoryId: 'cat-1',
    baseGarmentId: 'garment-3',
    isActive: true,
    isFeatured: true,
    isNew: false,
    isBestseller: true,
    isLimited: false,
    designId: 'design-3',
    seoTitle: 'After Dark Graphic Tee - Midknight Cipher',
    seoDescription: 'Contemporary Indian streetwear. Premium graphic tee.',
    createdAt: '2026-08-15T00:00:00Z',
    updatedAt: '2026-08-15T00:00:00Z',
    images: createMockImages('prod-3'),
    variants: createMockVariants('prod-3', 899, 'regular'),
    baseGarment: createMockBaseGarment('prod-3', 'regular', 200),
  },
  {
    id: 'prod-4',
    name: 'MC Heavyweight Tee',
    slug: 'mc-heavyweight-tee',
    description: 'The essential everyday tee. 280 GSM heavyweight cotton with minimal branding. Built to last.',
    categoryId: 'cat-1',
    baseGarmentId: 'garment-4',
    isActive: true,
    isFeatured: false,
    isNew: false,
    isBestseller: true,
    isLimited: false,
    seoTitle: 'MC Heavyweight Tee - Midknight Cipher',
    seoDescription: 'Essential heavyweight cotton tee. 280 GSM. Minimal branding.',
    createdAt: '2026-07-01T00:00:00Z',
    updatedAt: '2026-07-01T00:00:00Z',
    images: createMockImages('prod-4'),
    variants: createMockVariants('prod-4', 799, 'regular'),
    baseGarment: createMockBaseGarment('prod-4', 'regular', 280),
  },
  {
    id: 'prod-5',
    name: 'Night Archive Hoodie',
    slug: 'night-archive-hoodie',
    description: 'Premium fleece hoodie for the coldest nights. Oversized fit with ribbed cuffs and hem. Perfect for layering.',
    categoryId: 'cat-2',
    baseGarmentId: 'garment-5',
    isActive: true,
    isFeatured: true,
    isNew: true,
    isBestseller: false,
    isLimited: false,
    seoTitle: 'Night Archive Hoodie - Midknight Cipher',
    seoDescription: 'Premium fleece oversized hoodie. Perfect for winter layering.',
    createdAt: '2026-09-01T00:00:00Z',
    updatedAt: '2026-09-01T00:00:00Z',
    images: createMockImages('prod-5'),
    variants: createMockVariants('prod-5', 1499, 'oversized'),
    baseGarment: createMockBaseGarment('prod-5', 'oversized', 320),
  },
  {
    id: 'prod-6',
    name: 'Signal Overshirt',
    slug: 'signal-overshirt',
    description: 'When the sun goes down, this overshirt comes out. Premium construction with our signature Signal aesthetic.',
    categoryId: 'cat-2',
    baseGarmentId: 'garment-6',
    isActive: true,
    isFeatured: true,
    isNew: true,
    isBestseller: false,
    isLimited: true,
    designId: 'design-2',
    seoTitle: 'Signal Overshirt - Midknight Cipher',
    seoDescription: 'Premium overshirt with Signal aesthetic. Limited edition.',
    createdAt: '2026-09-01T00:00:00Z',
    updatedAt: '2026-09-01T00:00:00Z',
    images: createMockImages('prod-6'),
    variants: createMockVariants('prod-6', 1699, 'relaxed'),
    baseGarment: createMockBaseGarment('prod-6', 'relaxed', 280),
  },
  {
    id: 'prod-7',
    name: 'Midnight Utility Jacket',
    slug: 'midnight-utility-jacket',
    description: 'Functional meets fashionable. This utility jacket features multiple pockets, relaxed fit, and premium construction.',
    categoryId: 'cat-3',
    baseGarmentId: 'garment-7',
    isActive: true,
    isFeatured: true,
    isNew: true,
    isBestseller: false,
    isLimited: false,
    seoTitle: 'Midnight Utility Jacket - Midknight Cipher',
    seoDescription: 'Functional utility jacket with relaxed fit. Premium construction.',
    createdAt: '2026-09-01T00:00:00Z',
    updatedAt: '2026-09-01T00:00:00Z',
    images: createMockImages('prod-7'),
    variants: createMockVariants('prod-7', 2499, 'relaxed'),
    baseGarment: createMockBaseGarment('prod-7', 'relaxed', 300),
  },
  {
    id: 'prod-8',
    name: 'Cipher Relaxed Denim',
    slug: 'cipher-relaxed-denim',
    description: 'Timeless relaxed fit jeans. Premium denim with classic wash. The perfect foundation for any outfit.',
    categoryId: 'cat-4',
    baseGarmentId: 'garment-8',
    isActive: true,
    isFeatured: false,
    isNew: false,
    isBestseller: true,
    isLimited: false,
    seoTitle: 'Cipher Relaxed Denim - Midknight Cipher',
    seoDescription: 'Timeless relaxed fit jeans. Premium denim with classic wash.',
    createdAt: '2026-07-15T00:00:00Z',
    updatedAt: '2026-07-15T00:00:00Z',
    images: createMockImages('prod-8'),
    variants: createMockVariants('prod-8', 1799, 'relaxed'),
    baseGarment: createMockBaseGarment('prod-8', 'relaxed', 280),
  },
]

export const getProductBySlug = (slug: string): Product | undefined => {
  return mockProducts.find(product => product.slug === slug)
}

export const getProductById = (id: string): Product | undefined => {
  return mockProducts.find(product => product.id === id)
}

export const getProductsByCategory = (categoryId: string): Product[] => {
  return mockProducts.filter(product => product.categoryId === categoryId)
}

export const getProductsByCollection = (collectionId: string): Product[] => {
  // For mock data, we'll simulate collection membership
  if (collectionId === 'col-1') return mockProducts.filter(p => p.isNew) // DROP 001
  if (collectionId === 'col-2') return mockProducts.filter(p => p.categoryId === 'cat-2' || p.categoryId === 'cat-3') // WINTER SYSTEM
  if (collectionId === 'col-3') return mockProducts.filter(p => p.categoryId === 'cat-1' && p.designId) // AFTER DARK
  if (collectionId === 'col-4') return mockProducts.filter(p => p.isBestseller) // BEST SELLERS
  return []
}

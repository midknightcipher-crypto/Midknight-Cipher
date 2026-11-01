import { render, screen } from '@testing-library/react'
import { FeaturedProducts } from '../featured-products'
import { Product } from '@/types'

const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Test Product',
    slug: 'test-product',
    price: 2999,
    comparePrice: 3999,
    images: ['/image1.jpg'],
    category: 'T-Shirts',
    isNew: true,
    isBestseller: false,
    isLimited: false,
  },
]

describe('FeaturedProducts', () => {
  it('renders title and products', () => {
    render(<FeaturedProducts title="Test Title" products={mockProducts} />)
    
    expect(screen.getByText('Test Title')).toBeInTheDocument()
    expect(screen.getByText('Test Product')).toBeInTheDocument()
  })

  it('renders subtitle when provided', () => {
    render(
      <FeaturedProducts 
        title="Test Title" 
        subtitle="Test Subtitle" 
        products={mockProducts} 
      />
    )
    
    expect(screen.getByText('Test Subtitle')).toBeInTheDocument()
  })

  it('renders view all link when provided', () => {
    render(
      <FeaturedProducts 
        title="Test Title" 
        products={mockProducts} 
        viewAllLink="/shop" 
      />
    )
    
    expect(screen.getByText('VIEW ALL')).toBeInTheDocument()
  })
})

import { ProductCard } from '@/components/product/product-card'
import { Product } from '@/types'
import Link from 'next/link'

interface FeaturedProductsProps {
  title: string
  subtitle?: string
  products: Product[]
  viewAllLink?: string
}

export function FeaturedProducts({ title, subtitle, products, viewAllLink }: FeaturedProductsProps) {
  return (
    <section className="section relative">
      <div className="container-custom">
        {/* Header */}
        <div className="flex items-end justify-between mb-12">
          <div className="max-w-2xl">
            <span className="inline-block text-accent text-xs font-semibold tracking-[0.3em] uppercase mb-3">
              COLLECTION
            </span>
            <h2 className="text-heading mb-3">{title}</h2>
            {subtitle && <p className="text-body max-w-xl">{subtitle}</p>}
          </div>
          {viewAllLink && (
            <Link
              href={viewAllLink}
              className="group flex items-center space-x-2 text-sm font-semibold hover:text-accent transition-colors hidden sm:block"
            >
              <span>VIEW ALL</span>
              <span className="transform group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          )}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          {products.map((product, index) => (
            <div 
              key={product.id} 
              className="animate-[fadeInUp_0.6s_ease-out_forwards]"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        {/* Mobile View All */}
        {viewAllLink && (
          <div className="mt-12 sm:hidden">
            <Link
              href={viewAllLink}
              className="block w-full py-4 text-center border-2 border-border hover:border-accent hover:text-accent transition-all duration-300 text-sm font-semibold uppercase tracking-wider"
            >
              View All Products
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}

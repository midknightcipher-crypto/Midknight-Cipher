'use client'

import { useState, useRef, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from './button'
import Image from 'next/image'

interface CarouselProps {
  children: React.ReactNode
  autoplay?: boolean
  autoplayInterval?: number
  showArrows?: boolean
  showDots?: boolean
  className?: string
}

export function Carousel({
  children,
  autoplay = false,
  autoplayInterval = 5000,
  showArrows = true,
  showDots = true,
  className = '',
}: CarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const childrenArray = Array.isArray(children) ? children : [children]
  const totalSlides = childrenArray.length

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current
      const scrollAmount = container.clientWidth
      if (direction === 'left') {
        container.scrollBy({ left: -scrollAmount, behavior: 'smooth' })
      } else {
        container.scrollBy({ left: scrollAmount, behavior: 'smooth' })
      }
    }
  }

  const goToSlide = (index: number) => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current
      const slideWidth = container.clientWidth
      container.scrollTo({ left: slideWidth * index, behavior: 'smooth' })
    }
  }

  useEffect(() => {
    if (!autoplay) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const nextIndex = (prev + 1) % totalSlides
        goToSlide(nextIndex)
        return nextIndex
      })
    }, autoplayInterval)

    return () => clearInterval(interval)
  }, [autoplay, autoplayInterval, totalSlides])

  return (
    <div className={`relative ${className}`}>
      <div
        ref={scrollContainerRef}
        className="flex overflow-x-scroll gap-4 snap-x snap-mandatory scrollbar-hide"
        style={{ scrollSnapType: 'x mandatory' }}
      >
        {childrenArray.map((child, index) => (
          <div key={index} className="flex-shrink-0 w-full snap-start">
            {child}
          </div>
        ))}
      </div>

      {showArrows && totalSlides > 1 && (
        <>
          <Button
            variant="outline"
            size="icon"
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur hover:bg-background z-10"
            onClick={() => scroll('left')}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur hover:bg-background z-10"
            onClick={() => scroll('right')}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </>
      )}

      {showDots && totalSlides > 1 && (
        <div className="flex justify-center gap-2 mt-4">
          {childrenArray.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2 h-2 rounded-full transition-colors ${
                index === currentIndex ? 'bg-accent' : 'bg-muted-foreground/30'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}

interface ProductCarouselProps {
  title: string
  products: any[]
  viewAllLink?: string
}

export function ProductCarousel({ title, products, viewAllLink }: ProductCarouselProps) {
  return (
    <div className="py-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">{title}</h2>
        {viewAllLink && (
          <a href={viewAllLink} className="text-sm text-accent hover:underline">
            View All
          </a>
        )}
      </div>
      <Carousel autoplay={false} showDots={false} className="py-2">
        {products.map((product) => (
          <div key={product.id} className="w-64">
            {/* Product card would go here */}
            <div className="bg-card border border-border rounded-lg p-4">
              <div className="aspect-square bg-muted rounded mb-2" />
              <h3 className="font-medium text-sm truncate">{product.name}</h3>
              <p className="text-sm text-muted-foreground">₹{product.price}</p>
            </div>
          </div>
        ))}
      </Carousel>
    </div>
  )
}

interface BannerCarouselProps {
  banners: Array<{
    id: string
    image: string
    title?: string
    subtitle?: string
    link?: string
    badge?: string
  }>
}

export function BannerCarousel({ banners }: BannerCarouselProps) {
  return (
    <div className="w-full">
      <Carousel autoplay autoplayInterval={4000} showArrows={false} showDots={true}>
        {banners.map((banner) => (
          <div key={banner.id} className="relative group cursor-pointer">
            <Image
              src={banner.image}
              alt={banner.title || 'Banner'}
              width={1920}
              height={256}
              className="w-full h-48 md:h-64 object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              {banner.badge && (
                <span className="inline-block bg-accent text-white text-xs font-bold px-3 py-1 rounded-full mb-2">
                  {banner.badge}
                </span>
              )}
              {banner.title && (
                <h3 className="font-bold text-white text-lg md:text-xl mb-1">{banner.title}</h3>
              )}
              {banner.subtitle && (
                <p className="text-white/80 text-sm">{banner.subtitle}</p>
              )}
            </div>
          </div>
        ))}
      </Carousel>
    </div>
  )
}

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ImagePlaceholder } from '@/components/ui/image-placeholder'
import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface HeroSlide {
  title: string
  subtitle: string
  ctaText: string
  ctaLink: string
  secondaryCtaText?: string
  secondaryCtaLink?: string
  imageUrl: string
  badge?: string
}

interface HeroProps {
  slides?: HeroSlide[]
}

const defaultSlides: HeroSlide[] = [
  {
    title: 'ENTER THE NIGHT',
    subtitle: 'Modern essentials for those who move differently.',
    ctaText: 'SHOP THE DROP',
    ctaLink: '/collections/new-drop',
    secondaryCtaText: 'EXPLORE COLLECTION',
    secondaryCtaLink: '/shop',
    imageUrl: 'https://images.unsplash.com/photo-1559563290-5a40d49e2d80?w=1920&q=80',
    badge: 'NEW COLLECTION'
  },
  {
    title: 'WINTER SALE',
    subtitle: 'Up to 50% off on selected items. Limited time offer.',
    ctaText: 'SHOP SALE',
    ctaLink: '/shop',
    imageUrl: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1920&q=80',
    badge: '50% OFF'
  },
  {
    title: 'LIMITED EDITION',
    subtitle: 'Exclusive drops you won\'t find anywhere else.',
    ctaText: 'SHOP EXCLUSIVE',
    ctaLink: '/collections/limited',
    imageUrl: 'https://images.unsplash.com/photo-1515886657693-4f916a7578c5?w=1920&q=80',
    badge: 'LIMITED'
  },
  {
    title: 'STREETWEAR ESSENTIALS',
    subtitle: 'The perfect fit for your everyday style.',
    ctaText: 'SHOP NOW',
    ctaLink: '/shop',
    imageUrl: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=1920&q=80',
    badge: 'BESTSELLERS'
  },
  {
    title: 'NEW ARRIVALS',
    subtitle: 'Fresh styles just dropped. Be the first to wear them.',
    ctaText: 'SHOP NEW',
    ctaLink: '/collections/new-drop',
    imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&q=80',
    badge: 'NEW'
  },
  {
    title: 'MEMBER EXCLUSIVE',
    subtitle: 'Get 10% off your first order when you sign up.',
    ctaText: 'JOIN NOW',
    ctaLink: '/auth/register',
    imageUrl: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=1920&q=80',
    badge: 'EXCLUSIVE'
  },
  {
    title: 'FREE SHIPPING',
    subtitle: 'On all orders over ₹999. Shop more, save more.',
    ctaText: 'SHOP NOW',
    ctaLink: '/shop',
    imageUrl: 'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=1920&q=80',
    badge: 'FREE'
  },
  {
    title: 'HOODIE COLLECTION',
    subtitle: 'Premium comfort for the modern explorer.',
    ctaText: 'SHOP HOODIES',
    ctaLink: '/shop?category=hoodies',
    imageUrl: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=1920&q=80',
    badge: 'TRENDING'
  }
]

export function Hero({ slides = defaultSlides }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0)

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  // Auto-advance slides every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide()
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const slide = slides[currentSlide]

  return (
    <section className="relative min-h-[50vh] md:min-h-[60vh] flex items-center bg-background overflow-hidden">
      {/* Carousel Slides */}
      <div className="absolute inset-0">
        {slides.map((s, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={s.imageUrl}
              alt={s.title}
              className="w-full h-full object-cover scale-105 animate-[scale_10s_ease-in-out_infinite]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-background/20" />
            <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/40 to-transparent" />
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-background/80 backdrop-blur-md rounded-full hover:bg-background transition-all duration-300 hover:scale-110"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-background/80 backdrop-blur-md rounded-full hover:bg-background transition-all duration-300 hover:scale-110"
        aria-label="Next slide"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Dot Indicators */}
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? 'bg-accent w-8' : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Content */}
      <div className="container-custom relative z-10">
        <div className="max-w-3xl">
          <div className="animate-[fadeInUp_0.7s_ease-out]">
            {slide.badge && (
              <span className="inline-block bg-accent text-accent-foreground text-sm font-medium tracking-[0.2em] uppercase mb-4 px-4 py-1.5 rounded-full">
                {slide.badge}
              </span>
            )}
            <h1 className="font-display text-foreground mb-6 text-5xl md:text-6xl lg:text-7xl leading-[0.85] uppercase tracking-tight">
              {slide.title}
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-10 font-light leading-relaxed max-w-xl">
              {slide.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href={slide.ctaLink}>
                <Button size="lg" className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 transform hover:scale-105">
                  {slide.ctaText}
                </Button>
              </Link>
              {slide.secondaryCtaText && (
                <Link href={slide.secondaryCtaLink!}>
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto border-border text-foreground hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all duration-300"
                  >
                    {slide.secondaryCtaText}
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce z-10">
        <div className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-muted-foreground/50 rounded-full" />
        </div>
      </div>
    </section>
  )
}

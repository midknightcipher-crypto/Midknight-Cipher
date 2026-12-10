'use client'

import { Hero } from '@/components/home/hero'
import { ProductCard } from '@/components/product/product-card'
import { BannerCarousel } from '@/components/ui/carousel'
import { Button } from '@/components/ui/button'
import { useFeaturedProducts, useNewArrivals, useBestsellers } from '@/hooks/use-products'
import { Truck, Shield, RotateCcw, Heart, Mail, Clock, Users, Star, ShoppingBag, Flame, TrendingUp, Zap } from 'lucide-react'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { useProducts } from '@/hooks/use-products'

export default function Home() {
  const [dealEndTime, setDealEndTime] = useState<Date | null>(null)
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>([])
  const [liveViewers, setLiveViewers] = useState(127)

  // Deal of the Day countdown
  useEffect(() => {
    const endTime = new Date()
    endTime.setHours(endTime.getHours() + 24)
    setDealEndTime(endTime)

    const timer = setInterval(() => {
      const now = new Date()
      const diff = endTime.getTime() - now.getTime()

      if (diff <= 0) {
        clearInterval(timer)
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
        return
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24))
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((diff % (1000 * 60)) / 1000)

      setTimeLeft({ days, hours, minutes, seconds })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  // Live viewers simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveViewers(prev => Math.max(50, prev + Math.floor(Math.random() * 10) - 5))
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  // Load recently viewed from local storage
  useEffect(() => {
    const stored = localStorage.getItem('recentlyViewed')
    if (stored) {
      setRecentlyViewedIds(JSON.parse(stored).slice(0, 4))
    }
  }, [])

  const banners = [
    {
      id: '1',
      image: 'https://images.unsplash.com/photo-1558170578-4bac87164b9a?w=1920&q=80',
      title: 'NEW COLLECTION 2024',
      subtitle: 'Fresh drops just landed',
      link: '/collections/new-drop',
      badge: 'NEW'
    },
    {
      id: '2',
      image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1920&q=80',
      title: 'WINTER SALE',
      subtitle: 'Up to 50% off',
      link: '/shop',
      badge: '50% OFF'
    },
    {
      id: '3',
      image: 'https://images.unsplash.com/photo-1515886657693-4f916a7578c5?w=1920&q=80',
      title: 'LIMITED EDITION',
      subtitle: 'Exclusive drops',
      link: '/shop',
      badge: 'LIMITED'
    },
    {
      id: '4',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&q=80',
      title: 'FREE SHIPPING',
      subtitle: 'On orders over ₹999',
      link: '/shop',
      badge: 'FREE'
    },
    {
      id: '5',
      image: 'https://images.unsplash.com/photo-1520256862855-39db508080b6?w=1920&q=80',
      title: 'MEMBER EXCLUSIVE',
      subtitle: 'Get 10% off first order',
      link: '/auth/register',
      badge: 'EXCLUSIVE'
    }
  ]

  const categories = [
    { name: 'T-Shirts', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&q=80', link: '/shop?category=tshirts' },
    { name: 'Hoodies', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300&q=80', link: '/shop?category=hoodies' },
    { name: 'Jackets', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=300&q=80', link: '/shop?category=jackets' },
    { name: 'Pants', image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&q=80', link: '/shop?category=pants' },
    { name: 'Shirts', image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=300&q=80', link: '/shop?category=shirts' },
    { name: 'Sweatshirts', image: 'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=300&q=80', link: '/shop?category=sweatshirts' },
    { name: 'Track Pants', image: 'https://images.unsplash.com/photo-1515886657693-4f916a7578c5?w=300&q=80', link: '/shop?category=trackpants' },
    { name: 'Shorts', image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=300&q=80', link: '/shop?category=shorts' },
    { name: 'Denim', image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=300&q=80', link: '/shop?category=denim' },
    { name: 'Joggers', image: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=300&q=80', link: '/shop?category=joggers' },
    { name: 'Caps', image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=300&q=80', link: '/shop?category=caps' },
    { name: 'Bags', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&q=80', link: '/shop?category=bags' },
    { name: 'Sneakers', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&q=80', link: '/shop?category=sneakers' },
    { name: 'Watches', image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=300&q=80', link: '/shop?category=watches' },
    { name: 'Accessories', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300&q=80', link: '/shop?category=accessories' },
    { name: 'Winter Wear', image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=300&q=80', link: '/shop?category=winter' },
    { name: 'Athleisure', image: 'https://images.unsplash.com/photo-1517849060291-21b6ca5c6d2e?w=300&q=80', link: '/shop?category=athleisure' },
    { name: 'Kurta Sets', image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=300&q=80', link: '/shop?category=kurta' },
    { name: 'Sarees', image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=300&q=80', link: '/shop?category=sarees' },
    { name: 'Dresses', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=300&q=80', link: '/shop?category=dresses' },
  ]

  const testimonials = [
    {
      id: '1',
      name: 'Rahul Sharma',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
      rating: 5,
      text: 'Amazing quality! The fit is perfect and the material is so comfortable. This is my go-to brand for streetwear now.',
      date: '2 days ago'
    },
    {
      id: '2',
      name: 'Priya Patel',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
      rating: 5,
      text: 'Fast delivery and the packaging was excellent. The hoodie exceeded my expectations. Will definitely order again!',
      date: '1 week ago'
    },
    {
      id: '3',
      name: 'Arjun Mehta',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80',
      rating: 4,
      text: 'Great collection and the prices are reasonable. The customer service team was very helpful with my queries.',
      date: '3 days ago'
    },
  ]

  return (
    <main>
      {/* Hero Section - Carousel */}
      <Hero />

      {/* Deal of the Day Countdown */}
      <div className="bg-gradient-to-r from-accent to-accent/80 text-white py-4">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Flame className="h-6 w-6 animate-pulse" />
              <span className="font-bold text-lg">DEAL OF THE DAY</span>
              <span className="bg-white/20 px-3 py-1 rounded-full text-sm">50% OFF</span>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                <span className="font-mono">
                  {String(timeLeft.days).padStart(2, '0')}:{String(timeLeft.hours).padStart(2, '0')}:{String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}
                </span>
              </div>
              <Link href="/shop">
                <Button variant="secondary" size="sm" className="bg-white text-accent hover:bg-gray-100">
                  Shop Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Social Proof Banner */}
      <div className="bg-muted py-4 border-y border-border">
        <div className="container-custom">
          <div className="flex flex-wrap items-center justify-center gap-8 text-sm">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-accent" />
              <span className="font-semibold">50,000+</span>
              <span className="text-muted-foreground">Happy Customers</span>
            </div>
            <div className="flex items-center gap-2">
              <ShoppingBag className="h-5 w-5 text-accent" />
              <span className="font-semibold">200+</span>
              <span className="text-muted-foreground">Products</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="h-5 w-5 text-accent fill-accent" />
              <span className="font-semibold">4.8/5</span>
              <span className="text-muted-foreground">Rating</span>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-accent" />
              <span className="font-semibold">24/7</span>
              <span className="text-muted-foreground">Support</span>
            </div>
          </div>
        </div>
      </div>

      {/* Small Offer Cards */}
      <div className="container-custom py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { title: 'First Order', desc: '10% OFF', icon: Zap, color: 'bg-accent' },
            { title: 'Free Shipping', desc: '₹999+', icon: Truck, color: 'bg-primary' },
            { title: 'Easy Returns', desc: '30 Days', icon: RotateCcw, color: 'bg-secondary' },
            { title: 'Secure Pay', desc: '100% Safe', icon: Shield, color: 'bg-muted' },
          ].map((offer, index) => (
            <div key={index} className={`${offer.color} p-4 rounded-lg text-center hover:scale-105 transition-transform duration-300 cursor-pointer`}>
              <offer.icon className="h-6 w-6 mx-auto mb-2 text-foreground" />
              <h3 className="font-semibold text-sm">{offer.title}</h3>
              <p className="text-xs text-muted-foreground">{offer.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Banner Carousel */}
      <div className="container-custom py-8">
        <BannerCarousel banners={banners} />
      </div>

      {/* Recently Viewed */}
      {recentlyViewedIds.length > 0 && <RecentlyViewedSection productIds={recentlyViewedIds} />}

      {/* Categories Grid */}
      <div className="container-custom py-12">
        <h2 className="text-2xl font-bold mb-6">SHOP BY CATEGORY</h2>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3">
          {categories.map((category) => (
            <Link key={category.name} href={category.link} className="group">
              <div className="relative aspect-square overflow-hidden rounded-lg bg-muted">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />
              </div>
              <p className="text-center text-sm font-medium mt-2 group-hover:text-accent transition-colors truncate">
                {category.name}
              </p>
            </Link>
          ))}
        </div>
      </div>

      {/* New Arrivals */}
      <NewArrivalsSection />

      {/* Features Section - Interactive */}
      <div className="bg-muted py-16">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: Truck, title: 'Free Shipping', desc: 'On orders over ₹999', detail: 'Free shipping via standard courier, 3-5 business days delivery across India' },
              { icon: Shield, title: 'Secure Payment', desc: '100% secure checkout', detail: 'SSL encrypted payments via Razorpay, UPI, Cards, Net Banking' },
              { icon: RotateCcw, title: 'Easy Returns', desc: '30-day return policy', detail: 'Hassle-free returns within 30 days, full refund if unsatisfied' },
              { icon: Heart, title: 'Customer Love', desc: '24/7 support', detail: 'Dedicated support team available via chat, email, and phone' },
            ].map((feature, index) => (
              <FeatureCard key={index} {...feature} />
            ))}
          </div>
        </div>
      </div>

      {/* Trending Now */}
      <TrendingSection />

      {/* Customer Testimonials */}
      <TestimonialsSection testimonials={testimonials} />

      {/* Best Sellers */}
      <BestsellersSection />

      {/* Newsletter Section */}
      <div className="bg-accent text-accent-foreground py-16">
        <div className="container-custom text-center max-w-2xl">
          <Mail className="h-12 w-12 mx-auto mb-4 animate-bounce" />
          <h2 className="text-3xl font-bold mb-4">JOIN THE MIDKNIGHT</h2>
          <p className="mb-6">Subscribe for exclusive drops, early access, and member-only benefits.</p>
          <div className="flex gap-2 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg bg-background text-foreground placeholder:text-muted-foreground"
            />
            <Button className="bg-background text-foreground hover:bg-background/90">Subscribe</Button>
          </div>
        </div>
      </div>

      {/* Featured */}
      <FeaturedSection />
    </main>
  )
}

function FeatureCard({ icon: Icon, title, desc, detail }: { icon: any, title: string, desc: string, detail: string }) {
  const [expanded, setExpanded] = useState(false)
  return (
    <div
      className="bg-background rounded-lg p-6 text-center cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
      onClick={() => setExpanded(!expanded)}
    >
      <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
        <Icon className="h-8 w-8 text-accent" />
      </div>
      <h3 className="font-semibold mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground mb-2">{desc}</p>
      {expanded && (
        <p className="text-xs text-accent animate-[fadeIn_0.3s_ease-out]">{detail}</p>
      )}
    </div>
  )
}

function NewArrivalsSection() {
  const { data: products, isLoading, error } = useNewArrivals(8)

  if (isLoading) return <div className="container-custom py-12">Loading...</div>
  if (error) return <div className="container-custom py-12">Error loading products</div>
  if (!products || products.length === 0) return null

  return (
    <div className="container-custom py-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">NEW ARRIVALS</h2>
        <Link href="/collections/new-drop" className="text-accent hover:underline">View All</Link>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}

function TrendingSection() {
  const { data: products, isLoading, error } = useFeaturedProducts(8)

  if (isLoading) return <div className="container-custom py-12">Loading...</div>
  if (error) return <div className="container-custom py-12">Error loading products</div>
  if (!products || products.length === 0) return null

  return (
    <div className="container-custom py-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">TRENDING NOW</h2>
        <Link href="/shop" className="text-accent hover:underline">View All</Link>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}

function BestsellersSection() {
  const { data: products, isLoading, error } = useBestsellers(8)

  if (isLoading) return <div className="container-custom py-12">Loading...</div>
  if (error) return <div className="container-custom py-12">Error loading products</div>
  if (!products || products.length === 0) return null

  return (
    <div className="container-custom py-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">BESTSELLERS</h2>
        <Link href="/collections/bestsellers" className="text-accent hover:underline">View All</Link>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}

function TestimonialsSection({ testimonials }: { testimonials: any[] }) {
  return (
    <div className="container-custom py-12">
      <h2 className="text-2xl font-bold mb-6">CUSTOMER LOVE</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((testimonial) => (
          <div key={testimonial.id} className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4 mb-4">
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h3 className="font-semibold">{testimonial.name}</h3>
                <div className="flex items-center gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>
            </div>
            <p className="text-muted-foreground mb-4">"{testimonial.text}"</p>
            <p className="text-xs text-muted-foreground">{testimonial.date}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function FeaturedSection() {
  const { data: products, isLoading, error } = useFeaturedProducts(8)

  if (isLoading) return <div className="container-custom py-12">Loading...</div>
  if (error) return <div className="container-custom py-12">Error loading products</div>
  if (!products || products.length === 0) return null

  return (
    <div className="container-custom py-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">FEATURED</h2>
        <Link href="/shop" className="text-accent hover:underline">View All</Link>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}

function RecentlyViewedSection({ productIds }: { productIds: string[] }) {
  const { data: allProducts } = useProducts()
  const recentlyViewed = allProducts?.filter(p => productIds.includes(p.id)) || []

  if (recentlyViewed.length === 0) return null

  return (
    <div className="container-custom py-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">RECENTLY VIEWED</h2>
        <Link href="/shop" className="text-accent hover:underline">View All</Link>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {recentlyViewed.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}

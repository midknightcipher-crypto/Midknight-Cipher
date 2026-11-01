'use client'

import Link from 'next/link'
import { Search, User, Heart, ShoppingBag, Menu, X, ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { useCartItemCount } from '@/stores/cart-store'
import { useWishlistStore } from '@/stores/wishlist-store'
import { AnnouncementBar } from './announcement-bar'
import { Button } from '@/components/ui/button'
import { CartDrawer } from '@/components/commerce/cart-drawer'
import { brand } from '@/config/brand'
import Image from 'next/image'

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isShopMenuOpen, setIsShopMenuOpen] = useState(false)
  const [isCollectionsMenuOpen, setIsCollectionsMenuOpen] = useState(false)
  const cartItemCount = useCartItemCount()
  const wishlistCount = useWishlistStore((state) => state.wishlist.length)

  const navLinks = brand.navigation

  return (
    <>
      <AnnouncementBar />
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <div className="container-custom">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3 group">
              <Image
                src="/logo.jpeg"
                alt="Midknight Cipher"
                width={140}
                height={45}
                className="h-10 w-auto transition-transform duration-300 group-hover:scale-105"
                priority
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-10">
              {/* Shop Mega Menu */}
              <div 
                className="relative"
                onMouseEnter={() => setIsShopMenuOpen(true)}
                onMouseLeave={() => setIsShopMenuOpen(false)}
              >
                <button className="flex items-center space-x-1 text-sm font-medium hover:text-accent transition-colors">
                  SHOP
                  <ChevronDown className="h-4 w-4" />
                </button>
                
                {isShopMenuOpen && (
                  <div className="absolute top-full left-0 mt-4 w-[600px] bg-card border border-border rounded-lg shadow-card p-6 animate-[fadeIn_0.2s_ease-out]">
                    <div className="grid grid-cols-3 gap-6">
                      <div>
                        <h4 className="text-xs font-semibold tracking-wider text-muted-foreground mb-4">CATEGORIES</h4>
                        <div className="space-y-3">
                          <Link href="/shop?category=tshirts" className="block text-sm hover:text-accent transition-colors">T-Shirts</Link>
                          <Link href="/shop?category=hoodies" className="block text-sm hover:text-accent transition-colors">Hoodies</Link>
                          <Link href="/shop?category=sweatshirts" className="block text-sm hover:text-accent transition-colors">Sweatshirts</Link>
                          <Link href="/shop?category=jackets" className="block text-sm hover:text-accent transition-colors">Jackets</Link>
                          <Link href="/shop?category=jeans" className="block text-sm hover:text-accent transition-colors">Jeans</Link>
                          <Link href="/shop?category=winter" className="block text-sm hover:text-accent transition-colors">Winterwear</Link>
                        </div>
                      </div>
                      <div>
                        <h4 className="text-xs font-semibold tracking-wider text-muted-foreground mb-4">COLLECTIONS</h4>
                        <div className="space-y-3">
                          <Link href="/collections/new-drop" className="block text-sm hover:text-accent transition-colors">Drop 001</Link>
                          <Link href="/collections/after-dark" className="block text-sm hover:text-accent transition-colors">After Dark</Link>
                          <Link href="/collections/night-archive" className="block text-sm hover:text-accent transition-colors">Night Archive</Link>
                          <Link href="/collections/winter-26" className="block text-sm hover:text-accent transition-colors">Winter '26</Link>
                        </div>
                      </div>
                      <div>
                        <h4 className="text-xs font-semibold tracking-wider text-muted-foreground mb-4">NEW ARRIVALS</h4>
                        <div className="space-y-3">
                          <Link href="/shop?new=true" className="block text-sm hover:text-accent transition-colors">View All New</Link>
                          <Link href="/shop?featured=true" className="block text-sm hover:text-accent transition-colors">Featured</Link>
                          <Link href="/shop?limited=true" className="block text-sm hover:text-accent transition-colors">Limited Drops</Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Collections Mega Menu */}
              <div 
                className="relative"
                onMouseEnter={() => setIsCollectionsMenuOpen(true)}
                onMouseLeave={() => setIsCollectionsMenuOpen(false)}
              >
                <button className="flex items-center space-x-1 text-sm font-medium hover:text-accent transition-colors">
                  COLLECTIONS
                  <ChevronDown className="h-4 w-4" />
                </button>
                
                {isCollectionsMenuOpen && (
                  <div className="absolute top-full left-0 mt-4 w-[500px] bg-card border border-border rounded-lg shadow-card p-6 animate-[fadeIn_0.2s_ease-out]">
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <h4 className="text-xs font-semibold tracking-wider text-muted-foreground mb-4">SEASONAL</h4>
                        <div className="space-y-3">
                          <Link href="/collections/new-drop" className="block text-sm hover:text-accent transition-colors">Drop 001</Link>
                          <Link href="/collections/winter-26" className="block text-sm hover:text-accent transition-colors">Winter '26</Link>
                        </div>
                      </div>
                      <div>
                        <h4 className="text-xs font-semibold tracking-wider text-muted-foreground mb-4">EDITORIAL</h4>
                        <div className="space-y-3">
                          <Link href="/collections/after-dark" className="block text-sm hover:text-accent transition-colors">After Dark</Link>
                          <Link href="/collections/night-archive" className="block text-sm hover:text-accent transition-colors">Night Archive</Link>
                          <Link href="/collections/graphic-essentials" className="block text-sm hover:text-accent transition-colors">Graphic Essentials</Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Regular Links */}
              <Link
                href="/collections/new-drop"
                className="text-sm font-medium text-accent hover:text-accent/80 transition-colors"
              >
                NEW DROP
              </Link>

              <Link
                href="/wishlist"
                className="text-sm font-medium hover:text-accent transition-colors"
              >
                WISHLIST
              </Link>
            </div>

            {/* Right Icons */}
            <div className="flex items-center space-x-2">
              <Link
                href="/search"
                className="p-3 hover:bg-accent rounded-full transition-all duration-300 hover:scale-110"
                aria-label="Search"
              >
                <Search className="h-5 w-5" />
              </Link>

              <Link
                href="/account"
                className="p-3 hover:bg-accent rounded-full transition-all duration-300 hover:scale-110 hidden sm:block"
                aria-label="Account"
              >
                <User className="h-5 w-5" />
              </Link>

              <Link
                href="/wishlist"
                className="p-3 hover:bg-accent rounded-full transition-all duration-300 hover:scale-110 hidden sm:block relative"
                aria-label="Wishlist"
              >
                <Heart className="h-5 w-5" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 bg-accent text-accent-foreground text-xs font-bold rounded-full flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              <Link
                href="/cart"
                className="p-3 hover:bg-accent rounded-full transition-all duration-300 hover:scale-110 relative"
                aria-label="Cart"
              >
                <ShoppingBag className="h-5 w-5" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 bg-accent text-accent-foreground text-xs font-bold rounded-full flex items-center justify-center">
                    {cartItemCount}
                  </span>
                )}
              </Link>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-3 hover:bg-accent rounded-full transition-all duration-300 hover:scale-110"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-border bg-background animate-[slideInDown_0.3s_ease-out]">
            <div className="container-custom py-8 space-y-6">
              <div className="space-y-4">
                <Link
                  href="/shop"
                  className="block text-lg font-semibold hover:text-accent transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  SHOP
                </Link>
                <Link
                  href="/collections/new-drop"
                  className="block text-lg font-semibold text-accent hover:text-accent/80 transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  NEW DROP
                </Link>
                <Link
                  href="/collections"
                  className="block text-lg font-semibold hover:text-accent transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  COLLECTIONS
                </Link>
              </div>
              <div className="pt-6 border-t border-border space-y-4">
                <Link
                  href="/account"
                  className="flex items-center space-x-3 text-lg font-medium hover:text-accent transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <User className="h-5 w-5" />
                  <span>Account</span>
                </Link>
                <Link
                  href="/wishlist"
                  className="flex items-center space-x-3 text-lg font-medium hover:text-accent transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Heart className="h-5 w-5" />
                  <span>Wishlist</span>
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Cart Drawer */}
        <CartDrawer />
      </nav>
    </>
  )
}

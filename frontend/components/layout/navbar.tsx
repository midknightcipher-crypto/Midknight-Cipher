'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Search, User, Heart, ShoppingBag, Menu, X, ChevronDown, LogOut } from 'lucide-react'
import { useState } from 'react'
import { useCartItemCount } from '@/stores/cart-store'
import { useWishlistStore } from '@/stores/wishlist-store'
import { useAuthStore } from '@/stores/auth-store'
import { useAuthModal } from '@/hooks/use-auth-modal'
import { useLogout } from '@/hooks/use-auth'
import { AnnouncementBar } from './announcement-bar'
import { Button } from '@/components/ui/button'
import { CartDrawer } from '@/components/commerce/cart-drawer'
import { AuthModal } from '@/components/auth/auth-modal'
import { brand } from '@/config/brand'
import Image from 'next/image'

export function Navbar() {
  const router = useRouter()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isShopMenuOpen, setIsShopMenuOpen] = useState(false)
  const [isCollectionsMenuOpen, setIsCollectionsMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [isSearchFocused, setIsSearchFocused] = useState(false)
  const cartItemCount = useCartItemCount()
  const wishlistCount = useWishlistStore((state) => state.wishlist.length)
  const user = useAuthStore((state) => state.user)
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  const { isOpen, openModal, closeModal } = useAuthModal()
  const logout = useLogout()

  const navLinks = brand.navigation

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
      setSearchQuery('')
    }
  }

  return (
    <>
      <AnnouncementBar />
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <div className="container-custom">
          <div className="flex h-20 items-center justify-between gap-4">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3 group flex-shrink-0">
              <Image
                src="/logo.jpeg"
                alt="Midknight Cipher"
                width={140}
                height={45}
                className="h-10 w-auto transition-transform duration-300 group-hover:scale-105"
                priority
              />
            </Link>

            {/* Master Search Bar - Desktop */}
            <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-2xl relative">
              <div className={`flex items-center w-full bg-muted border border-border rounded-full overflow-hidden transition-all duration-300 ${isSearchFocused ? 'border-accent ring-2 ring-accent/20' : ''}`}>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  onBlur={() => setIsSearchFocused(false)}
                  placeholder="Search products, collections, designs..."
                  className="flex-1 px-5 py-2.5 bg-transparent outline-none text-sm placeholder:text-muted-foreground"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-accent text-accent-foreground hover:bg-accent/90 transition-colors flex items-center gap-2"
                >
                  <Search className="h-4 w-4" />
                  <span className="hidden sm:inline font-medium">Search</span>
                </button>
              </div>
            </form>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8 flex-shrink-0">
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
                          <Link href="/collections/winter-26" className="block text-sm hover:text-accent transition-colors">Winter &apos;26</Link>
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
                          <Link href="/collections/winter-26" className="block text-sm hover:text-accent transition-colors">Winter &apos;26</Link>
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
            <div className="flex items-center space-x-2 flex-shrink-0">
              {/* Mobile Search Icon */}
              <Link
                href="/search"
                className="md:hidden p-3 hover:bg-accent rounded-full transition-all duration-300 hover:scale-110"
                aria-label="Search"
              >
                <Search className="h-5 w-5" />
              </Link>

              {!isAuthenticated ? (
                <button
                  onClick={() => openModal('email-otp')}
                  className="p-3 hover:bg-accent rounded-full transition-all duration-300 hover:scale-110 hidden sm:block"
                  aria-label="Sign In"
                >
                  <User className="h-5 w-5" />
                </button>
              ) : (
                <div className="relative group">
                  <button className="p-3 hover:bg-accent rounded-full transition-all duration-300 hover:scale-110 hidden sm:block">
                    <User className="h-5 w-5" />
                  </button>
                  <div className="absolute right-0 top-full mt-2 w-48 bg-card border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                    <div className="p-2">
                      <Link href="/account" className="block px-4 py-2 text-sm hover:bg-accent rounded">My Account</Link>
                      <Link href="/account/orders" className="block px-4 py-2 text-sm hover:bg-accent rounded">Orders</Link>
                      <Link href="/account/wishlist" className="block px-4 py-2 text-sm hover:bg-accent rounded">Wishlist</Link>
                      <button
                        onClick={() => logout.mutateAsync()}
                        className="w-full text-left px-4 py-2 text-sm hover:bg-accent rounded flex items-center gap-2"
                      >
                        <LogOut className="h-4 w-4" /> Sign Out
                      </button>
                    </div>
                  </div>
                </div>
              )}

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
              {/* Mobile Search Bar */}
              <form onSubmit={handleSearch} className="relative">
                <div className="flex items-center w-full bg-muted border border-border rounded-full overflow-hidden">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search products..."
                    className="flex-1 px-5 py-3 bg-transparent outline-none text-sm placeholder:text-muted-foreground"
                  />
                  <button
                    type="submit"
                    className="px-5 py-3 bg-accent text-accent-foreground hover:bg-accent/90 transition-colors"
                  >
                    <Search className="h-4 w-4" />
                  </button>
                </div>
              </form>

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

        {/* Auth Modal */}
        <AuthModal isOpen={isOpen} onClose={closeModal} />
      </nav>
    </>
  )
}

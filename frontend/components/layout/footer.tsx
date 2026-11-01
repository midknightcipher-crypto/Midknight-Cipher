import Link from 'next/link'
import { Instagram, Twitter, Facebook, Mail, ArrowRight } from 'lucide-react'
import { brand } from '@/config/brand'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-muted/50 border-t border-border">
      {/* Newsletter Section */}
      <div className="bg-background border-b border-border">
        <div className="container-custom py-16">
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <span className="inline-block text-accent text-xs font-semibold tracking-[0.3em] uppercase">
              NEWSLETTER
            </span>
            <h2 className="text-3xl md:text-4xl font-display uppercase tracking-tight">
              ENTER THE NIGHT
            </h2>
            <p className="text-muted-foreground text-base max-w-lg mx-auto">
              Get first access to new drops, limited pieces and archive releases.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-5 py-4 bg-background border-2 border-border rounded-lg text-sm focus:outline-none focus:border-accent transition-colors"
                required
              />
              <button
                type="submit"
                className="px-6 py-4 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all duration-300 hover:scale-105 font-semibold text-sm flex items-center justify-center gap-2"
              >
                JOIN
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-custom section">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-6">
            <h3 className="text-foreground font-display text-2xl uppercase tracking-tight">{brand.name}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
              {brand.tagline}. Original designs, premium quality, modern Indian streetwear.
            </p>
            <div className="flex space-x-4">
              <a
                href={brand.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 border border-border rounded-lg hover:border-accent hover:text-accent transition-all duration-300 hover:scale-110"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={brand.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 border border-border rounded-lg hover:border-accent hover:text-accent transition-all duration-300 hover:scale-110"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href={brand.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 border border-border rounded-lg hover:border-accent hover:text-accent transition-all duration-300 hover:scale-110"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${brand.email}`}
                className="p-3 border border-border rounded-lg hover:border-accent hover:text-accent transition-all duration-300 hover:scale-110"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-foreground font-semibold mb-6 text-sm uppercase tracking-wider">SHOP</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/shop" className="hover:text-accent transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/shop?category=tshirts" className="hover:text-accent transition-colors">
                  T-Shirts
                </Link>
              </li>
              <li>
                <Link href="/shop?category=hoodies" className="hover:text-accent transition-colors">
                  Hoodies
                </Link>
              </li>
              <li>
                <Link href="/shop?category=jackets" className="hover:text-accent transition-colors">
                  Jackets
                </Link>
              </li>
              <li>
                <Link href="/shop?category=jeans" className="hover:text-accent transition-colors">
                  Jeans
                </Link>
              </li>
              <li>
                <Link href="/collections/new-drop" className="hover:text-accent transition-colors">
                  Drop 001
                </Link>
              </li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="text-foreground font-semibold mb-6 text-sm uppercase tracking-wider">HELP</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/account/orders" className="hover:text-accent transition-colors">
                  Track Order
                </Link>
              </li>
              <li>
                <Link href="/policies/returns" className="hover:text-accent transition-colors">
                  Returns & Exchanges
                </Link>
              </li>
              <li>
                <Link href="/policies/shipping" className="hover:text-accent transition-colors">
                  Shipping Info
                </Link>
              </li>
              <li>
                <Link href="/policies/size-guide" className="hover:text-accent transition-colors">
                  Size Guide
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-accent transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-accent transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-foreground font-semibold mb-6 text-sm uppercase tracking-wider">COMPANY</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/about" className="hover:text-accent transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/policies/privacy" className="hover:text-accent transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/policies/terms" className="hover:text-accent transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/careers" className="hover:text-accent transition-colors">
                  Careers
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>&copy; {currentYear} {brand.name}. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/policies/privacy" className="hover:text-foreground transition-colors">
              Privacy
            </Link>
            <Link href="/policies/terms" className="hover:text-foreground transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

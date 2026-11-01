import { cn } from '@/lib/utils'
import { LucideIcon } from 'lucide-react'
import Link from 'next/link'

interface EmptyStateProps {
  icon?: LucideIcon
  title: string
  description?: string
  action?: {
    label: string
    href?: string
    onClick?: () => void
  }
  className?: string
}

export function EmptyState({ icon: Icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center p-12 text-center space-y-6', className)}>
      {Icon && (
        <div className="rounded-full bg-muted/50 p-6">
          <Icon className="h-12 w-12 text-muted-foreground" />
        </div>
      )}
      <div className="space-y-2">
        <h3 className="text-xl font-semibold">{title}</h3>
        {description && (
          <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
            {description}
          </p>
        )}
      </div>
      {action && (
        action.href ? (
          <Link
            href={action.href}
            className="mt-4 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all duration-300 transform hover:scale-105 font-semibold"
          >
            {action.label}
          </Link>
        ) : (
          <button
            onClick={action.onClick}
            className="mt-4 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all duration-300 transform hover:scale-105 font-semibold"
          >
            {action.label}
          </button>
        )
      )}
    </div>
  )
}

export function EmptyCart() {
  return (
    <EmptyState
      title="Your bag is empty"
      description="Looks like you haven't added anything to your bag yet. Time to discover something new."
      action={{
        label: 'Start Shopping',
        href: '/shop'
      }}
    />
  )
}

export function EmptyWishlist() {
  return (
    <EmptyState
      title="Nothing saved yet"
      description="Keep the pieces you can't stop thinking about. Click the heart icon to save items."
      action={{
        label: 'Explore the Collection',
        href: '/shop'
      }}
    />
  )
}

export function EmptyOrders() {
  return (
    <EmptyState
      title="No orders yet"
      description="When you place an order, it will appear here. Start shopping to see your first order."
      action={{
        label: 'Start Shopping',
        href: '/shop'
      }}
    />
  )
}

export function EmptySearch() {
  return (
    <EmptyState
      title="No results found"
      description="Try adjusting your search or filter to find what you're looking for. Our collection is waiting for you."
    />
  )
}

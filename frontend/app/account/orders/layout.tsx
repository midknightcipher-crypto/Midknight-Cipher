import type { Metadata } from 'next'
import { brand } from '@/config/brand'

export const metadata: Metadata = {
  title: `My Orders - ${brand.name}`,
  description: 'View and track your orders.',
}

export default function OrdersLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

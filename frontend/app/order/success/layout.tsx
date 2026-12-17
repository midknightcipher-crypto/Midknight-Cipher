import type { Metadata } from 'next'
import { brand } from '@/config/brand'

export const metadata: Metadata = {
  title: `Order Success - ${brand.name}`,
  description: 'Thank you for your order.',
}

export default function OrderSuccessLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

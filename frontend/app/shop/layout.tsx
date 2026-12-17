import type { Metadata } from 'next'
import { brand } from '@/config/brand'

export const metadata: Metadata = {
  title: `Shop All - ${brand.name}`,
  description: 'Discover our complete collection of modern streetwear. Shop t-shirts, hoodies, jackets, and more.',
  openGraph: {
    title: `Shop All - ${brand.name}`,
    description: 'Discover our complete collection of modern streetwear.',
  },
}

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

import type { Metadata } from 'next'
import { brand } from '@/config/brand'

export const metadata: Metadata = {
  title: `Collection - ${brand.name}`,
  description: brand.metadata.defaultDescription,
}

export default function CollectionLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

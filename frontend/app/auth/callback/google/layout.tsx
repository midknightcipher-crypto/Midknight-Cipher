import type { Metadata } from 'next'
import { brand } from '@/config/brand'

export const metadata: Metadata = {
  title: `Google Auth - ${brand.name}`,
  description: 'Authentication callback.',
}

export default function GoogleCallbackLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

import type { Metadata } from 'next'
import { brand } from '@/config/brand'

export const metadata: Metadata = {
  title: `Apple Auth - ${brand.name}`,
  description: 'Authentication callback.',
}

export default function AppleCallbackLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

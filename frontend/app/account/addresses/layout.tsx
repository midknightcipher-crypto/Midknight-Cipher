import type { Metadata } from 'next'
import { brand } from '@/config/brand'

export const metadata: Metadata = {
  title: `My Addresses - ${brand.name}`,
  description: 'Manage your shipping addresses.',
}

export default function AddressesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

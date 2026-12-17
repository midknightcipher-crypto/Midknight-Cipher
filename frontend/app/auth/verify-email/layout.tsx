import type { Metadata } from 'next'
import { brand } from '@/config/brand'

export const metadata: Metadata = {
  title: `Verify Email - ${brand.name}`,
  description: 'Verify your email address.',
}

export default function VerifyEmailLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

'use client'

import { useSearchParams } from 'next/navigation'
import { useRouter } from 'next/navigation'
import { brand } from '@/config/brand'
import { Suspense } from 'react'

export const dynamic = 'force-dynamic'

function OrderSuccessContent() {
  const searchParams = useSearchParams()
  const orderId = searchParams.get('orderId')
  const router = useRouter()

  return (
    <div className="container-custom py-20 text-center">
      <div className="max-w-md mx-auto">
        <div className="text-6xl mb-6">✓</div>
        <h1 className="text-heading mb-4">Order Placed Successfully!</h1>
        <p className="text-body mb-8">Thank you for your order. You will receive an email confirmation shortly.</p>
        {orderId && (
          <p className="text-sm text-muted mb-8">Order ID: {orderId}</p>
        )}
        <button
          onClick={() => router.push('/shop')}
          className="px-6 py-3 bg-accent text-white rounded hover:bg-accent/90"
        >
          Continue Shopping
        </button>
      </div>
    </div>
  )
}

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={
      <div className="container-custom py-20 text-center">
        <p>Loading...</p>
      </div>
    }>
      <OrderSuccessContent />
    </Suspense>
  )
}

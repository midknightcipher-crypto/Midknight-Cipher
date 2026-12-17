'use client'

import { useEffect, useState, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { authApi } from '@/lib/api/auth/index'
import { useAuthStore } from '@/stores/auth-store'
import { brand } from '@/config/brand'

export const dynamic = 'force-dynamic'

function GoogleCallbackContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const handleCallback = async () => {
      const code = searchParams.get('code')
      const error_param = searchParams.get('error')

      if (error_param) {
        setError(error_param)
        setLoading(false)
        return
      }

      if (!code) {
        setError('No authorization code received')
        setLoading(false)
        return
      }

      try {
        const response = await authApi.oauthGoogle(code)

        // Store tokens
        useAuthStore.getState().setUser(response.user)
        useAuthStore.getState().setTokens(response.access_token, response.refresh_token)

        // Redirect to home or intended page
        const redirect = searchParams.get('redirect') || '/'
        router.push(redirect)
      } catch (err) {
        console.error('Google OAuth error:', err)
        setError('Failed to authenticate with Google. Please try again.')
        setLoading(false)
      }
    }

    handleCallback()
  }, [searchParams, router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto mb-4"></div>
          <p className="text-muted-foreground">Authenticating with Google...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md">
          <h1 className="text-2xl font-bold mb-4">Authentication Failed</h1>
          <p className="text-muted-foreground mb-6">{error}</p>
          <button
            onClick={() => router.push('/')}
            className="px-4 py-2 bg-accent text-white rounded hover:bg-accent/90"
          >
            Return to Home
          </button>
        </div>
      </div>
    )
  }

  return null
}

export default function GoogleCallbackPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    }>
      <GoogleCallbackContent />
    </Suspense>
  )
}

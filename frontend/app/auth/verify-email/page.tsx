'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { MailCheck, ArrowLeft, RefreshCw } from 'lucide-react'
import { useState, useEffect } from 'react'
import { brand } from '@/config/brand'

export default function VerifyEmailPage() {
  const [status, setStatus] = useState<'loading' | 'success' | 'expired' | 'invalid'>('loading')
  const [isResending, setIsResending] = useState(false)

  useEffect(() => {
    // Simulate verification check
    const timer = setTimeout(() => {
      // In real implementation, check token validity from URL
      setStatus('success')
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  const handleResend = async () => {
    setIsResending(true)
    // Mock resend - replace with actual API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsResending(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md">
        <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-6">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Home
        </Link>

        {status === 'loading' && (
          <div className="text-center space-y-6">
            <div className="flex justify-center">
              <div className="h-12 w-12 bg-card rounded-sm flex items-center justify-center animate-pulse">
                <MailCheck className="h-6 w-6 text-muted-foreground" />
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-semibold mb-2">Verifying Email</h1>
              <p className="text-sm text-muted-foreground">
                Please wait while we verify your email address...
              </p>
            </div>
          </div>
        )}

        {status === 'success' && (
          <div className="text-center space-y-6">
            <div className="flex justify-center">
              <div className="h-12 w-12 bg-accent/10 rounded-sm flex items-center justify-center">
                <MailCheck className="h-6 w-6 text-accent" />
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-semibold mb-2">Email Verified</h1>
              <p className="text-sm text-muted-foreground">
                Your email has been successfully verified. You can now log in to your account.
              </p>
            </div>
            <Button asChild className="w-full">
              <a href="/">Continue to Home</a>
            </Button>
          </div>
        )}

        {status === 'expired' && (
          <div className="text-center space-y-6">
            <div className="flex justify-center">
              <div className="h-12 w-12 bg-destructive/10 rounded-sm flex items-center justify-center">
                <MailCheck className="h-6 w-6 text-destructive" />
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-semibold mb-2">Link Expired</h1>
              <p className="text-sm text-muted-foreground mb-4">
                The verification link has expired. Please request a new verification email.
              </p>
              <Button
                onClick={handleResend}
                disabled={isResending}
                variant="outline"
                className="w-full"
              >
                {isResending ? (
                  <>
                    <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                    Sending...
                  </>
                ) : (
                  'Resend Verification Email'
                )}
              </Button>
            </div>
          </div>
        )}

        {status === 'invalid' && (
          <div className="text-center space-y-6">
            <div className="flex justify-center">
              <div className="h-12 w-12 bg-destructive/10 rounded-sm flex items-center justify-center">
                <MailCheck className="h-6 w-6 text-destructive" />
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-semibold mb-2">Invalid Link</h1>
              <p className="text-sm text-muted-foreground">
                The verification link is invalid. Please check your email for the correct link or request a new one.
              </p>
            </div>
            <Button asChild variant="outline" className="w-full">
              <a href="/auth/forgot-password">Request New Link</a>
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

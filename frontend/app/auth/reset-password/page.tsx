import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { LockKeyhole, ArrowLeft } from 'lucide-react'
import { ResetPasswordForm } from '@/components/forms/reset-password-form'
import { brand } from '@/config/brand'

export const metadata = {
  title: `Reset Password - ${brand.name}`,
  description: 'Reset your password.',
}

export default function ResetPasswordPage() {
  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md">
        <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-6">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Home
        </Link>

        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="h-12 w-12 bg-card rounded-sm flex items-center justify-center">
              <LockKeyhole className="h-6 w-6 text-accent" />
            </div>
          </div>
          <h1 className="text-2xl font-semibold mb-2">Reset Password</h1>
          <p className="text-sm text-muted-foreground">
            Enter your new password below
          </p>
        </div>

        <ResetPasswordForm />
      </div>
    </div>
  )
}

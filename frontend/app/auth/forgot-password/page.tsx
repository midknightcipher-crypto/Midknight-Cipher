import Link from 'next/link'
import { ForgotPasswordForm } from '@/components/forms/forgot-password-form'
import { brand } from '@/config/brand'

export const metadata = {
  title: `Forgot Password - ${brand.name}`,
  description: 'Reset your password.',
}

export default function ForgotPasswordPage() {
  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="text-2xl font-bold tracking-tight">
            {brand.name}
          </Link>
          <h1 className="text-2xl font-semibold mt-4">Forgot password?</h1>
          <p className="text-muted-foreground mt-2">
            Enter your email to receive a reset link
          </p>
        </div>

        <div className="bg-card border border-border rounded-sm p-8">
          <ForgotPasswordForm />
        </div>
      </div>
    </div>
  )
}

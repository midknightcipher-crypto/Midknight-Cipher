'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { authApi } from '@/lib/api/auth/index'
import { useAuthStore } from '@/stores/auth-store'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

const emailOtpSchema = z.object({
  email: z.string().email('Invalid email address'),
})

const otpSchema = z.object({
  otp: z.string().min(6, 'OTP must be 6 digits'),
})

type EmailOtpFormData = z.infer<typeof emailOtpSchema>
type OtpFormData = z.infer<typeof otpSchema>

interface EmailOtpFormProps {
  onSuccess?: () => void
}

export function EmailOtpForm({ onSuccess }: EmailOtpFormProps) {
  const [step, setStep] = useState<'email' | 'otp'>('email')
  const [otpSent, setOtpSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [emailInput, setEmailInput] = useState('')

  const setUser = useAuthStore((state) => state.setUser)
  const setTokens = useAuthStore((state) => state.setTokens)

  const {
    register: registerEmail,
    handleSubmit: handleSubmitEmail,
    formState: { errors },
  } = useForm<EmailOtpFormData>({
    resolver: zodResolver(emailOtpSchema),
  })

  const {
    register: registerOtp,
    handleSubmit: handleSubmitOtp,
    formState: { errors: otpErrors },
  } = useForm<OtpFormData>({
    resolver: zodResolver(otpSchema),
  })

  const handleSendOtp = async (data: EmailOtpFormData) => {
    setLoading(true)
    setEmailInput(data.email)
    try {
      const result = await authApi.sendEmailOtp(data.email)
      setOtpSent(true)
      setStep('otp')
      if (result.otp) {
        console.log('DEV OTP:', result.otp)
      }
    } catch (error) {
      console.error('Failed to send OTP:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyAndLogin = async (data: OtpFormData) => {
    setLoading(true)
    try {
      const response = await authApi.loginWithEmailOtp(emailInput, data.otp)
      setUser(response.user)
      setTokens(response.access_token, response.refresh_token)
      onSuccess?.()
    } catch (error) {
      console.error('Login failed:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      {step === 'email' && (
        <form onSubmit={handleSubmitEmail(handleSendOtp)} className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium">Email Address</label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              {...registerEmail('email')}
              aria-invalid={errors.email ? 'true' : 'false'}
            />
            {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
          </div>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? 'Sending...' : 'Send OTP'}
          </Button>
        </form>
      )}

      {step === 'otp' && (
        <form onSubmit={handleSubmitOtp(handleVerifyAndLogin)} className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="otp" className="text-sm font-medium">Enter OTP</label>
            <Input
              id="otp"
              type="text"
              placeholder="123456"
              maxLength={6}
              {...registerOtp('otp')}
              aria-invalid={otpErrors.otp ? 'true' : 'false'}
            />
            {otpErrors.otp && <p className="text-sm text-destructive">{otpErrors.otp.message}</p>}
            <p className="text-xs text-muted-foreground">
              {otpSent ? 'OTP sent to your email' : ''}
            </p>
          </div>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? 'Verifying...' : 'Verify & Login'}
          </Button>
          <button
            type="button"
            onClick={() => setStep('email')}
            className="w-full text-sm text-muted-foreground hover:text-foreground"
          >
            Change email
          </button>
        </form>
      )}
    </div>
  )
}

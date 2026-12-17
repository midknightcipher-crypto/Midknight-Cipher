'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { authApi } from '@/lib/api/auth/index'
import { useAuthStore } from '@/stores/auth-store'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

const phoneLoginSchema = z.object({
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
})

const otpSchema = z.object({
  otp: z.string().min(6, 'OTP must be 6 digits'),
})

type PhoneLoginFormData = z.infer<typeof phoneLoginSchema>
type OtpFormData = z.infer<typeof otpSchema>

interface PhoneLoginFormProps {
  onSuccess?: () => void
}

export function PhoneLoginForm({ onSuccess }: PhoneLoginFormProps) {
  const [step, setStep] = useState<'phone' | 'otp'>('phone')
  const [otpSent, setOtpSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [phoneInput, setPhoneInput] = useState('')

  const setUser = useAuthStore((state) => state.setUser)
  const setTokens = useAuthStore((state) => state.setTokens)

  const {
    register: registerPhone,
    handleSubmit: handleSubmitPhone,
    formState: { errors },
  } = useForm<PhoneLoginFormData>({
    resolver: zodResolver(phoneLoginSchema),
  })

  const {
    register: registerOtp,
    handleSubmit: handleSubmitOtp,
    formState: { errors: otpErrors },
  } = useForm<OtpFormData>({
    resolver: zodResolver(otpSchema),
  })

  const handleSendOtp = async (data: PhoneLoginFormData) => {
    setLoading(true)
    setPhoneInput(data.phone)
    try {
      const result = await authApi.sendOtp(data.phone)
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
      const response = await authApi.loginWithOtp(phoneInput, data.otp)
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
      {step === 'phone' && (
        <form onSubmit={handleSubmitPhone(handleSendOtp)} className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="phone" className="text-sm font-medium">Phone Number</label>
            <Input
              id="phone"
              type="tel"
              placeholder="+91 98765 43210"
              {...registerPhone('phone')}
              aria-invalid={errors.phone ? 'true' : 'false'}
            />
            {errors.phone && <p className="text-sm text-destructive">{errors.phone.message}</p>}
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
              {otpSent ? 'OTP sent to your phone' : ''}
            </p>
          </div>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? 'Verifying...' : 'Verify & Login'}
          </Button>
          <button
            type="button"
            onClick={() => setStep('phone')}
            className="w-full text-sm text-muted-foreground hover:text-foreground"
          >
            Change phone number
          </button>
        </form>
      )}
    </div>
  )
}

'use client'

import { useState, useEffect } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { X } from 'lucide-react'
import { useAuthModal } from '@/hooks/use-auth-modal'
import { LoginForm } from '@/components/forms/login-form'
import { RegisterForm } from '@/components/forms/register-form'
import { PhoneLoginForm } from '@/components/forms/phone-login-form'
import { EmailOtpForm } from '@/components/forms/email-otp-form'
import { OAuthLogin } from '@/components/auth/oauth-login'

type AuthMode = 'email-login' | 'email-otp' | 'phone-login' | 'register' | 'forgot-password'

interface AuthModalProps {
  isOpen: boolean
  onClose: () => void
}

export function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const { mode: externalMode, callback, closeModal } = useAuthModal()
  const [mode, setMode] = useState<AuthMode>(externalMode)

  useEffect(() => {
    setMode(externalMode)
  }, [externalMode])

  const handleSuccess = () => {
    closeModal()
    callback?.()
  }

  return (
    <Dialog.Root open={isOpen} onOpenChange={onClose}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]" />
        <Dialog.Content className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-background z-50 rounded-lg shadow-2xl animate-[scaleIn_0.2s_ease-out] p-6">
          <Dialog.Close className="absolute right-4 top-4 p-2 hover:bg-accent rounded-full transition-colors">
            <X className="h-5 w-5" />
          </Dialog.Close>

          <Dialog.Title className="sr-only">Authentication</Dialog.Title>

          <div className="space-y-6">
            {/* Tabs */}
            <div className="flex border-b border-border">
              <button
                onClick={() => setMode('email-login')}
                className={`flex-1 pb-3 text-sm font-medium transition-colors ${
                  mode === 'email-login' ? 'text-accent border-b-2 border-accent' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Email
              </button>
              <button
                onClick={() => setMode('email-otp')}
                className={`flex-1 pb-3 text-sm font-medium transition-colors ${
                  mode === 'email-otp' ? 'text-accent border-b-2 border-accent' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Email OTP
              </button>
              <button
                onClick={() => setMode('phone-login')}
                className={`flex-1 pb-3 text-sm font-medium transition-colors ${
                  mode === 'phone-login' ? 'text-accent border-b-2 border-accent' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Phone OTP
              </button>
              <button
                onClick={() => setMode('register')}
                className={`flex-1 pb-3 text-sm font-medium transition-colors ${
                  mode === 'register' ? 'text-accent border-b-2 border-accent' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Register
              </button>
            </div>

            {/* Content */}
            {mode === 'email-login' && (
              <>
                <LoginForm onSuccess={handleSuccess} />
                <OAuthLogin onSuccess={handleSuccess} />
              </>
            )}
            {mode === 'email-otp' && <EmailOtpForm onSuccess={handleSuccess} />}
            {mode === 'phone-login' && <PhoneLoginForm onSuccess={handleSuccess} />}
            {mode === 'register' && (
              <>
                <RegisterForm onSuccess={handleSuccess} />
                <OAuthLogin onSuccess={handleSuccess} />
              </>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

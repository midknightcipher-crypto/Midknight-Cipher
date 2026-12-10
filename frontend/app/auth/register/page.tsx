'use client'

import { useState } from 'react'
import { useRegister } from '@/hooks/use-auth'
import { useAuthStore } from '@/stores/auth-store'
import { useRouter } from 'next/navigation'
import { OAuthLogin } from '@/components/auth/oauth-login'

export default function RegisterPage() {
  const router = useRouter()
  const register = useRegister()
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await register.mutateAsync({ email, password, first_name: firstName, last_name: lastName })
      router.push('/')
    } catch (error) {
      console.error('Registration failed:', error)
    }
  }

  if (isAuthenticated) {
    router.push('/')
    return null
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md p-8 space-y-6">
        <h1 className="text-heading">Register</h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          <input
            type="text"
            placeholder="First Name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className="w-full px-4 py-3 border border-border rounded"
          />
          <input
            type="text"
            placeholder="Last Name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            className="w-full px-4 py-3 border border-border rounded"
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 border border-border rounded"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 border border-border rounded"
            required
          />
          <button
            type="submit"
            disabled={register.isPending}
            className="w-full py-3 bg-accent text-white rounded hover:bg-accent/90"
          >
            {register.isPending ? 'Registering...' : 'Register'}
          </button>
        </form>
        <OAuthLogin />
      </div>
    </div>
  )
}

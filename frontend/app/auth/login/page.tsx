'use client'

import { useState } from 'react'
import { useLogin } from '@/hooks/use-auth'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const router = useRouter()
  const login = useLogin()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await login.mutateAsync({ email, password })
      router.push('/')
    } catch (error) {
      console.error('Login failed:', error)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form onSubmit={handleSubmit} className="w-full max-w-md p-8 space-y-6">
        <h1 className="text-heading">Login</h1>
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
          disabled={login.isPending}
          className="w-full py-3 bg-accent text-white rounded hover:bg-accent/90"
        >
          {login.isPending ? 'Logging in...' : 'Login'}
        </button>
      </form>
    </div>
  )
}

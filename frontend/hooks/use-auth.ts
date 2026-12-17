import { useMutation, useQueryClient } from '@tanstack/react-query'
import { authApi, type LoginRequest, type RegisterRequest, type AuthResponse } from '@/lib/api/auth/index'
import { useAuthStore } from '@/stores/auth-store'

export const useLogin = () => {
  const queryClient = useQueryClient()
  const setUser = useAuthStore((state) => state.setUser)
  const setTokens = useAuthStore((state) => state.setTokens)

  return useMutation({
    mutationFn: (data: LoginRequest) => authApi.login(data),
    onSuccess: (data: AuthResponse) => {
      setUser(data.user)
      setTokens(data.access_token, data.refresh_token)
      queryClient.invalidateQueries({ queryKey: ['user'] })
    },
  })
}

export const useRegister = () => {
  const queryClient = useQueryClient()
  const setUser = useAuthStore((state) => state.setUser)
  const setTokens = useAuthStore((state) => state.setTokens)

  return useMutation({
    mutationFn: (data: RegisterRequest) => authApi.register(data),
    onSuccess: (data: AuthResponse) => {
      setUser(data.user)
      setTokens(data.access_token, data.refresh_token)
      queryClient.invalidateQueries({ queryKey: ['user'] })
    },
  })
}

export const useLogout = () => {
  const queryClient = useQueryClient()
  const clearAuth = useAuthStore((state) => state.clearAuth)
  const refreshToken = useAuthStore((state) => state.refreshToken)

  return useMutation({
    mutationFn: () => {
      if (refreshToken) {
        return authApi.logout(refreshToken)
      }
      return Promise.resolve({ message: 'Logged out' })
    },
    onSuccess: () => {
      clearAuth()
      queryClient.clear()
    },
  })
}

export const useRefreshToken = () => {
  const queryClient = useQueryClient()
  const setTokens = useAuthStore((state) => state.setTokens)
  const refreshToken = useAuthStore((state) => state.refreshToken)

  return useMutation({
    mutationFn: () => {
      if (!refreshToken) {
        throw new Error('No refresh token available')
      }
      return authApi.refresh(refreshToken)
    },
    onSuccess: (data) => {
      setTokens(data.access_token, data.refresh_token)
      queryClient.invalidateQueries({ queryKey: ['user'] })
    },
  })
}

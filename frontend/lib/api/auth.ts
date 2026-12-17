import apiClient from './client'

export interface User {
  id: string
  email: string
  first_name: string | null
  last_name: string | null
  phone: string | null
  is_verified: boolean
  phone_verified: boolean
  role: 'customer' | 'admin'
  created_at: string
  updated_at: string
}

export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  email: string
  password?: string
  first_name?: string
  last_name?: string
  phone?: string
}

export interface SendOtpRequest {
  phone: string
}

export interface VerifyOtpRequest {
  phone: string
  otp: string
}

export interface LoginWithOtpRequest {
  phone: string
  otp: string
}

export interface SendEmailOtpRequest {
  email: string
}

export interface VerifyEmailOtpRequest {
  email: string
  otp: string
}

export interface LoginWithEmailOtpRequest {
  email: string
  otp: string
}

export interface RegisterWithOtpRequest {
  email?: string
  phone?: string
  first_name?: string
  last_name?: string
  otp: string
  auth_method: 'email' | 'phone'
}

export interface AuthResponse {
  user: User
  access_token: string
  refresh_token: string
}

export interface TokenResponse {
  access_token: string
  refresh_token: string
}

export const authApi = {
  register: async (data: RegisterRequest) => {
    const response = await apiClient.post<AuthResponse>('/api/v1/auth/register', data)
    return response.data
  },

  login: async (data: LoginRequest) => {
    const response = await apiClient.post<AuthResponse>('/api/v1/auth/login', data)
    return response.data
  },

  logout: async (refreshToken: string) => {
    const response = await apiClient.post<{ message: string }>('/api/v1/auth/logout', { refresh_token: refreshToken })
    return response.data
  },

  refresh: async (refreshToken: string) => {
    const response = await apiClient.post<TokenResponse>('/api/v1/auth/refresh', { refresh_token: refreshToken })
    return response.data
  },

  verifyEmail: async (token: string) => {
    const response = await apiClient.post<{ message: string }>('/api/v1/auth/verify-email', { token })
    return response.data
  },

  resendVerification: async (email: string) => {
    const response = await apiClient.post<{ message: string }>('/api/v1/auth/resend-verification', { email })
    return response.data
  },

  forgotPassword: async (email: string) => {
    const response = await apiClient.post<{ message: string }>('/api/v1/auth/forgot-password', { email })
    return response.data
  },

  resetPassword: async (token: string, newPassword: string) => {
    const response = await apiClient.post<{ message: string }>('/api/v1/auth/reset-password', { token, new_password: newPassword })
    return response.data
  },

  sendOtp: async (phone: string) => {
    const response = await apiClient.post<{ message: string; otp?: string }>('/api/v1/auth/send-otp', { phone })
    return response.data
  },

  verifyOtp: async (phone: string, otp: string) => {
    const response = await apiClient.post<{ verified: boolean; message: string }>('/api/v1/auth/verify-otp', { phone, otp })
    return response.data
  },

  loginWithOtp: async (phone: string, otp: string) => {
    const response = await apiClient.post<AuthResponse>('/api/v1/auth/login-phone', { phone, otp })
    return response.data
  },

  sendEmailOtp: async (email: string) => {
    const response = await apiClient.post<{ message: string; otp?: string }>('/api/v1/auth/send-email-otp', { email })
    return response.data
  },

  verifyEmailOtp: async (email: string, otp: string) => {
    const response = await apiClient.post<{ verified: boolean; message: string }>('/api/v1/auth/verify-email-otp', { email, otp })
    return response.data
  },

  loginWithEmailOtp: async (email: string, otp: string) => {
    const response = await apiClient.post<AuthResponse>('/api/v1/auth/login-email-otp', { email, otp })
    return response.data
  },

  registerWithOtp: async (data: RegisterWithOtpRequest) => {
    const response = await apiClient.post<AuthResponse>('/api/v1/auth/register-otp', data)
    return response.data
  },

  oauthGoogle: async (code: string) => {
    const response = await apiClient.post<AuthResponse>('/api/v1/auth/oauth/google', { provider: 'google', code })
    return response.data
  },

  oauthApple: async (data: { provider: string; provider_user_id: string; email?: string; first_name?: string; last_name?: string }) => {
    const response = await apiClient.post<AuthResponse>('/api/v1/auth/oauth/apple', data)
    return response.data
  },

  getGoogleAuthUrl: async () => {
    const response = await apiClient.get<{ url: string }>('/api/v1/auth/oauth/google/url')
    return response.data.url
  },
}

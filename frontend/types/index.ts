// Central type exports
export * from './products'
export * from './cart'
export * from './orders'
export * from './reviews'

// User and auth types
export interface User {
  id: string
  email: string
  firstName?: string
  lastName?: string
  phone?: string
  isEmailVerified: boolean
  isActive: boolean
  role: 'customer' | 'admin'
  createdAt: string
  updatedAt: string
}

export interface APIError {
  error: {
    code: string
    message: string
    details?: any
    requestId?: string
  }
}

export interface PaginatedResponse<T> {
  data: T[]
  meta: {
    total: number
    page: number
    limit: number
    totalPages: number
  }
}

export interface SearchResponse<T> {
  results: T[]
  total: number
  query: string
}

import apiClient from './client'

export interface HealthResponse {
  status: string
  app: string
  version: string
  environment: string
}

export const healthCheck = async (): Promise<HealthResponse> => {
  const response = await apiClient.get<HealthResponse>('/health')
  return response.data
}

export const readinessCheck = async (): Promise<HealthResponse> => {
  const response = await apiClient.get<HealthResponse>('/ready')
  return response.data
}

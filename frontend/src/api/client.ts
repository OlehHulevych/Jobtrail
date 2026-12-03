import axios from 'axios'
import { getAccessToken } from './auth'

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: { 'Content-Type': 'application/json' },
})

// Auth endpoints are skipped: an expired token would make the backend reject them.
apiClient.interceptors.request.use((config) => {
  const token = getAccessToken()
  if (token && !config.url?.startsWith('/api/auth/')) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

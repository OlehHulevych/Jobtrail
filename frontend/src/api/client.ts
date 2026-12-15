import axios from 'axios'
import type { InternalAxiosRequestConfig } from 'axios'
import { clearTokens, getAccessToken, getRefreshToken, saveTokens } from './auth'
import type { AuthTokens } from './auth'

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: { 'Content-Type': 'application/json' },
})

const isAuthUrl = (url?: string) => url?.startsWith('/api/auth/') ?? false

// Auth endpoints are skipped: an expired token would make the backend reject them.
apiClient.interceptors.request.use((config) => {
  const token = getAccessToken()
  if (token && !isAuthUrl(config.url)) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// One refresh at a time: the backend revokes a refresh token when it is used.
let refreshing: Promise<string> | null = null

function refreshAccessToken(): Promise<string> {
  refreshing ??= (async () => {
    const refreshToken = getRefreshToken()
    if (!refreshToken) throw new Error('No refresh token')
    const { data } = await apiClient.post<AuthTokens>('/api/auth/refresh', { refreshToken })
    saveTokens(data)
    return data.accessToken
  })().finally(() => {
    refreshing = null
  })
  return refreshing
}

type RetryableConfig = InternalAxiosRequestConfig & { _retried?: boolean }

apiClient.interceptors.response.use(undefined, async (error) => {
  const config: RetryableConfig | undefined = error.config
  if (error.response?.status !== 401 || !config || config._retried || isAuthUrl(config.url)) {
    throw error
  }
  config._retried = true
  try {
    const accessToken = await refreshAccessToken()
    config.headers.Authorization = `Bearer ${accessToken}`
  } catch {
    clearTokens()
    window.location.assign('/login')
    throw error
  }
  return apiClient(config)
})

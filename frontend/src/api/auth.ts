import { apiClient } from './client'

const ACCESS_TOKEN_KEY = 'ajt-access-token'
const REFRESH_TOKEN_KEY = 'ajt-refresh-token'

export interface AuthTokens {
  accessToken: string
  refreshToken: string
}

export function saveTokens(tokens: AuthTokens) {
  localStorage.setItem(ACCESS_TOKEN_KEY, tokens.accessToken)
  localStorage.setItem(REFRESH_TOKEN_KEY, tokens.refreshToken)
}

export function getAccessToken() {
  return localStorage.getItem(ACCESS_TOKEN_KEY)
}

export function getRefreshToken() {
  return localStorage.getItem(REFRESH_TOKEN_KEY)
}

export function clearTokens() {
  localStorage.removeItem(ACCESS_TOKEN_KEY)
  localStorage.removeItem(REFRESH_TOKEN_KEY)
}

export async function login(email: string, password: string): Promise<AuthTokens> {
  const { data } = await apiClient.post<AuthTokens>('/api/auth/login', { email, password })
  return data
}

export async function googleLogin(idToken: string): Promise<AuthTokens> {
  const { data } = await apiClient.post<AuthTokens>('/api/auth/google/login', { idToken })
  return data
}

export async function googleRegister(idToken: string): Promise<void> {
  await apiClient.post('/api/auth/google/register', { idToken })
}

export async function githubLogin(code: string): Promise<AuthTokens> {
  const { data } = await apiClient.post<AuthTokens>('/api/auth/github/login', { code })
  return data
}

export async function githubRegister(code: string): Promise<void> {
  await apiClient.post('/api/auth/github/register', { code })
}

// Tokens are cleared even if the request fails, so the user is always logged out here.
export async function logout(): Promise<void> {
  const refreshToken = getRefreshToken()
  clearTokens()
  if (!refreshToken) return
  try {
    await apiClient.post('/api/auth/logout', { refreshToken })
  } catch {
    // The refresh token stays valid on the backend until it expires.
  }
}

export async function register(name: string, email: string, password: string): Promise<void> {
  await apiClient.post('/api/auth/register', { name, email, password })
}

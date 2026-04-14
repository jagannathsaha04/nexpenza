import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios'
import { useAuthStore } from '@/store/authStore'

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080'

export const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
  timeout: 15_000,
})

// ─── Request interceptor: attach JWT ─────────────────────────────────────────
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const authState = useAuthStore.getState()
    const token = authState.token
    console.log('[ApiClient] ═══════════════════════════════════════════════════')
    console.log('[ApiClient] Request:', config.method?.toUpperCase(), config.url)
    console.log('[ApiClient] Auth state:', { token: token ? 'EXISTS' : 'MISSING', isAuthenticated: authState.isAuthenticated })
    if (token) {
      console.log('[ApiClient] Token found, length:', token.length)
      console.log('[ApiClient] Token preview:', token.substring(0, 50) + '...')
      config.headers.Authorization = `Bearer ${token}`
      console.log('[ApiClient] Authorization header set')
    } else {
      console.warn('[ApiClient] ⚠️ NO TOKEN AVAILABLE - request will likely be rejected')
    }
    console.log('[ApiClient] ═══════════════════════════════════════════════════')
    return config
  },
  (error) => Promise.reject(error)
)

// ─── Response interceptor: handle auth errors ────────────────────────────────
apiClient.interceptors.response.use(
  (response) => {
    const isToken = typeof response.data === 'string' && response.data.startsWith('eyJ')
    console.log('[ApiClient] ✓ Response OK:', response.status, response.config.url)
    if (isToken) {
      console.log('[ApiClient] Token response received:', response.data.substring(0, 30) + '...')
    } else if (typeof response.data === 'object') {
      console.log('[ApiClient] Response data keys:', Object.keys(response.data))
    }
    return response
  },
  (error: AxiosError) => {
    const status = error.response?.status
    const requestUrl = error.config?.url ?? 'unknown-url'
    console.error('[ApiClient] ✗ Response Error:', status, requestUrl)
    console.error('[ApiClient] Error response status:', status)
    console.error('[ApiClient] Error response data:', error.response?.data)
    console.error('[ApiClient] Error message:', error.message)

    const isAuthRoute = requestUrl.includes('/login') || requestUrl.includes('/register')

    // Only logout on unauthenticated responses from protected endpoints.
    // 403 can be a business/authorization error and should not destroy session.
    if (status === 401 && !isAuthRoute) {
      console.log('[ApiClient] 🚨 401 detected on protected route - clearing auth state')
      useAuthStore.getState().logout()
    }
    return Promise.reject(error)
  }
)

// ─── Helper to extract error message ─────────────────────────────────────────
export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data
    if (typeof data === 'string') return data
    if (data?.message) return data.message
    if (data?.error) return data.error
    if (error.message) return error.message
  }
  if (error instanceof Error) return error.message
  return 'An unexpected error occurred'
}

import { apiClient } from './apiClient'
import type { LoginRequest, RegisterRequest } from '@/types'

export const authService = {
  async login(data: LoginRequest): Promise<string> {
    console.log('[AuthService] Attempting login for:', data.username)
    try {
      // Backend returns a raw JWT string
      const res = await apiClient.post<string>('/login', data)
      console.log('[AuthService] Login response received:', typeof res.data, res.data?.substring(0, 20) + '...')
      if (!res.data || typeof res.data !== 'string') {
        throw new Error('Invalid token response')
      }
      return res.data
    } catch (error) {
      console.error('[AuthService] Login error:', error)
      throw error
    }
  },

  async register(data: RegisterRequest): Promise<string> {
    console.log('[AuthService] Attempting registration for:', data.username)
    try {
      const res = await apiClient.post<string>('/register', data)
      console.log('[AuthService] Registration response:', res.data)
      return res.data
    } catch (error) {
      console.error('[AuthService] Registration error:', error)
      throw error
    }
  },
}

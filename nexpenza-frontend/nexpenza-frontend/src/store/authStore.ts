import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface AuthState {
  token: string | null
  username: string | null
  isAuthenticated: boolean
  setAuth: (token: string) => void
  logout: () => void
}

// Decode username from JWT payload (no library needed)
function decodeUsername(token: string): string {
  try {
    const payload = JSON.parse(atob(token.split('.')[1]))
    return payload.sub || 'User'
  } catch {
    return 'User'
  }
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      token: null,
      username: null,
      isAuthenticated: false,

      setAuth: (token: string) => {
        console.log('[AuthStore] setAuth called, token length:', token.length)
        const username = decodeUsername(token)
        console.log('[AuthStore] Decoded username:', username)
        set({ token, username, isAuthenticated: true })
        console.log('[AuthStore] State updated, current store:', get())
      },

      logout: () => {
        console.log('[AuthStore] logout called')
        set({ token: null, username: null, isAuthenticated: false })
        localStorage.removeItem('nexpenza-auth')
      },
    }),
    {
      name: 'nexpenza-auth',
      // Only persist token — username re-derived on load
      partialize: (state) => {
        console.log('[AuthStore] Partializing, token:', state.token ? 'exists' : 'missing')
        return { token: state.token }
      },
      onRehydrateStorage: () => (state) => {
        console.log('[AuthStore] Rehydrating, incoming state:', state)
        if (state?.token) {
          const username = decodeUsername(state.token)
          state.username = username
          state.isAuthenticated = true
          console.log('[AuthStore] Rehydrated with auth:', { username, isAuthenticated: true })
        } else {
          console.log('[AuthStore] Rehydrated but no token found')
          state!.username = null
          state!.isAuthenticated = false
        }
      },
    }
  )
)

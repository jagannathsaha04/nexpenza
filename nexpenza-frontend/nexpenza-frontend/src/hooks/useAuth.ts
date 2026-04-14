import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { authService } from '@/services/authService'
import { useAuthStore } from '@/store/authStore'
import toast from 'react-hot-toast'
import { getErrorMessage } from '@/services/apiClient'
import type { LoginRequest, RegisterRequest } from '@/types'

export function useLogin() {
  const { setAuth } = useAuthStore()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (data: LoginRequest) => authService.login(data),
    onSuccess: (token) => {
      try {
        console.log('[useLogin] Login successful, received token')
        if (!token || typeof token !== 'string') {
          throw new Error('Invalid token from server')
        }
        setAuth(token)
        console.log('[useLogin] Auth state updated')
        toast.success('Welcome back!')
        // Use setTimeout to ensure state is persisted before navigation
        setTimeout(() => {
          console.log('[useLogin] Navigating to dashboard')
          navigate('/dashboard')
        }, 100)
      } catch (err) {
        console.error('[useLogin] Error in onSuccess:', err)
        toast.error('Failed to process login response')
      }
    },
    onError: (err) => {
      const errorMsg = getErrorMessage(err)
      console.error('[useLogin] Login mutation error:', errorMsg)
      toast.error(errorMsg)
    },
  })
}

export function useRegister() {
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (data: RegisterRequest) => authService.register(data),
    onSuccess: (msg) => {
      toast.success(typeof msg === 'string' ? msg : 'Account created! Please login.')
      navigate('/login')
    },
    onError: (err) => toast.error(getErrorMessage(err)),
  })
}

export function useLogout() {
  const { logout } = useAuthStore()
  const navigate = useNavigate()

  return () => {
    logout()
    toast.success('Logged out')
    navigate('/login')
  }
}

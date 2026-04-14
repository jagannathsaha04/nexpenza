import { Navigate, Outlet } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'

export function ProtectedRoute() {
  const { isAuthenticated } = useAuthStore()
  console.log('[ProtectedRoute] Checking auth, isAuthenticated:', isAuthenticated)
  if (!isAuthenticated) {
    console.log('[ProtectedRoute] Not authenticated, redirecting to login')
    return <Navigate to="/login" replace />
  }
  console.log('[ProtectedRoute] Authenticated, rendering outlet')
  return <Outlet />
}

export function GuestRoute() {
  const { isAuthenticated } = useAuthStore()
  console.log('[GuestRoute] Checking auth, isAuthenticated:', isAuthenticated)
  if (isAuthenticated) {
    console.log('[GuestRoute] Already authenticated, redirecting to dashboard')
    return <Navigate to="/dashboard" replace />
  }
  console.log('[GuestRoute] Not authenticated, rendering outlet')
  return <Outlet />
}

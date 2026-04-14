import { lazy, Suspense } from 'react'
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import { ProtectedRoute, GuestRoute } from '@/components/layout/ProtectedRoute'

// Lazy-loaded pages
const LoginPage = lazy(() => import('./pages/LoginPage'))
const RegisterPage = lazy(() => import('./pages/RegisterPage'))
const DashboardPage = lazy(() => import('./pages/DashboardPage'))
const ExpensesPage = lazy(() => import('./pages/ExpensesPage'))
const AnalyticsPage = lazy(() => import('./pages/AnalyticsPage'))
const CategoriesPage = lazy(() => import('./pages/CategoriesPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

function PageLoader() {
  return (
    <div className="flex h-screen items-center justify-center">
      <div className="h-8 w-8 rounded-full border-2 border-accent border-t-transparent animate-spin" />
    </div>
  )
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/dashboard" replace />,
  },
  // Guest routes (redirect to dashboard if logged in)
  {
    element: <GuestRoute />,
    children: [
      { path: '/login', element: <Suspense fallback={<PageLoader />}><LoginPage /></Suspense> },
      { path: '/register', element: <Suspense fallback={<PageLoader />}><RegisterPage /></Suspense> },
    ],
  },
  // Protected routes (redirect to login if not authenticated)
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppLayout />,
        children: [
          { path: '/dashboard', element: <Suspense fallback={<PageLoader />}><DashboardPage /></Suspense> },
          { path: '/expenses', element: <Suspense fallback={<PageLoader />}><ExpensesPage /></Suspense> },
          { path: '/analytics', element: <Suspense fallback={<PageLoader />}><AnalyticsPage /></Suspense> },
          { path: '/categories', element: <Suspense fallback={<PageLoader />}><CategoriesPage /></Suspense> },
        ],
      },
    ],
  },
  { path: '*', element: <Suspense fallback={<PageLoader />}><NotFoundPage /></Suspense> },
])

export function AppRouter() {
  return <RouterProvider router={router} />
}

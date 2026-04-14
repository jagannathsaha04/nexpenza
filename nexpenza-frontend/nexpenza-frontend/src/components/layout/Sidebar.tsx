import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { cn } from '@/utils'
import { useLogout } from '@/hooks/useAuth'
import { useAuthStore } from '@/store/authStore'
import { useThemeStore } from '@/store/themeStore'
import {
  LayoutDashboard,
  Receipt,
  Tag,
  BarChart3,
  LogOut,
  Sun,
  Moon,
  Menu,
  X,
  TrendingUp,
} from 'lucide-react'

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/expenses', label: 'Expenses', icon: Receipt },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/categories', label: 'Categories', icon: Tag },
]

export function Sidebar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { username } = useAuthStore()
  const logout = useLogout()
  const { theme, toggleTheme } = useThemeStore()
  const location = useLocation()

  const initials = (username || 'U')
    .split(/[\s_-]/)
    .map((w) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  const NavItems = () => (
    <nav className="flex-1 space-y-1 px-3">
      {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          onClick={() => setMobileOpen(false)}
          className={({ isActive }) =>
            cn(
              'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150',
              isActive
                ? 'bg-accent/10 text-accent'
                : 'text-text-secondary hover:bg-surface-overlay hover:text-text-primary'
            )
          }
        >
          <Icon className="h-4 w-4 flex-shrink-0" />
          {label}
        </NavLink>
      ))}
    </nav>
  )

  const SidebarContent = () => (
    <div className="flex h-full flex-col">
      {/* Logo */}
      <div className="flex h-16 items-center gap-3 px-6 border-b border-border">
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent/20">
          <TrendingUp className="h-4 w-4 text-accent" />
        </div>
        <span className="font-display text-lg font-bold text-text-primary tracking-tight">
          Nexpenza
        </span>
      </div>

      {/* Nav */}
      <div className="flex flex-1 flex-col gap-6 py-6">
        <NavItems />
      </div>

      {/* Bottom */}
      <div className="border-t border-border p-4 space-y-2">
        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-text-secondary hover:bg-surface-overlay hover:text-text-primary transition-all"
        >
          {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          {theme === 'dark' ? 'Light mode' : 'Dark mode'}
        </button>

        {/* User + logout */}
        <div className="flex items-center gap-3 rounded-xl px-3 py-2.5">
          <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-accent/20 text-xs font-bold text-accent">
            {initials}
          </div>
          <div className="flex-1 min-w-0">
            <p className="truncate text-sm font-medium text-text-primary">{username}</p>
            <p className="text-xs text-text-muted">Free plan</p>
          </div>
          <button
            onClick={logout}
            className="rounded-lg p-1.5 text-text-muted hover:text-danger hover:bg-danger-subtle transition-colors"
            title="Logout"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex w-60 flex-shrink-0 flex-col border-r border-border bg-surface">
        <SidebarContent />
      </aside>

      {/* Mobile hamburger */}
      <button
        className="md:hidden fixed top-4 left-4 z-50 flex h-9 w-9 items-center justify-center rounded-xl bg-surface border border-border shadow-lg"
        onClick={() => setMobileOpen(true)}
      >
        <Menu className="h-4 w-4 text-text-primary" />
      </button>

      {/* Mobile overlay + drawer */}
      {mobileOpen && (
        <>
          <div
            className="md:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-sm animate-fade-in"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="md:hidden fixed left-0 top-0 z-50 h-full w-64 border-r border-border bg-surface shadow-2xl animate-slide-in-right">
            <button
              className="absolute top-4 right-4 rounded-lg p-1.5 text-text-muted hover:bg-surface-overlay"
              onClick={() => setMobileOpen(false)}
            >
              <X className="h-4 w-4" />
            </button>
            <SidebarContent />
          </aside>
        </>
      )}
    </>
  )
}

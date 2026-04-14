import { cn } from '@/utils'
import { CATEGORY_CONFIG } from '@/utils'
import type { Category } from '@/types'

interface BadgeProps {
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'accent'
  children: React.ReactNode
  className?: string
}

export function Badge({ variant = 'default', children, className }: BadgeProps) {
  const variants = {
    default: 'bg-surface-overlay text-text-secondary',
    success: 'bg-success-subtle text-success',
    warning: 'bg-warning-subtle text-warning',
    danger: 'bg-danger-subtle text-danger',
    accent: 'bg-accent-subtle text-accent',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  )
}

interface CategoryBadgeProps {
  category: Category
  className?: string
}

export function CategoryBadge({ category, className }: CategoryBadgeProps) {
  const config = CATEGORY_CONFIG[category]

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium',
        config.bg,
        config.color,
        className
      )}
    >
      <span>{config.emoji}</span>
      {config.label}
    </span>
  )
}

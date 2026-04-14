import { type ReactNode } from 'react'
import { cn } from '@/utils'

interface StatCardProps {
  title: string
  value: string
  subtitle?: string
  icon?: ReactNode
  trend?: { value: number; label: string }
  accentColor?: string
  className?: string
}

export function StatCard({
  title,
  value,
  subtitle,
  icon,
  trend,
  accentColor = 'bg-accent/10 text-accent',
  className,
}: StatCardProps) {
  const isPositive = (trend?.value ?? 0) >= 0

  return (
    <div className={cn('card p-6 group hover:border-accent/30 transition-colors duration-200', className)}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium uppercase tracking-wider text-text-muted">{title}</p>
          <p className="mt-2 text-2xl font-bold font-display text-text-primary tracking-tight truncate">
            {value}
          </p>
          {subtitle && <p className="mt-1 text-xs text-text-muted">{subtitle}</p>}
          {trend && (
            <div className="mt-2 flex items-center gap-1">
              <span
                className={cn(
                  'text-xs font-medium',
                  isPositive ? 'text-success' : 'text-danger'
                )}
              >
                {isPositive ? '↑' : '↓'} {Math.abs(trend.value)}%
              </span>
              <span className="text-xs text-text-muted">{trend.label}</span>
            </div>
          )}
        </div>
        {icon && (
          <div className={cn('flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl text-xl', accentColor)}>
            {icon}
          </div>
        )}
      </div>
    </div>
  )
}

import { useMemo } from 'react'
import { useExpenseStats } from '@/hooks/useExpenses'
import { CategoryBadge } from '@/components/ui/Badge'
import { ChartSkeleton } from '@/components/ui/Skeleton'
import { EmptyState } from '@/components/ui/EmptyState'
import { formatCurrency, computeStats, CATEGORY_CONFIG, CATEGORIES } from '@/utils'
import type { Category } from '@/types'
import { Link } from 'react-router-dom'

export default function CategoriesPage() {
  const { data: expenses, isLoading } = useExpenseStats()
  const stats = useMemo(() => (expenses ? computeStats(expenses) : null), [expenses])

  if (isLoading) {
    return (
      <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-6">
        <div className="h-8 w-40 bg-surface-overlay rounded-lg animate-pulse" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {Array.from({ length: 4 }).map((_, i) => <ChartSkeleton key={i} />)}
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-display font-bold text-text-primary tracking-tight">Categories</h1>
        <p className="text-sm text-text-muted mt-0.5">Overview of your spending categories</p>
      </div>

      {!stats || stats.totalExpenses === 0 ? (
        <EmptyState
          icon="🏷️"
          title="No categories yet"
          description="Your categories will appear here once you add expenses."
          action={
            <Link
              to="/expenses"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-hover transition-colors"
            >
              Add your first expense
            </Link>
          }
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {CATEGORIES.filter((cat) => (stats.byCategory[cat] ?? 0) > 0).map((cat) => {
            const cfg = CATEGORY_CONFIG[cat]
            const amount = stats.byCategory[cat] ?? 0
            const count = expenses?.filter((e) => e.category === cat).length ?? 0
            const pct = stats.totalAmount > 0 ? (amount / stats.totalAmount) * 100 : 0
            const recent = expenses
              ?.filter((e) => e.category === cat)
              .sort((a, b) => {
                const da = a.createdAt ? new Date(a.createdAt).getTime() : 0
                const db = b.createdAt ? new Date(b.createdAt).getTime() : 0
                return db - da
              })
              .slice(0, 3) ?? []

            return (
              <div key={cat} className="card p-6 hover:border-accent/30 transition-colors">
                {/* Header */}
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-2xl text-2xl ${cfg.bg}`}>
                      {cfg.emoji}
                    </div>
                    <div>
                      <h3 className="font-semibold text-text-primary">{cfg.label}</h3>
                      <p className="text-xs text-text-muted">{count} expense{count !== 1 ? 's' : ''}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold font-mono text-text-primary tabular-nums">
                      {formatCurrency(amount)}
                    </p>
                    <p className="text-xs text-text-muted">{pct.toFixed(1)}% of total</p>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="h-1.5 w-full rounded-full bg-surface-overlay overflow-hidden mb-4">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${cfg.color.replace('text-', 'bg-')}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>

                {/* Recent entries */}
                {recent.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-text-muted uppercase tracking-wider">Recent</p>
                    {recent.map((e) => (
                      <div key={e.id} className="flex justify-between items-center text-sm">
                        <span className="text-text-secondary truncate max-w-[60%]">{e.title}</span>
                        <span className="font-mono font-medium text-text-primary tabular-nums text-xs">
                          {formatCurrency(e.amount)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {count === 0 && (
                  <p className="text-sm text-text-muted italic">No expenses in this category</p>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

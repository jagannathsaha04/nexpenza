import { useMemo } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, RadarChart, Radar, PolarGrid,
  PolarAngleAxis, PolarRadiusAxis,
} from 'recharts'
import { useExpenseStats } from '@/hooks/useExpenses'
import { ChartSkeleton, StatCardSkeleton } from '@/components/ui/Skeleton'
import { StatCard } from '@/components/dashboard/StatCard'
import { EmptyState } from '@/components/ui/EmptyState'
import { formatCurrency, computeStats, CATEGORY_CONFIG, CATEGORIES } from '@/utils'
import type { Category } from '@/types'

export default function AnalyticsPage() {
  const { data: expenses, isLoading } = useExpenseStats()
  const stats = useMemo(() => (expenses ? computeStats(expenses) : null), [expenses])

  const categoryData = useMemo(() => {
    if (!stats) return []
    return CATEGORIES.map((cat) => ({
      category: CATEGORY_CONFIG[cat].label,
      amount: stats.byCategory[cat] ?? 0,
      emoji: CATEGORY_CONFIG[cat].emoji,
    })).filter((d) => d.amount > 0)
  }, [stats])

  const radarData = useMemo(() => {
    if (!stats) return []
    const max = Math.max(...Object.values(stats.byCategory))
    return CATEGORIES.map((cat) => ({
      category: CATEGORY_CONFIG[cat].emoji + ' ' + CATEGORY_CONFIG[cat].label,
      value: max > 0 ? Math.round(((stats.byCategory[cat] ?? 0) / max) * 100) : 0,
    }))
  }, [stats])

  if (isLoading) {
    return (
      <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-6">
        <div className="h-8 w-40 bg-surface-overlay rounded-lg animate-pulse" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {Array.from({ length: 3 }).map((_, i) => <StatCardSkeleton key={i} />)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <ChartSkeleton />
          <ChartSkeleton />
        </div>
      </div>
    )
  }

  if (!stats || stats.totalExpenses === 0) {
    return (
      <div className="p-6 md:p-8 max-w-7xl mx-auto">
        <EmptyState
          icon="📊"
          title="No analytics yet"
          description="Add some expenses to see detailed analytics and insights."
        />
      </div>
    )
  }

  const topCategory = (Object.entries(stats.byCategory) as [Category, number][])
    .sort((a, b) => b[1] - a[1])[0]

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-display font-bold text-text-primary tracking-tight">Analytics</h1>
        <p className="text-sm text-text-muted mt-0.5">Deep dive into your spending patterns</p>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          title="Total Spent"
          value={formatCurrency(stats.totalAmount)}
          icon="💰"
        />
        <StatCard
          title="Avg per Transaction"
          value={formatCurrency(stats.avgExpense)}
          icon="📐"
          accentColor="bg-blue-500/10 text-blue-500"
        />
        <StatCard
          title="Top Category"
          value={topCategory ? CATEGORY_CONFIG[topCategory[0]].label : '—'}
          subtitle={topCategory ? formatCurrency(topCategory[1]) : ''}
          icon={topCategory ? CATEGORY_CONFIG[topCategory[0]].emoji : '🏆'}
          accentColor="bg-orange-500/10 text-orange-500"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Category bar */}
        <div className="card p-6">
          <h3 className="text-sm font-semibold text-text-primary mb-1">Spending by Category</h3>
          <p className="text-xs text-text-muted mb-6">Total amount per category</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={categoryData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="category" tick={{ fontSize: 11, fill: 'hsl(215 16% 45%)' }} axisLine={false} tickLine={false} />
              <YAxis tickFormatter={(v) => `₹${(v/1000).toFixed(0)}k`} tick={{ fontSize: 11, fill: 'hsl(215 16% 45%)' }} axisLine={false} tickLine={false} width={45} />
              <Tooltip
                contentStyle={{ background: 'hsl(222 39% 12%)', border: '1px solid hsl(222 20% 20%)', borderRadius: '12px', fontSize: '12px', color: 'hsl(210 40% 96%)' }}
                formatter={(v: number) => [formatCurrency(v), 'Spent']}
              />
              <Bar dataKey="amount" fill="#7c3aed" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Radar */}
        <div className="card p-6">
          <h3 className="text-sm font-semibold text-text-primary mb-1">Category Balance</h3>
          <p className="text-xs text-text-muted mb-4">Relative spending across categories</p>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(255,255,255,0.08)" />
              <PolarAngleAxis dataKey="category" tick={{ fontSize: 10, fill: 'hsl(215 16% 45%)' }} />
              <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
              <Radar dataKey="value" stroke="#7c3aed" fill="#7c3aed" fillOpacity={0.25} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Monthly breakdown */}
      {stats.monthlyTotals.length > 0 && (
        <div className="card p-6">
          <h3 className="text-sm font-semibold text-text-primary mb-1">Monthly Breakdown</h3>
          <p className="text-xs text-text-muted mb-6">Spending over recent months</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={stats.monthlyTotals} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'hsl(215 16% 45%)' }} axisLine={false} tickLine={false} />
              <YAxis tickFormatter={(v) => `₹${(v/1000).toFixed(0)}k`} tick={{ fontSize: 11, fill: 'hsl(215 16% 45%)' }} axisLine={false} tickLine={false} width={45} />
              <Tooltip
                contentStyle={{ background: 'hsl(222 39% 12%)', border: '1px solid hsl(222 20% 20%)', borderRadius: '12px', fontSize: '12px', color: 'hsl(210 40% 96%)' }}
                formatter={(v: number) => [formatCurrency(v), 'Spent']}
              />
              <Bar dataKey="amount" fill="#3b82f6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Category breakdown table */}
      <div className="card overflow-hidden">
        <div className="px-6 py-4 border-b border-border">
          <h3 className="text-sm font-semibold text-text-primary">Category Breakdown</h3>
        </div>
        <div className="divide-y divide-border/50">
          {(Object.entries(stats.byCategory) as [Category, number][])
            .sort((a, b) => b[1] - a[1])
            .map(([cat, amount]) => {
              const pct = stats.totalAmount > 0 ? (amount / stats.totalAmount) * 100 : 0
              const cfg = CATEGORY_CONFIG[cat]
              return (
                <div key={cat} className="flex items-center gap-4 px-6 py-4">
                  <div className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl text-lg ${cfg.bg}`}>
                    {cfg.emoji}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between mb-1.5">
                      <span className="text-sm font-medium text-text-primary">{cfg.label}</span>
                      <span className="text-sm font-semibold font-mono text-text-primary tabular-nums">
                        {formatCurrency(amount)}
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-surface-overlay overflow-hidden">
                      <div
                        className="h-full rounded-full bg-accent transition-all duration-700"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <p className="text-xs text-text-muted mt-1">{pct.toFixed(1)}% of total</p>
                  </div>
                </div>
              )
            })}
        </div>
      </div>
    </div>
  )
}

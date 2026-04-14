import { useMemo, useState } from 'react'
import { Plus } from 'lucide-react'
import { useExpenseStats, useCreateExpense } from '@/hooks/useExpenses'
import { StatCard } from '@/components/dashboard/StatCard'
import { MonthlyChart, CategoryChart } from '@/components/dashboard/Charts'
import { StatCardSkeleton, ChartSkeleton, ExpenseRowSkeleton } from '@/components/ui/Skeleton'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { CategoryBadge } from '@/components/ui/Badge'
import { ExpenseForm } from '@/components/expenses/ExpenseForm'
import { EmptyState } from '@/components/ui/EmptyState'
import { useAuthStore } from '@/store/authStore'
import { formatCurrency, formatDate, computeStats } from '@/utils'
import type { ExpenseRequest } from '@/types'

export default function DashboardPage() {
  const { username } = useAuthStore()
  const [addOpen, setAddOpen] = useState(false)
  const { data: expenses, isLoading } = useExpenseStats()
  const createMutation = useCreateExpense()

  const stats = useMemo(() => (expenses ? computeStats(expenses) : null), [expenses])

  async function handleCreate(data: ExpenseRequest) {
    await createMutation.mutateAsync(data)
    setAddOpen(false)
  }

  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-text-muted">{greeting}</p>
          <h1 className="text-2xl md:text-3xl font-display font-bold text-text-primary tracking-tight">
            {username} 👋
          </h1>
        </div>
        <Button
          icon={<Plus className="h-4 w-4" />}
          onClick={() => setAddOpen(true)}
          size="md"
        >
          Add Expense
        </Button>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {isLoading ? (
          Array.from({ length: 4 }).map((_, i) => <StatCardSkeleton key={i} />)
        ) : (
          <>
            <StatCard
              title="Total Spent"
              value={formatCurrency(stats?.totalAmount ?? 0)}
              subtitle="All time"
              icon="💰"
              accentColor="bg-accent/10 text-accent"
            />
            <StatCard
              title="Total Expenses"
              value={String(stats?.totalExpenses ?? 0)}
              subtitle="Transactions recorded"
              icon="📋"
              accentColor="bg-blue-500/10 text-blue-500"
            />
            <StatCard
              title="Avg. Expense"
              value={formatCurrency(stats?.avgExpense ?? 0)}
              subtitle="Per transaction"
              icon="📊"
              accentColor="bg-orange-500/10 text-orange-500"
            />
            <StatCard
              title="Top Category"
              value={
                stats?.byCategory
                  ? (Object.entries(stats.byCategory).sort((a, b) => b[1] - a[1])[0]?.[0] ?? '—')
                  : '—'
              }
              subtitle="Highest spending"
              icon="🏆"
              accentColor="bg-success/10 text-success"
            />
          </>
        )}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {isLoading ? (
          <>
            <ChartSkeleton />
            <ChartSkeleton />
          </>
        ) : !stats || stats.totalExpenses === 0 ? (
          <div className="lg:col-span-2">
            <EmptyState
              icon="📈"
              title="No data to display"
              description="Add some expenses to see your spending charts."
            />
          </div>
        ) : (
          <>
            <MonthlyChart data={stats.monthlyTotals} />
            <CategoryChart data={stats.byCategory} />
          </>
        )}
      </div>

      {/* Recent Expenses */}
      <div>
        <h2 className="text-base font-semibold text-text-primary mb-4">Recent Expenses</h2>
        <div className="card overflow-hidden">
          {isLoading ? (
            Array.from({ length: 5 }).map((_, i) => <ExpenseRowSkeleton key={i} />)
          ) : !stats?.recentExpenses.length ? (
            <EmptyState icon="💸" title="No expenses yet" className="py-10" />
          ) : (
            <div className="divide-y divide-border/50">
              {stats.recentExpenses.map((expense) => (
                <div
                  key={expense.id}
                  className="flex items-center gap-4 px-5 py-4 hover:bg-surface-subtle transition-colors"
                >
                  <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-surface-overlay text-lg">
                    {expense.category === 'FOOD' ? '🍽️' :
                     expense.category === 'TRAVEL' ? '✈️' :
                     expense.category === 'ENTERTAINMENT' ? '🎬' : '📦'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-text-primary truncate">{expense.title}</p>
                    <p className="text-xs text-text-muted">{formatDate(expense.createdAt)}</p>
                  </div>
                  <CategoryBadge category={expense.category} className="hidden sm:inline-flex" />
                  <p className="text-sm font-semibold font-mono text-text-primary tabular-nums">
                    {formatCurrency(expense.amount)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Add Expense Modal */}
      <Modal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        title="New Expense"
        description="Record a new expense to your account."
      >
        <ExpenseForm
          onSubmit={handleCreate}
          onCancel={() => setAddOpen(false)}
          loading={createMutation.isPending}
        />
      </Modal>
    </div>
  )
}

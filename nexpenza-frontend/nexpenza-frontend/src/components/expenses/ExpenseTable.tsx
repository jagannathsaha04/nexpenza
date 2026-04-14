import { useState } from 'react'
import { Pencil, Trash2, ChevronLeft, ChevronRight } from 'lucide-react'
import { CategoryBadge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Modal, ConfirmModal } from '@/components/ui/Modal'
import { ExpenseRowSkeleton } from '@/components/ui/Skeleton'
import { EmptyState } from '@/components/ui/EmptyState'
import { ExpenseForm } from './ExpenseForm'
import { useDeleteExpense, useUpdateExpense } from '@/hooks/useExpenses'
import { formatCurrency, formatDate } from '@/utils'
import type { Expense, ExpenseRequest, PageResponse } from '@/types'

interface ExpenseTableProps {
  data: PageResponse<Expense> | undefined
  isLoading: boolean
  page: number
  onPageChange: (page: number) => void
}

export function ExpenseTable({ data, isLoading, page, onPageChange }: ExpenseTableProps) {
  const [editTarget, setEditTarget] = useState<Expense | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<Expense | null>(null)

  const deleteMutation = useDeleteExpense()
  const updateMutation = useUpdateExpense()

  async function handleUpdate(formData: ExpenseRequest) {
    if (!editTarget) return
    await updateMutation.mutateAsync({ id: editTarget.id, data: formData })
    setEditTarget(null)
  }

  async function handleDelete() {
    if (!deleteTarget) return
    await deleteMutation.mutateAsync(deleteTarget.id)
    setDeleteTarget(null)
  }

  if (isLoading) {
    return (
      <div className="card overflow-hidden">
        {Array.from({ length: 5 }).map((_, i) => (
          <ExpenseRowSkeleton key={i} />
        ))}
      </div>
    )
  }

  if (!data || data.empty) {
    return (
      <EmptyState
        icon="💸"
        title="No expenses yet"
        description="Add your first expense to start tracking your spending."
      />
    )
  }

  return (
    <>
      <div className="card overflow-hidden">
        {/* Header */}
        <div className="hidden md:grid grid-cols-[1fr_120px_160px_120px_80px] gap-4 px-5 py-3 border-b border-border text-xs font-medium text-text-muted uppercase tracking-wider">
          <span>Description</span>
          <span className="text-right">Amount</span>
          <span>Category</span>
          <span>Date</span>
          <span />
        </div>

        {/* Rows */}
        <div className="divide-y divide-border/50">
          {data.content.map((expense) => (
            <div
              key={expense.id}
              className="grid grid-cols-[1fr_auto] md:grid-cols-[1fr_120px_160px_120px_80px] items-center gap-4 px-5 py-4 hover:bg-surface-subtle transition-colors duration-100 animate-fade-in"
            >
              {/* Title */}
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-text-primary">{expense.title}</p>
                {/* Mobile: show category inline */}
                <div className="md:hidden mt-1 flex items-center gap-2">
                  <CategoryBadge category={expense.category} />
                  <span className="text-xs text-text-muted">{formatDate(expense.createdAt)}</span>
                </div>
              </div>

              {/* Amount */}
              <p className="text-right text-sm font-semibold font-mono text-text-primary tabular-nums">
                {formatCurrency(expense.amount)}
              </p>

              {/* Category (desktop) */}
              <div className="hidden md:block">
                <CategoryBadge category={expense.category} />
              </div>

              {/* Date (desktop) */}
              <p className="hidden md:block text-sm text-text-muted">{formatDate(expense.createdAt)}</p>

              {/* Actions */}
              <div className="flex items-center gap-1 justify-end">
                <button
                  onClick={() => setEditTarget(expense)}
                  className="rounded-lg p-1.5 text-text-muted hover:text-accent hover:bg-accent-subtle transition-colors"
                  title="Edit"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => setDeleteTarget(expense)}
                  className="rounded-lg p-1.5 text-text-muted hover:text-danger hover:bg-danger-subtle transition-colors"
                  title="Delete"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {data.totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-border px-5 py-3">
            <p className="text-xs text-text-muted">
              Page {data.number + 1} of {data.totalPages} · {data.totalElements} expenses
            </p>
            <div className="flex gap-1">
              <Button
                size="sm"
                variant="outline"
                onClick={() => onPageChange(page - 1)}
                disabled={data.first}
                icon={<ChevronLeft className="h-3.5 w-3.5" />}
              >
                Prev
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => onPageChange(page + 1)}
                disabled={data.last}
              >
                Next
                <ChevronRight className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Edit Modal */}
      <Modal
        open={!!editTarget}
        onClose={() => setEditTarget(null)}
        title="Edit Expense"
        description="Update the details of this expense."
      >
        <ExpenseForm
          mode="edit"
          defaultValues={editTarget ?? undefined}
          onSubmit={handleUpdate}
          onCancel={() => setEditTarget(null)}
          loading={updateMutation.isPending}
        />
      </Modal>

      {/* Delete Confirm */}
      <ConfirmModal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Expense"
        message={`Are you sure you want to delete "${deleteTarget?.title}"? This action cannot be undone.`}
        loading={deleteMutation.isPending}
      />
    </>
  )
}

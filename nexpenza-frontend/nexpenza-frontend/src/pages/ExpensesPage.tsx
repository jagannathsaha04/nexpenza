import { useState } from 'react'
import { Plus } from 'lucide-react'
import { useExpenses, useCreateExpense } from '@/hooks/useExpenses'
import { ExpenseTable } from '@/components/expenses/ExpenseTable'
import { FilterBar } from '@/components/expenses/FilterBar'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { ExpenseForm } from '@/components/expenses/ExpenseForm'
import type { ExpenseFilters, ExpenseRequest } from '@/types'

const DEFAULT_FILTERS: ExpenseFilters = {
  page: 0,
  size: 10,
}

export default function ExpensesPage() {
  const [filters, setFilters] = useState<ExpenseFilters>(DEFAULT_FILTERS)
  const [addOpen, setAddOpen] = useState(false)

  const { data, isLoading, isFetching } = useExpenses(filters)
  const createMutation = useCreateExpense()

  function handleFilterChange(partial: Partial<ExpenseFilters>) {
    setFilters((prev) => ({ ...prev, ...partial, page: 0 }))
  }

  function handleReset() {
    setFilters(DEFAULT_FILTERS)
  }

  async function handleCreate(formData: ExpenseRequest) {
    console.log('[ExpensesPage] handleCreate called with:', formData)
    try {
      await createMutation.mutateAsync(formData)
      console.log('[ExpensesPage] Expense created, closing modal')
      setAddOpen(false)
    } catch (err) {
      console.error('[ExpensesPage] Error creating expense:', err)
      // Modal stays open so user can retry
    }
  }

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-text-primary tracking-tight">
            Expenses
          </h1>
          <p className="text-sm text-text-muted mt-0.5">
            {data ? `${data.totalElements} total expenses` : 'Manage your expenses'}
          </p>
        </div>
        <Button icon={<Plus className="h-4 w-4" />} onClick={() => setAddOpen(true)}>
          Add Expense
        </Button>
      </div>

      {/* Filters */}
      <FilterBar filters={filters} onChange={handleFilterChange} onReset={handleReset} />

      {/* Table */}
      <div className={isFetching && !isLoading ? 'opacity-70 transition-opacity' : ''}>
        <ExpenseTable
          data={data}
          isLoading={isLoading}
          page={filters.page ?? 0}
          onPageChange={(page) => setFilters((prev) => ({ ...prev, page }))}
        />
      </div>

      {/* Add Modal */}
      <Modal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        title="New Expense"
        description="Fill in the details below to record a new expense."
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

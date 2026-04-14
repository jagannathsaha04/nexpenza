import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { expenseService } from '@/services/expenseService'
import type { ExpenseFilters, ExpenseRequest } from '@/types'
import toast from 'react-hot-toast'
import { getErrorMessage } from '@/services/apiClient'

export const EXPENSE_KEYS = {
  all: ['expenses'] as const,
  lists: () => [...EXPENSE_KEYS.all, 'list'] as const,
  list: (filters: ExpenseFilters) => [...EXPENSE_KEYS.lists(), filters] as const,
  stats: () => [...EXPENSE_KEYS.all, 'stats'] as const,
  detail: (id: number) => [...EXPENSE_KEYS.all, 'detail', id] as const,
}

export function useExpenses(filters: ExpenseFilters) {
  return useQuery({
    queryKey: EXPENSE_KEYS.list(filters),
    queryFn: () => expenseService.getAll(filters),
    placeholderData: (prev) => prev,
    staleTime: 30_000,
  })
}

export function useExpenseStats() {
  return useQuery({
    queryKey: EXPENSE_KEYS.stats(),
    queryFn: () => expenseService.getAllForStats(),
    staleTime: 60_000,
  })
}

export function useCreateExpense() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data: ExpenseRequest) => {
      console.log('[useCreateExpense] Creating expense:', data)
      return expenseService.create(data)
    },
    onSuccess: () => {
      console.log('[useCreateExpense] Expense created successfully')
      qc.invalidateQueries({ queryKey: EXPENSE_KEYS.all })
      toast.success('Expense added successfully!')
    },
    onError: (err) => {
      const errorMsg = getErrorMessage(err)
      console.error('[useCreateExpense] Error creating expense:', errorMsg)
      toast.error(errorMsg)
    },
  })
}

export function useUpdateExpense() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: ExpenseRequest }) =>
      expenseService.update(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: EXPENSE_KEYS.all })
      toast.success('Expense updated!')
    },
    onError: (err) => toast.error(getErrorMessage(err)),
  })
}

export function useDeleteExpense() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => expenseService.delete(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: EXPENSE_KEYS.all })
      toast.success('Expense deleted')
    },
    onError: (err) => toast.error(getErrorMessage(err)),
  })
}

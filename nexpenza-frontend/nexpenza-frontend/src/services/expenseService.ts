import { apiClient } from './apiClient'
import type { Expense, ExpenseRequest, ExpenseFilters, PageResponse } from '@/types'

export const expenseService = {
  async getAll(filters: ExpenseFilters = {}): Promise<PageResponse<Expense>> {
    const params: Record<string, string | number> = {}

    if (filters.category) params.category = filters.category
    if (filters.minAmount !== '' && filters.minAmount !== undefined)
      params.minAmount = filters.minAmount
    if (filters.maxAmount !== '' && filters.maxAmount !== undefined)
      params.maxAmount = filters.maxAmount
    if (filters.startDate) params.startDate = filters.startDate
    if (filters.endDate) params.endDate = filters.endDate

    params.page = filters.page ?? 0
    params.size = filters.size ?? 10
    if (filters.sort) params.sort = filters.sort

    const res = await apiClient.get<PageResponse<Expense>>('/expenses', { params })
    return res.data
  },

  async getById(id: number): Promise<Expense> {
    const res = await apiClient.get<Expense>(`/expenses/${id}`)
    return res.data
  },

  async create(data: ExpenseRequest): Promise<Expense> {
    const res = await apiClient.post<Expense>('/expenses', data)
    return res.data
  },

  async update(id: number, data: ExpenseRequest): Promise<Expense> {
    const res = await apiClient.put<Expense>(`/expenses/${id}`, data)
    return res.data
  },

  async delete(id: number): Promise<void> {
    await apiClient.delete(`/expenses/${id}`)
  },

  // Fetch all pages to compute dashboard stats
  async getAllForStats(): Promise<Expense[]> {
    const firstPage = await expenseService.getAll({ page: 0, size: 200 })
    if (firstPage.totalPages <= 1) return firstPage.content

    const remaining = await Promise.all(
      Array.from({ length: firstPage.totalPages - 1 }, (_, i) =>
        expenseService.getAll({ page: i + 1, size: 200 })
      )
    )
    return [...firstPage.content, ...remaining.flatMap((p) => p.content)]
  },
}

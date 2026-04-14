import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { format, parseISO } from 'date-fns'
import type { Category, Expense } from '@/types'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount)
}

export function formatDate(dateStr?: string): string {
  if (!dateStr) return '—'
  try {
    return format(parseISO(dateStr), 'MMM d, yyyy')
  } catch {
    return dateStr
  }
}

export function formatDateTime(dateStr?: string): string {
  if (!dateStr) return '—'
  try {
    return format(parseISO(dateStr), 'MMM d, yyyy • h:mm a')
  } catch {
    return dateStr
  }
}

export const CATEGORY_CONFIG: Record<
  Category,
  { label: string; emoji: string; color: string; bg: string }
> = {
  HOUSING_LIVING: {
    label: 'Housing & Living',
    emoji: '🏠',
    color: 'text-blue-600',
    bg: 'bg-blue-600/10',
  },
  UTILITIES: {
    label: 'Utilities',
    emoji: '💡',
    color: 'text-yellow-500',
    bg: 'bg-yellow-500/10',
  },
  FOOD_DINING: {
    label: 'Food & Dining',
    emoji: '🍽️',
    color: 'text-orange-500',
    bg: 'bg-orange-500/10',
  },
  GROCERIES: {
    label: 'Groceries',
    emoji: '🛒',
    color: 'text-green-500',
    bg: 'bg-green-500/10',
  },
  TRANSPORTATION: {
    label: 'Transportation',
    emoji: '🚗',
    color: 'text-indigo-500',
    bg: 'bg-indigo-500/10',
  },
  SHOPPING: {
    label: 'Shopping',
    emoji: '🛍️',
    color: 'text-pink-500',
    bg: 'bg-pink-500/10',
  },
  HEALTH_MEDICAL: {
    label: 'Health & Medical',
    emoji: '⚕️',
    color: 'text-red-500',
    bg: 'bg-red-500/10',
  },
  EDUCATION_DEVELOPMENT: {
    label: 'Education & Self-Development',
    emoji: '📚',
    color: 'text-purple-500',
    bg: 'bg-purple-500/10',
  },
  ENTERTAINMENT_LEISURE: {
    label: 'Entertainment & Leisure',
    emoji: '🎬',
    color: 'text-violet-500',
    bg: 'bg-violet-500/10',
  },
  WORK_BUSINESS: {
    label: 'Work / Business',
    emoji: '💼',
    color: 'text-slate-500',
    bg: 'bg-slate-500/10',
  },
  FINANCIAL: {
    label: 'Financial',
    emoji: '💰',
    color: 'text-green-600',
    bg: 'bg-green-600/10',
  },
  FAMILY_PERSONAL: {
    label: 'Family & Personal',
    emoji: '👨‍👩‍👧‍👦',
    color: 'text-rose-500',
    bg: 'bg-rose-500/10',
  },
  TRAVEL: {
    label: 'Travel',
    emoji: '✈️',
    color: 'text-cyan-500',
    bg: 'bg-cyan-500/10',
  },
  BILLS_SUBSCRIPTIONS: {
    label: 'Bills & Subscriptions',
    emoji: '📋',
    color: 'text-amber-500',
    bg: 'bg-amber-500/10',
  },
  DONATIONS_CHARITY: {
    label: 'Donations & Charity',
    emoji: '❤️',
    color: 'text-red-600',
    bg: 'bg-red-600/10',
  },
  MISCELLANEOUS: {
    label: 'Miscellaneous',
    emoji: '📦',
    color: 'text-text-secondary',
    bg: 'bg-surface-overlay',
  },
}

export const CATEGORIES: Category[] = ['HOUSING_LIVING', 'UTILITIES', 'FOOD_DINING', 'GROCERIES', 'TRANSPORTATION', 'SHOPPING', 'HEALTH_MEDICAL', 'EDUCATION_DEVELOPMENT', 'ENTERTAINMENT_LEISURE', 'WORK_BUSINESS', 'FINANCIAL', 'FAMILY_PERSONAL', 'TRAVEL', 'BILLS_SUBSCRIPTIONS', 'DONATIONS_CHARITY', 'MISCELLANEOUS']

export function computeStats(expenses: Expense[]) {
  const totalAmount = expenses.reduce((sum, e) => sum + e.amount, 0)
  const avgExpense = expenses.length > 0 ? totalAmount / expenses.length : 0

  const byCategory = expenses.reduce(
    (acc, e) => {
      acc[e.category] = (acc[e.category] || 0) + e.amount
      return acc
    },
    {} as Record<Category, number>
  )

  // Monthly totals (last 6 months)
  const monthlyMap = new Map<string, number>()
  for (const expense of expenses) {
    if (!expense.createdAt) continue
    try {
      const month = format(parseISO(expense.createdAt), 'MMM yyyy')
      monthlyMap.set(month, (monthlyMap.get(month) || 0) + expense.amount)
    } catch {
      // skip
    }
  }

  const monthlyTotals = Array.from(monthlyMap.entries())
    .map(([month, amount]) => ({ month, amount }))
    .slice(-6)

  const recentExpenses = [...expenses]
    .sort((a, b) => {
      const da = a.createdAt ? new Date(a.createdAt).getTime() : 0
      const db = b.createdAt ? new Date(b.createdAt).getTime() : 0
      return db - da
    })
    .slice(0, 5)

  return {
    totalExpenses: expenses.length,
    totalAmount,
    byCategory,
    monthlyTotals,
    recentExpenses,
    avgExpense,
  }
}

export function truncate(str: string, n: number) {
  return str.length > n ? str.slice(0, n) + '…' : str
}

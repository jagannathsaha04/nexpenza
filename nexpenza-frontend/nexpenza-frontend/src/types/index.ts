// ─── Auth ────────────────────────────────────────────────────────────────────

export interface LoginRequest {
  username: string
  password: string
}

export interface RegisterRequest {
  username: string
  password: string
}

export interface AuthResponse {
  token: string
}

export interface User {
  username: string
  role: Role
}

export type Role = 'USER' | 'ADMIN'

// ─── Expense ─────────────────────────────────────────────────────────────────

export type Category = 'HOUSING_LIVING' | 'UTILITIES' | 'FOOD_DINING' | 'GROCERIES' | 'TRANSPORTATION' | 'SHOPPING' | 'HEALTH_MEDICAL' | 'EDUCATION_DEVELOPMENT' | 'ENTERTAINMENT_LEISURE' | 'WORK_BUSINESS' | 'FINANCIAL' | 'FAMILY_PERSONAL' | 'TRAVEL' | 'BILLS_SUBSCRIPTIONS' | 'DONATIONS_CHARITY' | 'MISCELLANEOUS'

export interface Expense {
  id: number
  title: string
  amount: number
  category: Category
  createdAt?: string
  updatedAt?: string
}

export interface ExpenseRequest {
  title: string
  amount: number
  category: Category
}

export interface ExpenseFilters {
  category?: Category | ''
  minAmount?: number | ''
  maxAmount?: number | ''
  startDate?: string
  endDate?: string
  page?: number
  size?: number
  sort?: string
}

// Spring Data Page response
export interface PageResponse<T> {
  content: T[]
  totalElements: number
  totalPages: number
  size: number
  number: number
  first: boolean
  last: boolean
  empty: boolean
}

// ─── UI ──────────────────────────────────────────────────────────────────────

export interface SelectOption<T = string> {
  label: string
  value: T
}

export interface DashboardStats {
  totalExpenses: number
  totalAmount: number
  byCategory: Record<Category, number>
  monthlyTotals: { month: string; amount: number }[]
  recentExpenses: Expense[]
  avgExpense: number
}

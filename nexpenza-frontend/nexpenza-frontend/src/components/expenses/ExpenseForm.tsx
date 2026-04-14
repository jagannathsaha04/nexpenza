import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Button } from '@/components/ui/Button'
import { CATEGORIES, CATEGORY_CONFIG } from '@/utils'
import type { Expense, ExpenseRequest } from '@/types'

const schema = z.object({
  title: z.string().min(1, 'Title is required').max(100, 'Title too long'),
  amount: z.coerce
    .number({ invalid_type_error: 'Must be a number' })
    .positive('Amount must be positive')
    .max(1_000_000, 'Amount too large'),
  category: z.enum(['HOUSING_LIVING', 'UTILITIES', 'FOOD_DINING', 'GROCERIES', 'TRANSPORTATION', 'SHOPPING', 'HEALTH_MEDICAL', 'EDUCATION_DEVELOPMENT', 'ENTERTAINMENT_LEISURE', 'WORK_BUSINESS', 'FINANCIAL', 'FAMILY_PERSONAL', 'TRAVEL', 'BILLS_SUBSCRIPTIONS', 'DONATIONS_CHARITY', 'MISCELLANEOUS'], {
    required_error: 'Category is required',
  }),
})

type FormValues = z.infer<typeof schema>

interface ExpenseFormProps {
  onSubmit: (data: ExpenseRequest) => void
  onCancel: () => void
  defaultValues?: Partial<Expense>
  loading?: boolean
  mode?: 'create' | 'edit'
}

export function ExpenseForm({
  onSubmit,
  onCancel,
  defaultValues,
  loading,
  mode = 'create',
}: ExpenseFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: defaultValues?.title || '',
      amount: defaultValues?.amount || undefined,
      category: defaultValues?.category || undefined,
    },
  })

  useEffect(() => {
    if (defaultValues) {
      reset({
        title: defaultValues.title || '',
        amount: defaultValues.amount,
        category: defaultValues.category,
      })
    }
  }, [defaultValues, reset])

  const categoryOptions = CATEGORIES.map((c) => ({
    value: c,
    label: `${CATEGORY_CONFIG[c].emoji} ${CATEGORY_CONFIG[c].label}`,
  }))

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <Input
        label="Title"
        placeholder="e.g., Lunch at Zomato"
        error={errors.title?.message}
        {...register('title')}
      />

      <Input
        label="Amount (₹)"
        type="number"
        step="0.01"
        placeholder="0.00"
        error={errors.amount?.message}
        {...register('amount')}
      />

      <Select
        label="Category"
        placeholder="Select a category"
        options={categoryOptions}
        error={errors.category?.message}
        {...register('category')}
      />

      <div className="flex justify-end gap-3 pt-2">
        <Button type="button" variant="outline" onClick={onCancel} disabled={loading}>
          Cancel
        </Button>
        <Button type="submit" loading={loading}>
          {mode === 'create' ? 'Add Expense' : 'Save Changes'}
        </Button>
      </div>
    </form>
  )
}

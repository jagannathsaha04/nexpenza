import { useState } from 'react'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Button } from '@/components/ui/Button'
import { CATEGORIES, CATEGORY_CONFIG } from '@/utils'
import type { ExpenseFilters, Category } from '@/types'
import { cn } from '@/utils'

interface FilterBarProps {
  filters: ExpenseFilters
  onChange: (filters: Partial<ExpenseFilters>) => void
  onReset: () => void
}

export function FilterBar({ filters, onChange, onReset }: FilterBarProps) {
  const [expanded, setExpanded] = useState(false)

  const hasActiveFilters =
    filters.category || filters.minAmount || filters.maxAmount || filters.startDate || filters.endDate

  const categoryOptions = [
    { value: '', label: 'All categories' },
    ...CATEGORIES.map((c) => ({
      value: c,
      label: `${CATEGORY_CONFIG[c].emoji} ${CATEGORY_CONFIG[c].label}`,
    })),
  ]

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <div className="flex-1">
          <Input
            placeholder="Search expenses..."
            leftIcon={<Search className="h-4 w-4" />}
            value=""
            readOnly
            className="cursor-default opacity-60"
            title="Search coming soon"
          />
        </div>

        <Button
          variant={expanded ? 'secondary' : 'outline'}
          icon={<SlidersHorizontal className="h-4 w-4" />}
          onClick={() => setExpanded((v) => !v)}
        >
          Filters
          {hasActiveFilters && (
            <span className="ml-1 h-2 w-2 rounded-full bg-accent inline-block" />
          )}
        </Button>

        {hasActiveFilters && (
          <Button variant="ghost" icon={<X className="h-4 w-4" />} onClick={onReset}>
            Clear
          </Button>
        )}
      </div>

      {expanded && (
        <div className="card p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-slide-up">
          <Select
            label="Category"
            value={filters.category || ''}
            options={categoryOptions}
            onChange={(e) => onChange({ category: e.target.value as Category | '' })}
          />

          <Input
            label="Min amount (₹)"
            type="number"
            placeholder="0"
            value={filters.minAmount || ''}
            onChange={(e) =>
              onChange({ minAmount: e.target.value ? Number(e.target.value) : '' })
            }
          />

          <Input
            label="Max amount (₹)"
            type="number"
            placeholder="10000"
            value={filters.maxAmount || ''}
            onChange={(e) =>
              onChange({ maxAmount: e.target.value ? Number(e.target.value) : '' })
            }
          />

          <div className="sm:col-span-2 lg:col-span-1 grid grid-cols-2 gap-2">
            <Input
              label="From"
              type="date"
              value={filters.startDate || ''}
              onChange={(e) => onChange({ startDate: e.target.value })}
            />
            <Input
              label="To"
              type="date"
              value={filters.endDate || ''}
              onChange={(e) => onChange({ endDate: e.target.value })}
            />
          </div>
        </div>
      )}
    </div>
  )
}

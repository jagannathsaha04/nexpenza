import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts'
import { formatCurrency, CATEGORY_CONFIG } from '@/utils'
import type { Category } from '@/types'

const CHART_COLORS = ['#7c3aed', '#3b82f6', '#f59e0b', '#6b7280']

interface MonthlyChartProps {
  data: { month: string; amount: number }[]
}

export function MonthlyChart({ data }: MonthlyChartProps) {
  if (!data.length) return null
  return (
    <div className="card p-6">
      <h3 className="text-sm font-semibold text-text-primary mb-1">Monthly Spending</h3>
      <p className="text-xs text-text-muted mb-6">Your expense trend over time</p>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={data} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorAmt" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 11, fill: 'hsl(215 16% 45%)' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
            tick={{ fontSize: 11, fill: 'hsl(215 16% 45%)' }}
            axisLine={false}
            tickLine={false}
            width={45}
          />
          <Tooltip
            contentStyle={{
              background: 'hsl(222 39% 12%)',
              border: '1px solid hsl(222 20% 20%)',
              borderRadius: '12px',
              fontSize: '12px',
              color: 'hsl(210 40% 96%)',
            }}
            formatter={(value: number) => [formatCurrency(value), 'Spent']}
          />
          <Area
            type="monotone"
            dataKey="amount"
            stroke="#7c3aed"
            strokeWidth={2}
            fill="url(#colorAmt)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

interface CategoryChartProps {
  data: Partial<Record<Category, number>>
}

export function CategoryChart({ data }: CategoryChartProps) {
  const chartData = (Object.entries(data) as [Category, number][])
    .filter(([, v]) => v > 0)
    .map(([category, amount]) => ({
      name: CATEGORY_CONFIG[category].label,
      amount,
      emoji: CATEGORY_CONFIG[category].emoji,
    }))

  if (!chartData.length) return null

  return (
    <div className="card p-6">
      <h3 className="text-sm font-semibold text-text-primary mb-1">By Category</h3>
      <p className="text-xs text-text-muted mb-4">Spending breakdown</p>
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="45%"
            innerRadius={55}
            outerRadius={80}
            paddingAngle={3}
            dataKey="amount"
          >
            {chartData.map((_, i) => (
              <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} strokeWidth={0} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              background: 'hsl(222 39% 12%)',
              border: '1px solid hsl(222 20% 20%)',
              borderRadius: '12px',
              fontSize: '12px',
              color: 'hsl(210 40% 96%)',
            }}
            formatter={(value: number) => [formatCurrency(value), 'Spent']}
          />
          <Legend
            formatter={(value) => (
              <span style={{ fontSize: '11px', color: 'hsl(215 20% 70%)' }}>{value}</span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}

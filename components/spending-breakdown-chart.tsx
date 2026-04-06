'use client'

import { useMemo } from 'react'
import {
  PieChart,
  Pie,
  Cell,
  Legend,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { useFinanceStore } from '@/store'

const COLORS = [
  'var(--chart-1)',
  'var(--chart-2)',
  'var(--chart-3)',
  'var(--chart-4)',
  'var(--chart-5)',
  '#8b5cf6',
  '#ec4899', 
]

export default function SpendingBreakdownChart() {
  const { transactions } = useFinanceStore()

  const data = useMemo(() => {
    const expenseMap = new Map<string, number>()

    transactions.forEach((tx) => {
      if (tx.type === 'expense') {
        const currentTotal = expenseMap.get(tx.category) || 0
        expenseMap.set(tx.category, currentTotal + tx.amount)
      }
    })

    return Array.from(expenseMap.entries())
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
  }, [transactions])

  if (data.length === 0) {
    return (
      <div className="flex h-full w-full items-center justify-center text-muted-foreground text-sm">
        No expense data available to visualize.
      </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Tooltip
          contentStyle={{
            backgroundColor: 'var(--card)',
            border: `1px solid var(--border)`,
            borderRadius: '8px',
            color: 'var(--foreground)',
          }}
          formatter={(value: any) => `$${Number(value).toLocaleString(undefined, { minimumFractionDigits: 2 })}`}
          labelStyle={{ color: 'var(--foreground)' }}
        />
        <Pie
          data={data}
          cx="50%"
          cy="45%"
          labelLine={false}
          label={({ name, percent }) => (percent !== undefined && percent > 0.05 ? `${name} ${(percent * 100).toFixed(0)}%` : null)}
          outerRadius={80}
          fill="#8884d8"
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Legend
          verticalAlign="bottom"
          height={36}
          wrapperStyle={{ paddingTop: '20px' }}
        />
      </PieChart>
    </ResponsiveContainer>
  )
}
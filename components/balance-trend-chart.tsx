'use client'

import { useMemo } from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { useFinanceStore } from '@/store'

export default function BalanceTrendChart() {
  // Pull the global transactions list
  const { transactions } = useFinanceStore()

  // Calculate the running balance over time
  const data = useMemo(() => {
    if (!transactions || transactions.length === 0) return []

    // Sort transactions chronologically
    const sortedTx = [...transactions].sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    )

    let runningBalance = 0
    const balanceMap = new Map<string, number>()

    sortedTx.forEach((tx) => {
      // Update running total
      if (tx.type === 'income') {
        runningBalance += tx.amount
      } else {
        runningBalance -= tx.amount
      }

      
      const dateStr = new Date(tx.date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      })

      balanceMap.set(dateStr, runningBalance)
    })

    return Array.from(balanceMap.entries()).map(([date, balance]) => ({
      date,
      balance,
    }))
  }, [transactions])

  if (data.length === 0) {
    return (
      <div className="flex h-full w-full items-center justify-center text-muted-foreground text-sm">
        Add some transactions to see your balance trend.
      </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="var(--border)"
          opacity={0.5}
        />
        <XAxis
          dataKey="date"
          stroke="var(--muted-foreground)"
          style={{ fontSize: '12px' }}
        />
        <YAxis
          stroke="var(--muted-foreground)"
          style={{ fontSize: '12px' }}
          tickFormatter={(value) => 
            value >= 1000 ? `$${(value / 1000).toFixed(1)}k` : `$${value}`
          }
        />
        <Tooltip
          contentStyle={{
            backgroundColor: 'var(--card)',
            border: `1px solid var(--border)`,
            borderRadius: '8px',
            color: 'var(--foreground)',
          }}
          formatter={(value: any) => [
            `$${Number(value).toLocaleString(undefined, { minimumFractionDigits: 2 })}`,
            'Balance',
          ]}
          labelStyle={{ color: 'var(--foreground)' }}
        />
        <Line
          type="monotone"
          dataKey="balance"
          stroke="var(--primary)"
          strokeWidth={3}
          dot={{ fill: 'var(--primary)', r: 4 }}
          activeDot={{ r: 6 }}
          isAnimationActive={true}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
'use client'

import { useMemo } from 'react'
import { DollarSign, TrendingUp, TrendingDown } from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { useFinanceStore } from '@/store'

export default function SummaryCards() {
  const { transactions } = useFinanceStore()

  const { income, expenses, balance } = useMemo(() => {
    return transactions.reduce(
      (acc, curr) => {
        if (curr.type === 'income') {
          acc.income += curr.amount
          acc.balance += curr.amount
        } else if (curr.type === 'expense') {
          acc.expenses += curr.amount
          acc.balance -= curr.amount
        }
        return acc
      },
      { income: 0, expenses: 0, balance: 0 }
    )
  }, [transactions])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount)
  }

  const cards = [
    {
      title: 'Total Balance',
      value: formatCurrency(balance),
      icon: DollarSign,
      color: 'text-blue-500',
      bgColor: 'bg-blue-50 dark:bg-blue-950',
      subtitle: 'Current net balance',
    },
    {
      title: 'Total Income',
      value: formatCurrency(income),
      icon: TrendingUp,
      color: 'text-green-500',
      bgColor: 'bg-green-50 dark:bg-green-950',
      subtitle: 'All recorded income',
    },
    {
      title: 'Total Expenses',
      value: formatCurrency(expenses),
      icon: TrendingDown,
      color: 'text-red-500',
      bgColor: 'bg-red-50 dark:bg-red-950',
      subtitle: 'All recorded expenses',
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-3 mb-8">
      {cards.map((card, index) => {
        const Icon = card.icon
        return (
          <Card key={index} className="overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <h3 className="text-sm font-medium text-muted-foreground">
                {card.title}
              </h3>
              <div className={`${card.bgColor} p-2 rounded-lg`}>
                <Icon className={`h-5 w-5 ${card.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-foreground">
                {card.value}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {card.subtitle}
              </p>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
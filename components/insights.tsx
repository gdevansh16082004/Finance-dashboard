'use client'

import { useMemo } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Lightbulb, AlertCircle, TrendingUp } from 'lucide-react'
import { useFinanceStore } from '@/store'

export default function Insights() {
  const { transactions } = useFinanceStore()

  const insights = useMemo(() => {
    if (transactions.length === 0) return null

    // Calculate highest spending category
    const expenses = transactions.filter(t => t.type === 'expense')
    const categoryTotals = expenses.reduce((acc, tx) => {
      acc[tx.category] = (acc[tx.category] || 0) + tx.amount
      return acc
    }, {} as Record<string, number>)

    let highestCategory = 'None'
    let highestAmount = 0
    for (const [category, amount] of Object.entries(categoryTotals)) {
      if (amount > highestAmount) {
        highestAmount = amount
        highestCategory = category
      }
    }

    // Calculate savings rate(Income vs Expense)
    const totalIncome = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0)
    const totalExpense = expenses.reduce((sum, t) => sum + t.amount, 0)
    const savingsRate = totalIncome > 0 ? (((totalIncome - totalExpense) / totalIncome) * 100).toFixed(1) : '0'

    return {
      highestCategory: { name: highestCategory, amount: highestAmount },
      savingsRate: Number(savingsRate),
      isSpendingMoreThanEarning: totalExpense > totalIncome
    }
  }, [transactions])

  if (!insights) return null

  return (
    <div className="grid gap-4 md:grid-cols-2 mb-8">
      {/*Highest Spend*/}
      <Card className="bg-blue-50/50 dark:bg-blue-950/20 border-blue-100 dark:border-blue-900">
        <CardHeader className="flex flex-row items-center gap-2 space-y-0 pb-2">
          <AlertCircle className="h-4 w-4 text-blue-500" />
          <CardTitle className="text-sm font-medium">Highest Spending Area</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Your top expense category is <strong className="text-foreground">{insights.highestCategory.name}</strong>, totaling <strong className="text-foreground">${insights.highestCategory.amount.toLocaleString()}</strong>.
          </p>
        </CardContent>
      </Card>

      {/*General Observation*/}
      <Card className="bg-green-50/50 dark:bg-green-950/20 border-green-100 dark:border-green-900">
        <CardHeader className="flex flex-row items-center gap-2 space-y-0 pb-2">
          {insights.isSpendingMoreThanEarning ? (
            <TrendingUp className="h-4 w-4 text-red-500" />
          ) : (
            <Lightbulb className="h-4 w-4 text-green-500" />
          )}
          <CardTitle className="text-sm font-medium">Financial Health</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            {insights.isSpendingMoreThanEarning 
              ? "Watch out! Your expenses are currently exceeding your income." 
              : `Great job! You are currently saving ${insights.savingsRate}% of your total income.`}
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
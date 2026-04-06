import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import BalanceTrendChart from './balance-trend-chart'
import SpendingBreakdownChart from './spending-breakdown-chart'

export default function ChartGrid() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {/* Balance Trend */}
      <div className="md:col-span-2">
        <Card className="h-full">
          <CardHeader>
            <CardTitle>Balance Trend</CardTitle>
            <CardDescription>
              Your account balance over the last 12 months
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="h-80 w-full">
              <BalanceTrendChart />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Spending Breakdown*/}
      <div className="md:col-span-1">
        <Card className="h-full">
          <CardHeader>
            <CardTitle>Spending Breakdown</CardTitle>
            <CardDescription>
              Distribution of expenses
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="h-80 w-full">
              <SpendingBreakdownChart />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

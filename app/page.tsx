import Navbar from '@/components/navbar'
import SummaryCards from '@/components/summary-cards'
import ChartGrid from '@/components/chart-grid'
import TransactionsTable from '@/components/transactions-table'
import Insights from '@/components/insights'

export default function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <Navbar />
      
      <main className="flex-1">
        <div className="px-4 py-8 sm:px-6 lg:px-8 space-y-8">
          <SummaryCards />
          
          <Insights />
          
          <ChartGrid />
          
          <div>
            <h2 className="mb-4 text-2xl font-bold text-foreground">
              Recent Transactions
            </h2>
            <TransactionsTable />
          </div>
        </div>
      </main>
    </div>
  )
}
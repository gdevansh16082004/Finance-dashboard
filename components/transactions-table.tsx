'use client'

import { useState, useMemo } from 'react'
import { Search, Plus, Pencil, Trash2, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

import { useFinanceStore, Transaction } from '@/store'
import { toast } from 'sonner'

const CATEGORY_COLORS: Record<string, string> = {
  Groceries: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100',
  Housing: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-100',
  Entertainment: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-100',
  Utilities: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100',
  Transportation: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-100',
  Other: 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-100',
  Salary: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-100',
  Freelance: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-100',
}

const ALL_CATEGORIES = Object.keys(CATEGORY_COLORS)

export default function TransactionsTable() {
  const { 
    role, 
    transactions, 
    searchQuery, setSearchQuery,
    categoryFilter, setCategoryFilter,
    typeFilter, setTypeFilter,
    addTransaction,
    editTransaction,
    deleteTransaction
  } = useFinanceStore()

  const [isAddOpen, setIsAddOpen] = useState(false)
  const [newTx, setNewTx] = useState({ description: '', amount: '', category: 'Other', type: 'expense' })

  const [isEditOpen, setIsEditOpen] = useState(false)
  const [editingTx, setEditingTx] = useState<Transaction | null>(null)

  const filteredTransactions = useMemo(() => {
    return transactions.filter((transaction) => {
      const matchesSearch = transaction.description
        .toLowerCase()
        .includes(searchQuery.toLowerCase())
      const matchesCategory =
        categoryFilter === 'all' || transaction.category === categoryFilter
      const matchesType =
        typeFilter === 'all' || transaction.type === typeFilter

      return matchesSearch && matchesCategory && matchesType
    })
  }, [transactions, searchQuery, categoryFilter, typeFilter])

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  const formatAmount = (amount: number, type: 'income' | 'expense') => {
    const formatted = `$${amount.toFixed(2)}`
    return type === 'income' ? `+${formatted}` : `-${formatted}`
  }


  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newTx.description || !newTx.amount) return

    addTransaction({
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString().split('T')[0],
      description: newTx.description,
      amount: parseFloat(newTx.amount),
      category: newTx.category,
      type: newTx.type as 'income' | 'expense'
    })

    toast("Transaction Added", { description: `Successfully added ${newTx.description}` })
    setIsAddOpen(false)
    setNewTx({ description: '', amount: '', category: 'Other', type: 'expense' }) 
  }

  const handleOpenEdit = (tx: Transaction) => {
    setEditingTx(tx)
    setIsEditOpen(true)
  }

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingTx) return

    const updatedTx = { ...editingTx, amount: Number(editingTx.amount) }
    editTransaction(editingTx.id, updatedTx)
    toast("Transaction Updated", { description: "Changes saved successfully." })
    setIsEditOpen(false)
  }

  const handleDelete = (id: string) => {
    deleteTransaction(id)
    toast("Transaction Deleted", { description: "The transaction has been removed." })
  }

  const handleExportCSV = () => {
    const headers = ['Date,Description,Category,Type,Amount'];
    
    const csvData = filteredTransactions.map(tx => 
      `${tx.date},"${tx.description}",${tx.category},${tx.type},${tx.amount}`
    );
    
    const csvString = [headers, ...csvData].join('\n');
    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
    
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `finance_export_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    link.parentNode?.removeChild(link);
    
    toast("Export Successful", { description: "Your CSV file has been downloaded." });
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by description..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Category Filter */}
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {ALL_CATEGORIES.map((category) => (
              <SelectItem key={category} value={category}>
                {category}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Type Filter */}
        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="w-full sm:w-32">
            <SelectValue placeholder="Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="income">Income</SelectItem>
            <SelectItem value="expense">Expense</SelectItem>
          </SelectContent>
        </Select>

        <Button variant="outline" onClick={handleExportCSV} className="w-full gap-2 sm:w-auto">
          <Download className="h-4 w-4" />
          <span className="hidden sm:inline">Export CSV</span>
          <span className="sm:hidden">Export</span>
        </Button>
        
        {role === 'admin' && (
          <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
            <DialogTrigger asChild>
              <Button className="w-full gap-2 sm:w-auto">
                <Plus className="h-4 w-4" />
                <span className="hidden sm:inline">Add</span>
                <span className="sm:hidden">Add Transaction</span>
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Transaction</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleAddSubmit} className="space-y-4 pt-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Description</label>
                  <Input required value={newTx.description} onChange={e => setNewTx({...newTx, description: e.target.value})} placeholder="e.g. Starbucks" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Amount</label>
                  <Input required type="number" step="0.01" value={newTx.amount} onChange={e => setNewTx({...newTx, amount: e.target.value})} placeholder="0.00" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Type</label>
                    <Select value={newTx.type} onValueChange={val => setNewTx({...newTx, type: val})}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="income">Income</SelectItem>
                        <SelectItem value="expense">Expense</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Category</label>
                    <Select value={newTx.category} onValueChange={val => setNewTx({...newTx, category: val})}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {ALL_CATEGORIES.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <Button type="submit" className="w-full mt-4">Save Transaction</Button>
              </form>
            </DialogContent>
          </Dialog>
        )}
      </div>

      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Transaction</DialogTitle>
          </DialogHeader>
          {editingTx && (
            <form onSubmit={handleEditSubmit} className="space-y-4 pt-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Description</label>
                <Input required value={editingTx.description} onChange={e => setEditingTx({...editingTx, description: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Amount</label>
                <Input required type="number" step="0.01" value={editingTx.amount} onChange={e => setEditingTx({...editingTx, amount: parseFloat(e.target.value) || 0})} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Type</label>
                  <Select value={editingTx.type} onValueChange={(val: 'income'|'expense') => setEditingTx({...editingTx, type: val})}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="income">Income</SelectItem>
                      <SelectItem value="expense">Expense</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Category</label>
                  <Select value={editingTx.category} onValueChange={val => setEditingTx({...editingTx, category: val})}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {ALL_CATEGORIES.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button type="submit" className="w-full mt-4">Save Changes</Button>
            </form>
          )}
        </DialogContent>
      </Dialog>

      {/* Table */}
      <div className="rounded-lg border border-border bg-card">
        {filteredTransactions.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground flex flex-col items-center justify-center h-48">
            <p className="text-lg font-medium text-foreground">No transactions found</p>
            <p className="text-sm mt-1">Try adjusting your filters or add a new transaction.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  {role === 'admin' && <TableHead className="text-right">Actions</TableHead>}
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTransactions.map((transaction) => (
                  <TableRow key={transaction.id}>
                    <TableCell className="font-medium text-muted-foreground">
                      {formatDate(transaction.date)}
                    </TableCell>
                    <TableCell>{transaction.description}</TableCell>
                    <TableCell>
                      <Badge className={CATEGORY_COLORS[transaction.category] || CATEGORY_COLORS['Other']}>
                        {transaction.category}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={
                          transaction.type === 'income'
                            ? 'border-green-200 text-green-800 dark:border-green-800 dark:text-green-100'
                            : 'border-red-200 text-red-800 dark:border-red-800 dark:text-red-100'
                        }
                      >
                        {transaction.type === 'income' ? 'Income' : 'Expense'}
                      </Badge>
                    </TableCell>
                    <TableCell
                      className={`text-right font-semibold ${
                        transaction.type === 'income'
                          ? 'text-green-600 dark:text-green-400'
                          : 'text-red-600 dark:text-red-400'
                      }`}
                    >
                      {formatAmount(transaction.amount, transaction.type)}
                    </TableCell>
                    
                    {role === 'admin' && (
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            onClick={() => handleOpenEdit(transaction)}
                            className="h-8 w-8 text-muted-foreground hover:text-foreground"
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            onClick={() => handleDelete(transaction.id)}
                            className="h-8 w-8 text-muted-foreground hover:text-red-500"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    )}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </div>
    </div>
  )
}
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export type Transaction = {
  id: string;
  date: string;
  description: string;
  amount: number;
  category: string;
  type: 'income' | 'expense';
};

const initialTransactions: Transaction[] = [
  { id: '1', date: '2026-04-01', description: 'TechCorp Salary', amount: 4500, category: 'Salary', type: 'income' },
  { id: '2', date: '2026-04-02', description: 'Apartment Rent', amount: 1200, category: 'Housing', type: 'expense' },
  { id: '3', date: '2026-04-03', description: 'Whole Foods', amount: 150, category: 'Groceries', type: 'expense' },
  { id: '4', date: '2026-04-04', description: 'Electric Bill', amount: 90, category: 'Utilities', type: 'expense' },
  { id: '5', date: '2026-04-05', description: 'Freelance Client', amount: 800, category: 'Freelance', type: 'income' },
];

type FinanceStore = {
  role: 'viewer' | 'admin';
  transactions: Transaction[];
  searchQuery: string;
  categoryFilter: string;
  typeFilter: string;
  
  toggleRole: () => void;
  addTransaction: (transaction: Transaction) => void;
  editTransaction: (id: string, updatedTransaction: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  setSearchQuery: (query: string) => void;
  setCategoryFilter: (category: string) => void;
  setTypeFilter: (type: string) => void;
};

export const useFinanceStore = create<FinanceStore>()(
  persist(
    (set) => ({
      role: 'viewer',
      transactions: initialTransactions,
      searchQuery: '',
      categoryFilter: 'all',
      typeFilter: 'all',

      toggleRole: () => 
        set((state) => ({ role: state.role === 'viewer' ? 'admin' : 'viewer' })),
        
      addTransaction: (transaction) => 
        set((state) => ({ transactions: [transaction, ...state.transactions] })),

      editTransaction: (id, updatedTransaction) =>
        set((state) => ({
          transactions: state.transactions.map((tx) =>
            tx.id === id ? { ...tx, ...updatedTransaction } : tx
          ),
        })),

      deleteTransaction: (id) =>
        set((state) => ({
          transactions: state.transactions.filter((tx) => tx.id !== id),
        })),
        
      setSearchQuery: (query) => set({ searchQuery: query }),
      setCategoryFilter: (category) => set({ categoryFilter: category }),
      setTypeFilter: (type) => set({ typeFilter: type }),
    }),
    {
      name: 'finance-dashboard-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ transactions: state.transactions }),
    }
  )
);
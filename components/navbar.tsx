'use client'

import { useState, useEffect } from 'react'
import { Activity, Moon, Sun, WalletCards } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { useFinanceStore } from '@/store'

export default function Navbar() {
  const { role, toggleRole } = useFinanceStore()

  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  return (
    <nav className="border-b border-border bg-card shadow-sm">
      <div className="mx-auto flex items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400">
            <Activity className="h-6 w-6" />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-foreground">Finance Dashboard</h1>
        </div>
        <div className="flex items-center gap-4 sm:gap-6">
          
          <Select
            value={role}
            onValueChange={(value) => {
              if (value !== role) toggleRole()
            }}
          >
            <SelectTrigger className="w-[110px] h-9">
              <SelectValue placeholder="Role" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="viewer">Viewer</SelectItem>
              <SelectItem value="admin">Admin</SelectItem>
            </SelectContent>
          </Select>

          <Button
            variant="outline"
            size="icon"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle dark mode"
            className="h-9 w-9 shrink-0"
          >
            {darkMode ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </Button>

          <Avatar className="h-9 w-9 shrink-0">
            <AvatarImage
              src="https://cdn-icons-png.flaticon.com/128/3177/3177440.png"
              alt="User avatar"
            />
            <AvatarFallback>FD</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </nav>
  )
}
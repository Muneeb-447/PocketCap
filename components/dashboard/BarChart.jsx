"use client"

import React, { useMemo } from "react"
import { TrendingUp } from "lucide-react"
import { Bar, BarChart as RechartsBarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { formatCurrency } from "@/hooks/formatSmartCurrency"
import { CURRENCY_SYMBOLS } from "../setting/options"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import useFinanceStore from "@/store/useFinanceStore"

const chartConfig = {
  income: {
    label: "Income",
    color: "#10b981", // Emerald-500
  },
  expenses: {
    label: "Expenses",
    color: "#f43f5e", // Rose-500
  },
  savings: {
    label: "Savings",
    color: "#3b82f6", // Blue-500
  },
}


const BarChart = () => {
  const transactions = useFinanceStore((state) => state.transactions) || []
  const incomeSources = useFinanceStore((state) => state.incomeSources) || []
  const savingsTransactions = useFinanceStore((state) => state.savingsTransactions) || []
  
  const user = useFinanceStore((state) => state.user);
    const symbol = CURRENCY_SYMBOLS[user?.currency] || "$";
    
  const chartData = useMemo(() => {
    const months = []
    const today = new Date()

    // Loop through the trailing 6 calendar months
    for (let i = 5; i >= 0; i--) {
      const d = new Date(today.getFullYear(), today.getMonth() - i, 1)

      const targetMonth = d.getMonth()
      const targetYear = d.getFullYear()
      const monthLabel = d.toLocaleDateString("en-US", { month: "short" })

      // End of this target month (used for the recurring cutoff)
      const targetMonthEnd = new Date(targetYear, targetMonth + 1, 0, 23, 59, 59, 999)

      // 1. Calculate Monthly Expenses (Strictly events that happened in this month)
      const monthlyExpenses = transactions
        .filter((t) => {
          const rawDate = t.date || t.createdAt
          if (!rawDate) return false
          const tDate = new Date(rawDate)
          return (
            tDate.getMonth() === targetMonth &&
            tDate.getFullYear() === targetYear &&
            t.type?.toLowerCase() === "expense"
          )
        })
        .reduce((sum, t) => sum + (Number(t.amount) || 0), 0)

      // 2. Calculate Monthly Income (Active recurring sources created on or before this month)
      const monthlyIncome = incomeSources
        .filter((inc) => {
          const rawDate = inc.date || inc.createdAt
          if (!rawDate) return true // Legacy items without date persist across all periods
          const incDate = new Date(rawDate)
          return incDate <= targetMonthEnd
        })
        .reduce((sum, inc) => sum + (Number(inc.amount) || 0), 0)

      // 3. Calculate Net Monthly Savings (Strictly events that happened in this month)
      const monthlySavings = savingsTransactions
        .filter((s) => {
          const rawDate = s.date || s.createdAt
          if (!rawDate) return false
          const sDate = new Date(rawDate)
          return (
            sDate.getMonth() === targetMonth &&
            sDate.getFullYear() === targetYear
          )
        })
        .reduce((sum, s) => {
          const amount = Number(s.amount) || 0
          return s.type === "addition" ? sum + amount : sum - amount
        }, 0)

      months.push({
        month: monthLabel,
        income: monthlyIncome,
        expenses: monthlyExpenses,
        savings: Math.max(0, monthlySavings),
      })
    }

    return months
  }, [transactions, incomeSources, savingsTransactions])

  return (
    <Card className="w-full border-zinc-200 shadow-sm rounded-2xl overflow-hidden">
      <CardHeader className="px-4 py-2 sm:px-6 pb-2 sm:pb-4">
        <CardTitle className="text-lg sm:text-xl font-bold text-zinc-900 tracking-tight">
          Cash Flow Overview
        </CardTitle>
        <CardDescription className="text-xs sm:text-sm text-zinc-500">
          Income vs. Expenses vs. Savings (Last 6 Months)
        </CardDescription>
      </CardHeader>

      <CardContent className="p-2 sm:p-6 pt-0 sm:pt-0">
        <ChartContainer config={chartConfig} className="h-60 sm:h-72 md:h-80 w-full min-w-0">
          <RechartsBarChart
            data={chartData}
            margin={{ top: 12, right: 0, left: 7, bottom: 0 }}
            barGap={2}
          >
            <CartesianGrid vertical={false} stroke="#f4f4f5" />

            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={8}
              axisLine={false}
              className="text-[10px] sm:text-xs font-medium text-zinc-500"
            />

            <YAxis
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => formatCurrency(value, symbol)}
              width={40}
              className="text-[10px] sm:text-xs font-medium text-zinc-500"
            />

   <ChartTooltip
  cursor={false}
  content={
    <ChartTooltipContent
      indicator="dot"
      formatter={(value, name) => (
        <>
          <div
            className="h-2.5 w-2.5 shrink-0 rounded-[2px] bg-(--color-bg)"
            style={{
              "--color-bg": `var(--color-${name})`,
            }}
          />
          <div className="flex flex-1 justify-between leading-none items-center gap-4">
            <span className="text-muted-foreground capitalize">
              {chartConfig[name]?.label || name}
            </span>
            <span className="font-mono font-medium tabular-nums text-foreground">
              {formatCurrency(value, symbol)}
            </span>
          </div>
        </>
      )}
    />
  }
/>

            <Bar dataKey="income" fill="var(--color-income)" radius={[3, 3, 0, 0]} maxBarSize={32} />
            <Bar dataKey="expenses" fill="var(--color-expenses)" radius={[3, 3, 0, 0]} maxBarSize={32} />
            <Bar dataKey="savings" fill="var(--color-savings)" radius={[3, 3, 0, 0]} maxBarSize={32} />
          </RechartsBarChart>
        </ChartContainer>
      </CardContent>

      <CardFooter className="flex-col items-start gap-1.5 sm:gap-2 text-xs sm:text-sm border-t border-zinc-100 p-4 sm:p-6 pt-3 sm:pt-4">
        <div className="flex items-center gap-1.5 font-semibold text-emerald-600">
          Monthly Performance <TrendingUp className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
        </div>
        <div className="text-zinc-500 leading-relaxed text-[11px] sm:text-xs md:text-sm">
          Showing income, spending, and savings trends across the last 6 months.
        </div>
      </CardFooter>
    </Card>
  )
}

export default BarChart
"use client"

import React, { useMemo } from "react"
import { PieChart, Pie, Cell, Label } from "recharts"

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

// 1. Dummy transactions for the selected month (August 2026)
const dummyTransactions = [
  { _id: "1", label: "Apartment Rent", amount: 900, category: "housing", type: "expense", date: "2026-08-01" },
  { _id: "2", label: "Weekly Groceries", amount: 250, category: "groceries", type: "expense", date: "2026-08-05" },
  { _id: "3", label: "Electricity & Water", amount: 120, category: "utilities", type: "expense", date: "2026-08-10" },
  { _id: "4", label: "Weekend Dining Out", amount: 80, category: "dining out", type: "expense", date: "2026-08-14" },
  { _id: "5", label: "Gym Membership", amount: 50, category: "health & fitness", type: "expense", date: "2026-08-15" },
  { _id: "6", label: "Supermarket Run", amount: 150, category: "groceries", type: "expense", date: "2026-08-18" },
  { _id: "7", label: "Gas / Fuel", amount: 70, category: "transport", type: "expense", date: "2026-08-20" },
]

// 2. Dynamic Palette Mapping for Categories
const CATEGORY_COLORS = {
  housing: "#6366f1",         // Indigo
  groceries: "#10b981",       // Emerald
  utilities: "#f59e0b",       // Amber
  "dining out": "#f43f5e",    // Rose
  "health & fitness": "#06b6d4", // Cyan
  transport: "#8b5cf6",       // Violet
  other: "#71717a",           // Zinc
}

export default function CategoryPieChart() {
  // Aggregate dummy expenses by category
  const { chartData, totalSpending, chartConfig } = useMemo(() => {
    const categoryTotals = {}
    let total = 0

    dummyTransactions
      .filter((t) => t.type === "expense")
      .forEach((t) => {
        const cat = t.category?.toLowerCase() || "other"
        const amt = Number(t.amount) || 0
        categoryTotals[cat] = (categoryTotals[cat] || 0) + amt
        total += amt
      })

    // Construct the Recharts dataset
    const data = Object.entries(categoryTotals).map(([category, amount]) => ({
      category,
      amount,
      fill: CATEGORY_COLORS[category] || CATEGORY_COLORS.other,
    }))

    // Build the shadcn ChartConfig object dynamically
    const config = {
      amount: { label: "Amount" },
    }
    Object.keys(categoryTotals).forEach((cat) => {
      config[cat] = {
        label: cat.charAt(0).toUpperCase() + cat.slice(1),
        color: CATEGORY_COLORS[cat] || CATEGORY_COLORS.other,
      }
    })

    return { chartData: data, totalSpending: total, chartConfig: config }
  }, [])

  return (
    <Card className="w-full border-zinc-200 shadow-sm rounded-2xl flex flex-col">
      <CardHeader className="items-center pb-0">
        <CardTitle className="text-xl font-bold text-zinc-900">Spending by Category</CardTitle>
        <CardDescription>Monthly Breakdown (August 2026)</CardDescription>
      </CardHeader>

      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-75"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={chartData}
              dataKey="amount"
              nameKey="category"
              innerRadius={65}
              outerRadius={95}
              strokeWidth={4}
              stroke="#ffffff"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={viewBox.cx}
                          y={viewBox.cy}
                          className="fill-zinc-900 text-2xl font-bold"
                        >
                          ${totalSpending.toLocaleString()}
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 20}
                          className="fill-zinc-500 text-xs font-medium"
                        >
                          Total Spent
                        </tspan>
                      </text>
                    )
                  }
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>

      <CardFooter className="flex-col gap-2 text-sm border-t border-zinc-100 pt-4">
        {/* Category Legend */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {chartData.map((item) => (
            <div key={item.category} className="flex items-center gap-1.5 text-xs text-zinc-600">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: item.fill }}
              />
              <span className="capitalize">{item.category}</span>
              <span className="font-semibold text-zinc-900">
                (${item.amount})
              </span>
            </div>
          ))}
        </div>
      </CardFooter>
    </Card>
  )
}
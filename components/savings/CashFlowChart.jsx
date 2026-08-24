"use client"

import React from "react"
import { TrendingUp } from "lucide-react"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"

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

// 1. Mock Data: 6 Months of Cash Flow
const chartData = [
  { month: "March", income: 3200, expenses: 2800 },
  { month: "April", income: 3400, expenses: 2600 },
  { month: "May", income: 3100, expenses: 3100 },
  { month: "June", income: 4200, expenses: 2900 },
  { month: "July", income: 3800, expenses: 2400 },
  { month: "August", income: 4500, expenses: 2100 },
  { month: "September", income: 4500, expenses: 2100 },
]

// 2. The Chart Config: Telling Shadcn how to style our specific data
const chartConfig = {
  income: {
    label: "Income",
    color: "#10b981", // Tailwind Emerald-500
  },
  expenses: {
    label: "Expenses",
    color: "#e4e4e7", // Tailwind Zinc-200
  },
}

export default function CashFlowChart() {
  return (
    <div className="w-full mt-5 ">
      <CardHeader className="mb-6">
        <CardTitle className="text-xl font-bold text-zinc-900">Cash Flow Overview</CardTitle>
        <CardDescription>Income vs. Expenses (Last 6 Months)</CardDescription>
      </CardHeader>

      <div className="shadow-sm border">

      <CardContent className={"px-3 "}>
        {/* 3. The Shadcn Wrapper */}
        <ChartContainer config={chartConfig} className="h-75 w-full">
          <BarChart data={chartData} margin={{ top: 20, right: 0, left: -10, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="#f4f4f5" />
            
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)} // Turns "August" into "Aug"
              className="text-xs font-medium text-zinc-500"
              />
            
            <YAxis 
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `$${value}`}
              className="text-xs font-medium text-zinc-500"
            />

            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" />}
            />
            
            {/* The Actual Bars */}
            <Bar dataKey="income" fill="var(--color-income)" radius={[4, 4, 0, 0]} />
            <Bar dataKey="expenses" fill="var(--color-expenses)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ChartContainer>
      </CardContent>

      <CardFooter className="flex-col  rounded-none  items-start gap-2 text-sm   px-3 pt-6">
        <div className="flex items-center gap-2 font-semibold text-emerald-600">
          Savings rate up 14% this month <TrendingUp className="h-4 w-4" />
        </div>
        <div className="text-zinc-500">
          Showing total cash flow for the last 6 months.
        </div>
      </CardFooter>
              </div>
    </div>
  )
}
"use client";

import React, { useMemo } from "react";
import { PieChart, Pie, Cell, Label } from "recharts";
import { useFilteredFinance } from "@/hooks/useFilteredFinance";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import useFinanceStore from "@/store/useFinanceStore";
import { PieChart as PieChartIcon } from "lucide-react";

// Dynamic Palette Mapping for Categories
const CATEGORY_COLORS = {
  // Living & Essentials
  housing: "#4f46e5",        // Deep Indigo
  utilities: "#f59e0b",      // Bright Amber
  groceries: "#10b981",      // Emerald Green

  // Lifestyle
  dining: "#f43f5e",         // Vibrant Rose / Red-Pink
  transport: "#0284c7",      // Cobalt / Sky Blue
  shopping: "#d946ef",       // Bright Fuchsia / Magenta
  personal: "#ec4899",       // Soft Coral Pink
  entertainment: "#7c3aed",  // Deep Royal Violet
  subscriptions: "#0d9488",  // Dark Teal

  // Health & Family
  health: "#06b6d4",         // Electric Cyan
  insurance: "#2563eb",      // Vivid Royal Blue
  family: "#ea580c",         // Deep Rust Orange
  pets: "#65a30d",           // Leaf Lime Green

  // Misc
  business: "#0f766e",       // Deep Slate Cyan / Pine
  gifts: "#e11d48",          // Crimson Ruby
  other: "#64748b",          // Slate Grey
};

export default function CategoryPieChart() {
  const getFilteredTransactions = useFinanceStore((state) => state.getFilteredTransactions);
  const selectedMonth = useFinanceStore((state) => state.selectedMonth);
  const selectedYear = useFinanceStore((state) => state.selectedYear);
    const { totalIncome, totalSpendings, monthlySavings, filteredTransactions } = useFilteredFinance();


  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const currentPeriodLabel =
    selectedMonth === "all"
      ? "All Time"
      : `${monthNames[selectedMonth]} ${selectedYear !== "all" ? selectedYear : ""}`.trim();

  const { chartData, totalSpending, chartConfig } = useMemo(() => {
    // const transactions = getFilteredTransactions ? getFilteredTransactions() : [];
    const categoryTotals = {};
    let total = 0;

    filteredTransactions
      .filter((t) => (t.type ? t.type === "expense" : true))
      .forEach((t) => {
        const cat = t.category?.toLowerCase() || "other";
        const amt = Number(t.amount) || 0;
        categoryTotals[cat] = (categoryTotals[cat] || 0) + amt;
        total += amt;
      });

    // Construct Recharts dataset
    const data = Object.entries(categoryTotals).map(([category, amount]) => ({
      category,
      amount,
      fill: CATEGORY_COLORS[category] || CATEGORY_COLORS.other,
    }));

    // Build the shadcn ChartConfig object dynamically
    const config = {
      amount: { label: "Amount" },
    };

    Object.keys(categoryTotals).forEach((cat) => {
      config[cat] = {
        label: cat.charAt(0).toUpperCase() + cat.slice(1),
        color: CATEGORY_COLORS[cat] || CATEGORY_COLORS.other,
      };
    });

    return { chartData: data, totalSpending: total, chartConfig: config };
  }, [filteredTransactions, selectedMonth, selectedYear]);

  return (
    <Card className="w-full border-zinc-200 shadow-sm rounded-2xl flex flex-col">
      <CardHeader className="items-center pb-0">
        <CardTitle className="text-xl font-bold text-zinc-900">Spending by Category</CardTitle>
        <CardDescription>Breakdown ({currentPeriodLabel})</CardDescription>
      </CardHeader>

      <CardContent className="flex-1 pb-0">
        {chartData.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 text-zinc-400 text-xs sm:text-sm">
            <PieChartIcon className="w-8 h-8 sm:w-10 sm:h-10 mb-2 stroke-[1.5] text-zinc-300" />
            <p>No expense data found for {currentPeriodLabel}.</p>
          </div>
        ) : (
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
                            ${totalSpending.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                          </tspan>
                          <tspan
                            x={viewBox.cx}
                            y={(viewBox.cy || 0) + 20}
                            className="fill-zinc-500 text-xs font-medium"
                          >
                            Total Spent
                          </tspan>
                        </text>
                      );
                    }
                  }}
                />
              </Pie>
            </PieChart>
          </ChartContainer>
        )}
      </CardContent>

      {chartData.length > 0 && (
        <CardFooter className="flex-col gap-2 text-sm border-t border-zinc-100 pt-4">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {chartData.map((item) => (
              <div key={item.category} className="flex items-center gap-1.5 text-xs text-zinc-600">
                <span
                  className="h-2.5 w-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: item.fill }}
                />
                <span className="capitalize">{item.category}</span>
                <span className="font-semibold text-zinc-900">
                  (${Number(item.amount).toFixed(2)})
                </span>
              </div>
            ))}
          </div>
        </CardFooter>
      )}
    </Card>
  );
}
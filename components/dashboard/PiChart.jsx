"use client";

import React, { useMemo } from "react";
import { PieChart, Pie, Cell, Label, ResponsiveContainer } from "recharts";
import { useFilteredFinance } from "@/hooks/useFilteredFinance";
import { CURRENCY_SYMBOLS } from "../setting/options";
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
import { formatSmartCurrency } from "@/hooks/formatSmartCurrency";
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
  const selectedMonth = useFinanceStore((state) => state.selectedMonth);
  const selectedYear = useFinanceStore((state) => state.selectedYear);
  const { filteredTransactions } = useFilteredFinance();
  const user = useFinanceStore((state) => state.user);
  const symbol = CURRENCY_SYMBOLS[user?.currency] || "$";

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const currentPeriodLabel =
    selectedMonth === "all"
      ? "All Time"
      : `${monthNames[selectedMonth]} ${selectedYear !== "all" ? selectedYear : ""}`.trim();

  const { chartData, totalSpending, chartConfig } = useMemo(() => {
    const categoryTotals = {};
    let total = 0;

    (filteredTransactions || [])
      .filter((t) => (t.type ? t.type === "expense" : true))
      .forEach((t) => {
        const cat = t.category?.toLowerCase() || "other";
        const amt = Number(t.amount) || 0;
        categoryTotals[cat] = (categoryTotals[cat] || 0) + amt;
        total += amt;
      });

    const data = Object.entries(categoryTotals).map(([category, amount]) => ({
      category,
      amount,
      fill: CATEGORY_COLORS[category] || CATEGORY_COLORS.other,
    }));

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
    <Card className="w-full h-full border border-zinc-200 shadow-xs rounded-2xl bg-white overflow-hidden flex flex-col min-w-0">
      <CardHeader className="items-center px-4 sm:px-5 py-1 pb-0  shrink-0">
        <CardTitle className="text-base sm:text-lg font-bold text-zinc-900 truncate max-w-full">
          Spending by Category
        </CardTitle>
        <CardDescription className="text-xs sm:text-sm text-zinc-500">
          Breakdown ({currentPeriodLabel})
        </CardDescription>
      </CardHeader>

      <CardContent className="flex-1 px-2 sm:px-4  pb-3 flex items-center justify-center min-h-55">
        {chartData.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 text-zinc-400 text-xs sm:text-sm text-center">
            <PieChartIcon className="w-8 h-8 sm:w-10 sm:h-10 mb-2 stroke-[1.5] text-zinc-300" />
            <p>No expense data found for {currentPeriodLabel}.</p>
          </div>
        ) : (
          <ChartContainer
            config={chartConfig}
            className="w-full aspect-square max-h-60 sm:max-h-65 mx-auto"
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
                innerRadius="60%"
                outerRadius="85%"
                strokeWidth={3}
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
                            y={(viewBox.cy || 0) - 2}
                            className="fill-zinc-900 text-base sm:text-xl font-bold tracking-tight"
                          >
                            {formatSmartCurrency(totalSpending, symbol)}
                          </tspan>
                          <tspan
                            x={viewBox.cx}
                            y={(viewBox.cy || 0) + 16}
                            className="fill-zinc-500 text-[10px] sm:text-xs font-medium"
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
        <CardFooter className="flex-col gap-2 border-t border-zinc-100 p-3 sm:p-4 mt-auto">
          {/* Constrained scrollable height for many categories on mobile */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 max-h-24 sm:max-h-28 overflow-y-auto w-full px-1">
            {chartData.map((item) => (
              <div
                key={item.category}
                className="flex items-center gap-1.5 text-[11px] sm:text-xs text-zinc-600 bg-zinc-50/70 px-2 py-0.5 rounded-md border border-zinc-100"
              >
                <span
                  className="h-2 w-2 rounded-full shrink-0"
                  style={{ backgroundColor: item.fill }}
                />
                <span className="capitalize">{item.category}</span>
                <span className="font-semibold text-zinc-900 tabular-nums">
                  {formatSmartCurrency(item.amount, symbol)}
                </span>
              </div>
            ))}
          </div>
        </CardFooter>
      )}
    </Card>
  );
}
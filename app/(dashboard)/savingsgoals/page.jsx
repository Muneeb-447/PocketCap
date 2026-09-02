"use client";
import React from "react";

import AddGoalModal from "@/components/savings/AddGoalModal";
import SavingsCards from "@/components/savings/SavingsCards";
import { Sparkles, PieChart, PiggyBank } from "lucide-react";
import DataLoader from "@/components/DataLoader";
import { formatSmartCurrency } from "@/hooks/formatSmartCurrency";
import { useFilteredFinance } from "@/hooks/useFilteredFinance";
import useFinanceStore from "@/store/useFinanceStore";
import { CURRENCY_SYMBOLS } from "@/components/setting/options";

export default function SavingsDashboard() {
  const { unallocatedSavings = 0, allocatedSavings = 0, totalSavings = 0 } =
    useFilteredFinance() || {};
 
  const user = useFinanceStore((state) => state.user);
  const symbol = CURRENCY_SYMBOLS[user?.currency] || "$";

  return (
    <div className="px-3 sm:px-4 md:px-6 py-4 sm:py-6 md:py-8 max-w-7xl mx-auto w-full min-w-0">
      <DataLoader />
      {/* 3-Column Stats Container */}
      {/* 3-Column Stats Container */}
<div className="mb-6 sm:mb-8 relative overflow-hidden bg-white p-4 sm:p-5 md:p-6 lg:p-7 rounded-2xl sm:rounded-3xl border border-zinc-200 shadow-xs">
  {/* Background Glow Effect */}
  <div className="absolute top-1/2 left-10 sm:left-15 w-64 sm:w-96 h-64 sm:h-96 bg-emerald-500/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

  {/* Responsive Grid: Stacks vertically up to 768px, then divides cleanly into 3 columns */}
  <div className="relative z-10 flex flex-wrap gap-x-5 xs:gap-0 xs:flex-nowrap justify-between  ">

    {/* 1. Total Savings */}
    <div className="min-w-0 flex flex-col justify-between md:pr-4 lg:pr-6 xl:pr-8 pt-3 md:pt-0">
      <h2 className="flex items-center gap-1.5 text-[10px]  md:text-xs font-bold text-emerald-600 uppercase tracking-wider mb-1 sm:mb-1.5 truncate">
        <PiggyBank className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
        <span className="truncate">Total Savings</span>
      </h2>
      <div className="my-0.5 min-w-0">
        <h1 
          className="text-xl sm:text-[22px] md:text-[27px] lg:text-3xl xl:text-4xl font-bold text-zinc-800 tracking-tight leading-tight tabular-nums wrap-break-word"
        >
          {formatSmartCurrency(totalSavings, symbol)}
        </h1>
      </div>
      <p className="text-[11px] sm:text-xs hidden md:inline font-semibold text-emerald-700 truncate">
        Overall savings pool
      </p>
    </div>

    {/* 2. Unallocated Savings */}
    <div className="pt-3 md:pt-0 border-t border-zinc-100 2xs:border-t-0 md:px-4 lg:px-6 xl:px-8 min-w-0 flex flex-col justify-between">
      <h2 className="flex items-center gap-1.5 text-[10px]  md:text-xs  font-bold text-zinc-500 uppercase tracking-wider mb-1 sm:mb-1.5 truncate">
        <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 text-zinc-400" />
        <span className="truncate">Unallocated</span>
      </h2>
      <div className="my-0.5 min-w-0">
        <h1 className="text-xl  md:text-2xl lg:text-3xl xl:text-4xl font-bold text-zinc-800 tracking-tight leading-tight tabular-nums wrap-break-word">
          {formatSmartCurrency(unallocatedSavings, symbol)}
        </h1>
      </div>
      <span className="text-[11px] sm:text-xs hidden md:inline font-medium text-zinc-400 truncate">
        Ready for a goal
      </span>
    </div>

    {/* 3. Allocated Savings */}
    <div className="pt-3 md:pt-0 border-t border-zinc-100 2xs:border-t-0 md:pl-4 lg:pl-6 xl:pl-8 min-w-0 flex flex-col justify-between">
      <h2 className="flex items-center gap-1.5 text-[10px]  md:text-xs font-bold text-zinc-500 uppercase tracking-wider mb-1 sm:mb-1.5 truncate">
        <PieChart className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 text-zinc-400" />
        <span className="truncate">Allocated</span>
      </h2>
      <div className="my-0.5 min-w-0">
        <h1 className="text-xl  md:text-2xl lg:text-3xl xl:text-4xl font-bold text-zinc-800 tracking-tight leading-tight tabular-nums wrap-break-word">
          {formatSmartCurrency(allocatedSavings, symbol)}
        </h1>
      </div>
      <p className="text-[11px] sm:text-xs hidden md:inline font-medium text-zinc-400 truncate">
        Across all goals
      </p>
    </div>

  </div>
</div>
      {/* Header & Action Row */}
      <div className="flex flex-row items-center justify-between px-1 gap-3 sm:gap-4 mb-4 sm:mb-6">
        <div className="min-w-0">
          <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight">Goals</h1>
          <p className="text-xs sm:text-sm text-zinc-500 mt-0.5">
            Track your progress toward your financial targets.
          </p>
        </div>

        <div className="shrink-0 ">
          <AddGoalModal />
        </div>
      </div>

      {/* Goal Cards Grid */}
      <div className="py-2 sm:py-4">
        <SavingsCards />
      </div>
    </div>
  );
}
"use client"
import React, { useMemo } from 'react';
import { Wallet, TrendingUp, PiggyBank } from 'lucide-react';
import RecentTransactions from '@/components/dashboard/RecentTransactions';
import ScheduledPayments from '@/components/dashboard/RecentSubscriptions';
import { DashboardFilterBar } from '@/components/dashboard/Filter';
import useFinanceStore from '@/store/useFinanceStore';
import DataLoader from '@/components/DataLoader';
import BarChart from '@/components/dashboard/BarChart';
import PiChart from '@/components/dashboard/PiChart';
import { useFilteredFinance } from '@/hooks/useFilteredFinance';
import { formatSmartCurrency } from '@/hooks/formatSmartCurrency';
import { CURRENCY_SYMBOLS } from "@/components/setting/options";



export default function DashboardPage() {
  const { totalIncome, totalSpendings, monthlySavings, filteredTransactions } = useFilteredFinance();
 const user = useFinanceStore((state) => state.user);
  const symbol = CURRENCY_SYMBOLS[user?.currency] || "$";
// {formatCurrency(amount, symbol)}
  const getMonthlySpendings = useFinanceStore((state) => state.getMonthlySpendings);
  const selectedMonth = useFinanceStore((state) => state.selectedMonth);
  const getMonthlySavings = useFinanceStore(state => state.getMonthlySavings);
 

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];


  return (
    // Master Canvas Wrapper
    <div className="flex flex-col gap-6 sm:gap-8 px-3 sm:px-4  py-4 sm:py-6 max-w-7xl mx-auto w-full">
      <DataLoader />
      <DashboardFilterBar />

      {/* ROW 1: KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5">
        {/* Card 1: Total Balance (Dark Theme) */}
        <div className="bg-zinc-800 text-white rounded-2xl p-4 sm:p-5 lg:p-6 shadow-sm border border-zinc-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2 sm:mb-3">
              <h2 className="text-xs sm:text-sm font-medium text-zinc-400">Total Income</h2>
              <div className="p-1.5 sm:p-2 bg-zinc-700/60 rounded-lg">
                <Wallet className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400" />
              </div>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight break-all">
                 {formatSmartCurrency(totalIncome, symbol)}
              </span>
            </div>
          </div>

          <div className="mt-3 sm:mt-4 text-[11px] sm:text-xs md:text-sm text-emerald-400 flex items-center gap-1 font-medium">
            <TrendingUp className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span>+2.5% from last month</span>
          </div>
        </div>

        {/* Card 2: Total Spending (Light Theme) */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 lg:p-6 shadow-sm border border-zinc-200 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2 sm:mb-3">
              <h2 className="text-xs sm:text-sm font-medium text-zinc-500 truncate pr-2">
                Total Spendings in {monthNames[selectedMonth]}
              </h2>
              <div className="p-1.5 sm:p-2 bg-red-50 rounded-lg shrink-0">
                <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-red-500 rotate-180" />
              </div>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-xl sm:text-2xl lg:text-3xl font-bold text-zinc-900 tracking-tight break-all">
                {formatSmartCurrency(totalSpendings, symbol)}
              </span>
            </div>
          </div>

          <div className="mt-3 sm:mt-4 text-[11px] sm:text-xs md:text-sm text-zinc-500">
            <span>Across 14 transactions</span>
          </div>
        </div>

        {/* Card 3: Total Saved (Light Theme) */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 lg:p-6 shadow-sm border border-zinc-200 sm:col-span-2 lg:col-span-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2 sm:mb-3">
              <h2 className="text-xs sm:text-sm font-medium text-zinc-500 truncate pr-2">
                Total Saved in {monthNames[selectedMonth]}
              </h2>
              <div className="p-1.5 sm:p-2 bg-emerald-50 rounded-lg shrink-0">
                <PiggyBank className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600" />
              </div>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-xl sm:text-2xl lg:text-3xl font-bold text-zinc-900 tracking-tight break-all">
                {formatSmartCurrency(monthlySavings, symbol)}
              </span>
            </div>
          </div>

          <div className="mt-3 sm:mt-4 text-[11px] sm:text-xs md:text-sm text-zinc-500">
            <span>Towards 2 active goals</span>
          </div>
        </div>
      </div> 

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 ">
        {/* LEFT COLUMN: The Charts Area (Spans 2 columns on desktop) */}
        <div className="lg:col-span-2 flex flex-col gap-6 sm:gap-8 min-w-0">
          <div className="w-full  ">
            <PiChart />
          </div>

          <div className="w-full  ">
            <BarChart />
          </div>
        </div>

        {/* RIGHT COLUMN: Transactions & Subscriptions */}
        <div className="flex flex-col gap-6 sm:gap-8 min-w-0">
          <div className="h-116.5 w-full">
            <ScheduledPayments />
          </div>

          <div className="h-139.5 w-full">
            <RecentTransactions />
          </div>
        </div>
      </div>
    </div>
  );
}
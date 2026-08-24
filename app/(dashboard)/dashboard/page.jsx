"use client"
import React from 'react';
import { Wallet, TrendingUp, PiggyBank } from 'lucide-react';
import WorkingCapitalChart from '@/components/dashboard/WorkingCapitalChart';
import RecentTransactions from '@/components/dashboard/RecentTransactions';
import MyWallet from '@/components/dashboard/MyWallet';

import ScheduledPayments from '@/components/dashboard/RecentSubscriptions';
import { DashboardFilterBar } from '@/components/comp/Filter';
import Logout from '@/components/dashboard/Logout';
import useFinanceStore from '@/store/useFinanceStore';
import DataLoader from '@/components/DataLoader';
import BarChart from '@/components/dashboard/BarChart';
import PiChart from '@/components/dashboard/PiChart';

export default function DashboardPage() {

  const getTotalIncome = useFinanceStore(state => state.getTotalIncome)
  const getTotalSpendings = useFinanceStore(state => state.getTotalSpendings)
  // const totalSavings = useFinanceStore(state=>state.totalSavings)
  const totalIncome = getTotalIncome()
  const totalSpendings = getTotalSpendings()
  const getMonthlySpendings = useFinanceStore((state) => state.getMonthlySpendings);
  const selectedMonth = useFinanceStore((state) => state.selectedMonth);
  const getMonthlySavings = useFinanceStore(state => state.getMonthlySavings)
  const monthlySavings = getMonthlySavings();

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  const totalThisMonth = getMonthlySpendings();

  return (
    // The Master Canvas Wrapper
    <div className="flex flex-col gap-8 px-4 lg:px-6 py-6">
      <DataLoader />
      <DashboardFilterBar />
      <Logout />

      <h2 className="text-3xl font-bold text-zinc-900 mt-2">

      </h2>

      {/* ROW 1: The KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-1 lg:grid-cols-3 gap-4.5">
        {/* Card 1: Total Balance (Dark Theme) */}
        <div className="bg-zinc-800 text-white rounded-2xl p-6 shadow-sm border border-zinc-800">

          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-medium text-zinc-400">Total Income</h2>
            <div className="p-2 bg-zinc-800 rounded-lg">
              <Wallet className="w-5 h-5 text-emerald-400" />
            </div>
          </div>

          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold">${totalIncome.toLocaleString("en-US", { minimumFractionDigits: 2 })}</span>
          </div>

          <div className="mt-4 text-sm text-emerald-400 flex items-center gap-1">
            <TrendingUp className="w-4 h-4" />
            <span>+2.5% from last month</span>
          </div>

        </div>

        {/* Card 2: Total Spending (Light Theme) */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-zinc-200">

          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-medium text-zinc-500">Total Spendings in {monthNames[selectedMonth]}</h2>
            <div className="p-2 bg-red-50 rounded-lg">
              <TrendingUp className="w-5 h-5 text-red-500 rotate-180" />
            </div>
          </div>

          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-zinc-900">${totalThisMonth.toLocaleString("en-US", { minimumFractionDigits: 2 })}</span>
          </div>

          <div className="mt-4 text-sm text-zinc-500">
            <span>Across 14 transactions</span>
          </div>

        </div>

        {/* Card 3: Total Saved (Light Theme) */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-zinc-200">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-medium text-zinc-500">Total Saved in {monthNames[selectedMonth]}</h2>
            <div className="p-2 bg-emerald-50 rounded-lg">
              <PiggyBank className="w-5 h-5 text-emerald-600" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-zinc-900">${monthlySavings.toFixed(2)}</span>
          </div>
          <div className="mt-4 text-sm text-zinc-500">
            <span>Towards 2 active goals</span>
          </div>
        </div>

      </div>

      {/* Rows 2 & 3 will go down here later! */}

      <div className='grid grid-cols-1 lg:grid-cols-3 gap-4.5'>

        {/* LEFT COLUMN: The "Heavy" Data (Spans 2 columns on desktop) */}
        <div className="lg:col-span-2 flex flex-col gap-8">

          {/* Placeholder: Working Capital Chart */}
          {/* <div className="h-100">
            <WorkingCapitalChart />
          </div> */}

          {/* Placeholder: Recent Transactions Table */}
          <div className="">
            <PiChart />
          </div>

          <div>

            <BarChart />
          </div>

        </div>

        <div className='flex flex-col gap-8'>

          <div className=" flex flex-col gap-8 ">

            <div className='h-119'>
              <ScheduledPayments />

            </div>

            <div className='h-119'>
              <RecentTransactions />
            </div>


          </div>

        </div>

      </div>


    </div>
  );
}
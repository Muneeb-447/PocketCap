"use client";
import React, { useState } from "react";

import AddGoalModal from "@/components/savings/AddGoalModel";
import CashFlowChart from "@/components/savings/CashFlowChart";
import SavingsCards from "@/components/savings/SavingsCards";
import { Banknote } from "lucide-react";
import { Sparkles, TrendingUp, PieChart } from "lucide-react";
import useFinanceStore from "@/store/useFinanceStore";


export default function SavingsDashboard() {
  const wallets = useFinanceStore(state=> state.wallets)

  return (
    <div className=" px-4 w-full max-w-5xl mx-auto py-8">
      
      <div className="mb-8 relative overflow-hidden bg-white p-6 sm:p-8 rounded-3xl border border-zinc-200 shadow-sm">

        {/* Subtle Background Glow Effect (Moved to the center) */}
        <div className="absolute top-1/2 left-15 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

        {/* The 3-Column Stats Grid */}
        <div className="relative z-10 flex-1 grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-12 items-start sm:items-center">

          {/* 1. The Starting Pool: Total Income */}
          <div>
            <h2 className="flex items-center gap-2 text-xs font-bold text-emerald-600 uppercase tracking-wider mb-2 ">
              <Banknote className="w-4 h-4" />
              Total Income
            </h2>
            <div className="flex items-baseline gap-2 mb-3">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-zinc-900 tracking-tighter">
                {/* ${totalIncome.toFixed(2)} */}
                890
              </h1>
            </div>
            <p className="text-xs font-semibold text-emerald-700  py-1  ">Received this month</p>
          </div>

          {/* 2. The Action Item: Ready to Allocate */}
          <div className="sm:border-l sm:border-zinc-100 sm:pl-8 lg:pl-12">
            <h2 className="flex items-center gap-2 text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">
              <Sparkles className="w-4 h-4" />
              Ready to Allocate
            </h2>
            <h1 className="text-3xl sm:text-4xl font-bold text-zinc-800 tracking-tight mb-3">
              {/* ${unallocatedFunds.toFixed(2)} */}
              9000
            </h1>
            <span className=" text-xs font-medium text-zinc-400 mt-2">
              Assign these funds
            </span>
          </div>

          {/* 3. The Result: Total Allocated */}
          <div className="sm:border-l sm:border-zinc-100 sm:pl-8 lg:pl-12">
            <h2 className="flex items-center gap-2 text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">
              <PieChart className="w-4 h-4" />
              Allocated Budget
            </h2>
            <h1 className="text-3xl sm:text-4xl font-bold text-zinc-800 tracking-tight mb-3">
              {/* ${totalAllocated.toFixed(2)} */}
              23
            </h1>
            <p className="text-xs font-medium text-zinc-400 mt-2">Across all envelopes</p>
          </div>

        </div>
      </div>
     
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        
        <div>
          <p className="text-sm text-zinc-500 mt-1">Track your progress toward your financial targets.</p>
        </div>

        <AddGoalModal />
      </div>

      {/* 2. The Goal Cards Grid */}
      <div className="py-4">
        <SavingsCards />
        </div>
      <CashFlowChart />
    </div>
  );
}
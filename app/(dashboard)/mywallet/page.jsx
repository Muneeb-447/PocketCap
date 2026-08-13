"use client";
import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Wallet, Plane, Plus, Home, Utensils, PiggyBank } from "lucide-react";
import { cn } from "@/lib/utils";
import { AddExpenseModal } from "@/components/comp/AddExpense";
import { AddIncomeModal } from "@/components/mywallet/AddIncomeModel";
import { TransferModal } from "@/components/comp/TransferModel";
import { RecentLogs } from "@/components/comp/RecentLogs";
import { Button } from "@/components/ui/button";
import { AddCategoryModal } from "@/components/mywallet/AddCategoryModel";
import { Sparkles, TrendingUp, PieChart } from "lucide-react";
import { Banknote, Coins, CircleDollarSign, HandCoins } from "lucide-react";


// 1. New Mock Data: Budget Categories instead of Bank Accounts
const budgetCategories = [
  {
    id: 1,
    name: "Hostel & Mess",
    allocated: 150.00,
    spent: 85.50,
    color: "bg-gradient-to-br from-zinc-900 to-zinc-700",
    icon: Home,
  },
  {
    id: 2,
    name: "Emergency Savings",
    allocated: 300.00,
    spent: 0,
    color: "bg-gradient-to-br from-emerald-600 to-emerald-400",
    icon: PiggyBank,
  },
  {
    id: 3,
    name: "Upcoming Trip",
    allocated: 100.00,
    spent: 20.00,
    color: "bg-gradient-to-br from-blue-600 to-blue-400",
    icon: Plane,
  }
];

export default function WalletDashboard() {
  // 2. State for the Monthly Income Pool
  const [totalIncome, setTotalIncome] = useState(800.00);
  const totalAllocated = budgetCategories.reduce((sum, cat) => sum + cat.allocated, 0);
  const unallocatedFunds = totalIncome - totalAllocated;

  return (
    <div className="w-full max-w-5xl mx-auto p-8">

    

{/* The Polished Monthly Command Center */}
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
          ${totalIncome.toFixed(2)}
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
        ${unallocatedFunds.toFixed(2)}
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
        ${totalAllocated.toFixed(2)}
      </h1>
      <p className="text-xs font-medium text-zinc-400 mt-2">Across all envelopes</p>
    </div>

  </div>
</div>
      {/* 4. The Budget Category Cards (Horizontal Scroll) */}
      <div className="flex gap-4 overflow-x-auto pb-6 py-1 snap-x hide-scrollbar">

        {budgetCategories.map((category) => {
          const Icon = category.icon;
          const remaining = category.allocated - category.spent;

          return (
            <Card
              key={category.id}
              className={cn(
                "min-w-[320px] h-48 rounded-2xl border-0 shadow-md text-white flex flex-col justify-between p-6 snap-center shrink-0 transition-transform hover:-translate-y-1",
                category.color
              )}
            >
              {/* Top Row: Icon and Name */}
              <div className="flex justify-between items-start">
                <div className="p-2 bg-white/20 rounded-xl backdrop-blur-md">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <span className="text-sm font-medium tracking-wider opacity-80 uppercase">
                  {category.name}
                </span>
              </div>

              {/* Bottom Row: Balance Logic */}
              <div>
                <div className="flex justify-between items-end mb-1">
                  <p className="text-sm opacity-80">Remaining</p>
                  <p className="text-xs opacity-60">of ${category.allocated.toFixed(2)}</p>
                </div>
                <h3 className="text-3xl font-bold tracking-tight">${remaining.toFixed(2)}</h3>
              </div>
            </Card>
          );
        })}

        {/* 5. The "Add New Category" Button Card */}
        <AddCategoryModal />

      </div>

      {/* Quick Actions Row */}
      <div className="flex flex-wrap gap-4 mt-8 mb-12">
        <AddExpenseModal />
        <AddIncomeModal />
        <TransferModal />
      </div>

      <RecentLogs />
    </div>
  );
}
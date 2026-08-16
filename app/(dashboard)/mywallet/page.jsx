"use client";
import React, { useState , useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Wallet as WalletIcon, Plane, Plus, Home, Utensils, PiggyBank } from "lucide-react";
import { cn } from "@/lib/utils";
import { AddExpenseModal } from "@/components/comp/AddExpense";
import { AddIncomeModal } from "@/components/mywallet/AddIncomeModel";
import { TransferModal } from "@/components/comp/TransferModel";
import { RecentLogs } from "@/components/comp/RecentLogs";
import { Button } from "@/components/ui/button";
import { AddCategoryModal } from "@/components/mywallet/AddCategoryModel";
import { Sparkles, TrendingUp, PieChart } from "lucide-react";
import { Banknote, Coins, CircleDollarSign, HandCoins } from "lucide-react";
import useFinanceStore from "@/store/useFinanceStore";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";

// 1. New Mock Data: Budget Categories instead of Bank Accounts


export default function WalletDashboard() {
  // 2. State for the Monthly Income Pool
  const [totalIncome, setTotalIncome] = useState(800.00);

  const totalAllocated = 1000;
  const unallocatedFunds = totalIncome - totalAllocated;
  const wallets = useFinanceStore((state) => state.wallets);
  const incomeSources = useFinanceStore((state) => state.incomeSources);
  console.log( "income" ,incomeSources)

  const setWallets = useFinanceStore((state) => state.setWallets);
  const setIncomeSources = useFinanceStore((state) => state.setIncomeSources);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // 1. Fetch both endpoints at the exact same time for maximum speed
        const [walletsRes, incomeRes] = await Promise.all([
          fetch("/api/wallet")
        ]);

        if (walletsRes.ok) {
          const wData = await walletsRes.json();
          setWallets(wData.wallets);
        }

        if (incomeRes.ok) {
          const iData = await incomeRes.json();
          setIncomeSources(iData.incomeSources);
        }
      } catch (error) {
        console.error("Failed to load dashboard data:", error);
      }
    };

    fetchDashboardData();
  }, [setWallets, setIncomeSources]);

  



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

        {wallets.map((wallet) => (
          <Card
            key={wallet._id} // 1. CHANGED: MongoDB uses _id, not id
            style={{ backgroundColor: wallet.color }} // 2. CHANGED: Safely applies the hex code (e.g., #10B981) from the database
            className={cn(
              "min-w-[320px] h-48 rounded-2xl border-0 shadow-md text-white flex flex-col justify-between p-6 snap-center shrink-0 transition-transform hover:-translate-y-1"
              // Removed wallet.color from here, because Tailwind can't dynamically compile raw hex codes in className
            )}
          >
            <div className="flex justify-between items-start">
              <div className="p-2 bg-white/20 rounded-xl backdrop-blur-md">
                {/* 3. CHANGED: Using a static icon for now until we add an icon selector to the database */}
                <WalletIcon className="w-5 h-5 text-white" />
              </div>
              <span className="text-sm font-medium text-white tracking-wider opacity-80 uppercase">
                {wallet.cardName}
              </span>
            </div>

            <div>
              <div className="flex justify-between items-end mb-1">
                <p className="text-sm opacity-80">Current Balance</p>
              </div>
              {/* 4. CHANGED: Using the direct balance from your database */}
              <h3 className="text-3xl font-bold tracking-tight">
                ${(wallet.balance || 0).toFixed(2)}
              </h3>
            </div>
          </Card>
        ))}
        {/* 5. The "Add New Category" Button Card */}
        <AddCategoryModal />

      </div>

      <div >
        {incomeSources.map((sources) => {
          return <Table key={sources._id} className={"border-4 border-red-400"}>
            <TableHeader>
              <TableRow>
                <TableHead>Source Name</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {incomeSources.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={2} className="text-center text-zinc-500">
                    No income sources added yet.
                  </TableCell>
                </TableRow>
              ) : (
                incomeSources.map((source) => (
                  <TableRow key={source._id}>
                    <TableCell className="font-medium">{source.category}</TableCell>
                    <TableCell className="text-right text-emerald-600 font-semibold">
                      +${(source.amount || 0).toFixed(2)}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        })}
        <AddIncomeModal />
      </div>

      {/* Quick Actions Row */}
      <div className="flex flex-wrap gap-4 mt-8 mb-12">
        <AddExpenseModal />
        <TransferModal />
      </div>

      <RecentLogs />
    </div>
  );
}
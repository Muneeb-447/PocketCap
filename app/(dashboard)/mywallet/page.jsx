"use client";
import React, { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Wallet as WalletIcon, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { AddExpenseModal } from "@/components/mywallet/AddExpense";
import { TransferModal } from "@/components/mywallet/TransferModel";
import { RecentLogs } from "@/components/mywallet/RecentLogs";
import { AddCategoryModal } from "@/components/mywallet/AddCategoryModel";
import { Sparkles, TrendingUp, PieChart } from "lucide-react";
import { Banknote } from "lucide-react";
import useFinanceStore from "@/store/useFinanceStore";
import DataLoader from "@/components/DataLoader";
import IncomeManager from "@/components/mywallet/IncomeManager";
import { Wallet, Plus, ArrowLeftRight } from "lucide-react";
import { Button } from "@/components/ui/button";


export default function WalletDashboard() {


  // 1. Grab the raw data arrays from Zustand
  const wallets = useFinanceStore((state) => state.wallets);

  const filterWallets =useFinanceStore((state) => state.filterWalltets);
  const incomeSources = useFinanceStore((state) => state.incomeSources);
  const updateWallet = useFinanceStore((state) => state.updateWallet);
  // 1. Grab the function reference (This is stable, React is happy!)
const getActiveWallets = useFinanceStore((state) => state.getActiveWallets);
const getTotalAllocated = useFinanceStore((state) => state.getTotalAllocated);
const getTotalIncome = useFinanceStore((state) => state.getTotalIncome);
const getUnallocatedFunds = useFinanceStore(state=>state.getUnallocatedFunds)
const totalSavings = useFinanceStore(state=>state.totalSavings)


// 2. Call the function as a normal variable inside your component
const activeWallets = getActiveWallets();

  const totalIncome = getTotalIncome()

  const totalAllocated = getTotalAllocated();
  // const unallocatedFunds = getUnallocatedFunds();
  
  const unallocatedFunds = totalIncome - totalAllocated - totalSavings;


  const handleDeleteWallet = async (walletId) => {

    const isConfirmed = window.confirm("Are you sure you want to delete this wallet? This action cannot be undone.");

    if (!isConfirmed) return; 

    try {
      const res = await fetch(`/api/wallet?id=${walletId}`, {
        method: "PUT",
      });

      if (!res.ok) throw new Error("Failed to delete wallet");
      updateWallet(walletId);


    } catch (error) {
      console.error(error);
      alert("Could not delete the wallet. Please try again.");
    }
  };
  return (
    <div className="w-full max-w-5xl mx-auto p-8">


      <DataLoader />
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

      <div>

{/* Wallets Headings banner */}
<div className="w-full bg-white border border-zinc-200/80 rounded-2xl p-6 shadow-sm mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        {/* Left: Heading */}
        <div className="flex items-center gap-3.5">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl shrink-0">
            <Wallet className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-zinc-900 tracking-tight">
              Wallets
            </h1>
            <p className="text-sm text-zinc-500 mt-0.5">
              Manage your connected accounts, cards, and cash balances.
            </p>
          </div>
        </div>

        {/* Right: Two Fixed Button Slots */}
        <div className="flex items-center gap-3 shrink-0 self-start sm:self-auto">
          <Button
            variant="outline"
            className="rounded-xl border-zinc-200 text-zinc-700 hover:bg-zinc-50 flex items-center gap-2"
          >
            <ArrowLeftRight className="w-4 h-4 text-zinc-500" />
            Transfer
          </Button>

          <Button className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Add Wallet
          </Button>
        </div>
      </div>
    </div>


        <div className="grid grid-rows-2 grid-cols-3 gap-4 overflow-x-auto pb-6 py-1 snap-x hide-scrollbar ">

          {activeWallets.map((wallet) => (
            <Card
              key={wallet._id} // 1. CHANGED: MongoDB uses _id, not id
              style={{ backgroundColor: wallet.color }} // 2. CHANGED: Safely applies the hex code (e.g., #10B981) from the database
              className={cn(
                "min-w-70 max-h-40 rounded-2xl border-0 shadow-md text-white flex flex-col justify-between p-4.5 snap-center shrink-0 transition-transform "

              )}
            >
              {/* NEW CODE */}
              <div className="flex justify-between items-start">
                <div className="p-2 bg-white/20 rounded-xl backdrop-blur-md">
                  <WalletIcon className="w-4 h-4 text-white" />
                </div>

                {/* Wrap the name and button in a flex container */}
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-white tracking-wider opacity-90 uppercase mt-0.5">
                    {wallet.cardName}
                  </span>

                  {/* The Delete Button */}
                  <button
                    onClick={() => handleDeleteWallet(wallet._id)}
                    className="p-1.5 bg-white/10 hover:bg-red-500 hover:text-white rounded-lg backdrop-blur-md transition-all opacity-70 hover:opacity-100"
                    title="Delete Wallet"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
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

        <div className="pt-6">

          <TransferModal />
        </div>

      </div>


      {/* --- POLISHED INCOME TABLE SECTION --- */}
      <div>
        <IncomeManager />
      </div>
      {/* -------------------------------------- */}


      {/* Quick Actions Row */}
      <div className="flex flex-wrap gap-4 mt-8 mb-12">
        <AddExpenseModal />
      </div>

      <RecentLogs />
    </div>
  );
}
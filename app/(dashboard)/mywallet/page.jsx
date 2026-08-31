"use client";

import React, { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Wallet as WalletIcon, Trash2, ArrowRightLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { AddExpenseModal } from "@/components/mywallet/AddExpense";
import { TransferModal } from "@/components/mywallet/TransferModel";
import { RecentLogs } from "@/components/mywallet/RecentLogs";
import { AddCategoryModal } from "@/components/mywallet/AddCategoryModel";
import { Sparkles, Banknote, Wallet, Plus, ArrowLeftRight } from "lucide-react";
import useFinanceStore from "@/store/useFinanceStore";
import DataLoader from "@/components/DataLoader";
import IncomeManager from "@/components/mywallet/IncomeManager";
import { DialogTrigger } from "@/components/ui/dialog";
import { formatSmartCurrency } from "@/hooks/formatSmartCurrency";
import RowActions from "@/components/mywallet/RowActions";
import { EditeCategoryModal } from "@/components/mywallet/EditCategory";
import AddSubscription from "@/components/dashboard/AddSubscription";
import { CURRENCY_SYMBOLS } from "@/components/setting/options";
import { useFilteredFinance } from "@/hooks/useFilteredFinance";

export default function WalletDashboard() {
  const {  totalIncome,  activeWallets, allocatedFunds,unallocatedFunds } = useFilteredFinance();
  const [isMounted, setIsMounted] = useState(false);
  const user = useFinanceStore((state) => state.user);
  const symbol = CURRENCY_SYMBOLS[user?.currency] || "$";

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const wallets = useFinanceStore((state) => state.wallets);
  const incomeSources = useFinanceStore((state) => state.incomeSources);
  const updateWallet = useFinanceStore((state) => state.updateWallet);
  // const totalSavings = useFinanceStore((state) => state.totalSavings || 0);
  const getMonthlySpendings = useFinanceStore(state => state.getMonthlySpendings)
  const monthlySpendings = getMonthlySpendings()
 
  // const activeWallets = wallets.filter((w) => !w.isArchive);

  // const allocatedFunds = activeWallets.reduce(
  //   (sum, wallet) => sum + (Number(wallet.balance) || 0),
  //   0
  // );
  
  // const totalIncome = incomeSources.reduce(
  //   (sum, source) => sum + (Number(source.amount) || 0),
  //   0
  // );

  // const unallocatedFunds = totalIncome - allocatedFunds - totalSavings - monthlySpendings;

  const handleDeleteWallet = async (walletId) => {
    const isConfirmed = window.confirm(
      "Are you sure you want to delete this wallet? This action cannot be undone."
    );
    if (!isConfirmed) return;

    try {
      const res = await fetch(`/api/wallet?id=${walletId}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Failed to delete wallet");
      updateWallet(walletId);
    } catch (error) {
      console.error(error);
      alert("Could not delete the wallet. Please try again.");
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-2 sm:px-5 lg:px-7 py-4 sm:py-6 md:py-8 space-y-6 sm:space-y-8">
      <DataLoader />

      {/* 3-Column Stats Container (Accounts for Sidebar width across md/lg/xl) */}
      <div className="relative overflow-hidden bg-white p-4 sm:p-6 lg:p-7 rounded-2xl sm:rounded-3xl border border-zinc-200 shadow-xs">
        {/* Glow */}
        <div className="absolute top-1/2 left-10 sm:left-15 w-64 sm:w-96 h-64 sm:h-96 bg-emerald-500/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

        {/* Responsive Grid: Stacks vertically up to 768px, splits to 3 columns from md upwards */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-0 md:divide-x md:divide-zinc-100">

          {/* 1. Total Income */}
          <div className="min-w-0 flex flex-col justify-between md:pr-4 lg:pr-6 xl:pr-8">
            <h2 className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 uppercase tracking-wider mb-1 sm:mb-1.5 truncate">
              <Banknote className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="truncate">Total Income</span>
            </h2>
            <div className="my-0.5 min-w-0">
              <h1
                suppressHydrationWarning
                className="text-2xl sm:text-[27px] md:text-xl lg:text-3xl xl:text-4xl font-bold text-zinc-900 tracking-tight leading-tight tabular-nums break-words"
              >
                {formatSmartCurrency(totalIncome, symbol || "$")}
              </h1>
            </div>
            <p className="text-[11px] sm:text-xs font-semibold text-emerald-700 truncate hidden lg:inline">
              Received this month
            </p>
          </div>

          {/* 2. Ready to Allocate */}
          <div className="pt-3 md:pt-0 border-t border-zinc-100 md:border-t-0 md:px-4 lg:px-6 xl:px-8 min-w-0 flex flex-col justify-between">
            <h2 className="flex items-center gap-1.5 text-xs font-bold text-zinc-500 uppercase tracking-wider mb-1 sm:mb-1.5 truncate">
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 text-amber-500" />
              <span className="truncate hidden lg:inline">Ready to Allocated</span>
              <span className="truncate inline lg:hidden">Unallocate</span>
            </h2>
            <div className="my-0.5 min-w-0">
              <h1
                suppressHydrationWarning
                className="text-2xl  md:text-xl lg:text-3xl xl:text-4xl font-bold text-zinc-800 tracking-tight leading-tight tabular-nums break-words"
              >
                {formatSmartCurrency(unallocatedFunds, symbol || "$")}
              </h1>
            </div>
            <span className="text-[11px] sm:text-xs font-medium text-zinc-400 truncate hidden lg:inline">
              Assign these funds
            </span>
          </div>

          {/* 3. Allocated Budget */}
          <div className="pt-3 md:pt-0 border-t border-zinc-100 md:border-t-0 md:pl-4 lg:pl-6 xl:pl-8 min-w-0 flex flex-col justify-between">
            <h2 className="flex items-center gap-1.5 text-xs font-bold text-zinc-500 uppercase tracking-wider mb-1 sm:mb-1.5 truncate">
              <Wallet className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 text-blue-500" />
              <span className="truncate hidden lg:inline">Allocated Budget</span>
              <span className="truncate inline lg:hidden">Allocated</span>
            </h2>
            <div className="my-0.5 min-w-0">
              <h1
                suppressHydrationWarning
                className="text-2xl  md:text-xl lg:text-3xl xl:text-4xl font-bold text-zinc-800 tracking-tight leading-tight tabular-nums break-words"
              >
                {formatSmartCurrency(allocatedFunds, symbol || "$")}
              </h1>
            </div>
            <p className="text-[11px] sm:text-xs font-medium text-zinc-400 truncate hidden lg:inline">
              Across all envelopes
            </p>
          </div>

        </div>
      </div>

      <div>
        {/* Wallets Action Banner */}
        <div className="w-full  bg-white border border-zinc-200/80 rounded-2xl p-4 sm:p-5 lg:p-6 mb-6">

          <div className="flex  flex-col    justify-between gap-4">

            {/* Left Info Box */}
            <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
              <div className="p-2.5 sm:p-3 bg-emerald-50 text-emerald-600 rounded-xl shrink-0">
                <Wallet className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div className="min-w-0">
                <h1 className="text-base sm:text-lg lg:text-xl font-bold text-zinc-900 tracking-tight truncate">
                  Wallets
                </h1>
                <p className="text-xs sm:text-sm text-zinc-500 mt-0.5 ">
                  Manage your connected cards, and cash balances.
                </p>
              </div>
            </div>

            {/* Right Actions (Wrap-safe & touch-friendly on all viewport widths) */}
            <div className=" grid grid-cols-2 lg:flex  lg:flex-row items-center gap-2 sm:gap-3  w-full">

              <TransferModal
                trigger={
                  <DialogTrigger className="group w-full justify-center lg:w-1/4 inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 border border-zinc-200 rounded-xl text-xs sm:text-sm font-medium text-zinc-700 hover:text-blue-600 bg-white hover:bg-blue-50 transition-all shadow-xs cursor-pointer hover:border-blue-200">
                    <ArrowLeftRight className="w-3.5 h-3.5 sm:w-4 sm:h-4  hidden xxs:inline text-blue-400 group-hover:text-blue-500 transition-colors shrink-0" />
                    <span>Transfer</span>
                  </DialogTrigger>
                }
              />

              <AddExpenseModal />

              <AddCategoryModal
                trigger={
                  <DialogTrigger className="inline-flex  w-full justify-center lg:w-1/4 items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-medium rounded-xl shadow-sm transition-colors cursor-pointer">
                    <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 hidden xxs:inline" />
                    <span>Add Wallet</span>
                  </DialogTrigger>
                }
              />

              <AddSubscription
                trigger={
                  <DialogTrigger
                    className="inline-flex  w-full  lg:w-1/4 items-center justify-center gap-1.5 sm:gap-2 py-2 px-3 sm:px-4 rounded-xl  text-emerald-600 hover:text-emerald-700 hover:border-emerald-500 border border-emerald-400 text-xs sm:text-sm font-medium shadow-xs transition-colors cursor-pointer  "
                  >
                    <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600  hidden xxs:inline shrink-0" />
                    <span className="">Add Subscription</span>
                  </DialogTrigger>
                } />
            </div>
          </div>

        </div>

        {/* Wallets Grid */}
        <div className="grid grid-cols-1 2xs:grid-cols-2 max-h-110 sm:max-h-85 scrollbar-modern overflow-y-auto rounded-xl lg:grid-cols-3 gap-4 pb-6 py-1">
          {isMounted && (
            <>
              {activeWallets.map((wallet) => (
                <Card
                  key={wallet._id}
                  style={{ backgroundColor: wallet.color }}
                  className={cn(
                    "w-full min-h-35 rounded-2xl border-0 shadow-md text-white flex flex-col justify-between p-4 sm:p-4.5 transition-transform group"
                  )}
                >
                  <div className="flex justify-between items-start gap-2">
                    <div className="p-2 bg-white/20 rounded-xl backdrop-blur-md shrink-0">
                      <WalletIcon className="w-4 h-4 text-white" />
                    </div>

                    <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                      <span className="text-xs sm:text-sm font-medium text-white tracking-wider opacity-90 uppercase mt-0.5 truncate">
                        {wallet.cardName}
                      </span>

                      <RowActions item={wallet} onDelete={handleDeleteWallet} editLabel={"Edit Wallet"} UpdateComponent={EditeCategoryModal} className="h-8 w-8 text-gray-200 bg-emerald-400/30 opacity-100 lg:opacity-0 hover:bg-emerald-400/30 hover:text-white cursor-pointer lg:group-hover:opacity-100 focus:opacity-100 transition-opacity" />
                    </div>

                  </div>

                  <div className="mt-3">
                    <div className="flex justify-between items-end mb-1">
                      <p className="text-xs sm:text-sm opacity-80">Current Balance</p>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold tracking-tight truncate tabular-nums">
                      {formatSmartCurrency(wallet.balance, symbol || "$")}
                    </h3>
                  </div>
                </Card>
              ))}
            </>
          )}

          <AddCategoryModal />
        </div>
      </div>

      {/* Income Table */}
      <div className="w-full overflow-hidden">
        <IncomeManager />
      </div>

      {/* Recent Activity */}
      <RecentLogs />
    </div>
  );
}
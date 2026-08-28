"use client";
import React, { useState , useEffect } from "react";

import AddGoalModal from "@/components/savings/AddGoalModel";
import SavingsCards from "@/components/savings/SavingsCards";
import { Banknote } from "lucide-react";
import { Sparkles, TrendingUp, PieChart, PiggyBank } from "lucide-react";
import useFinanceStore from "@/store/useFinanceStore";
import DataLoader from "@/components/DataLoader";
import { formatSmartCurrency } from "@/hooks/formatSmartCurrency";

export default function SavingsDashboard() {
  const wallets = useFinanceStore(state => state.wallets)

  const totalSavings = useFinanceStore(state => state.totalSavings)
   const savingsCards = useFinanceStore((state) => state.savingsCards) || [];
 const allocatedSavings = savingsCards.reduce(
  (sum, card) => sum + (Number(card.savedAmount || card.balance || 0)),
  0
);
  const unallocatedSavings = totalSavings - allocatedSavings;
  const addSavingsCard = useFinanceStore((state) => state.addSavingsCard);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const [form, setForm] = useState({ name: "", targetAmount: "", categoryIcon: "PiggyBank", targetDate: null })



  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")

    if (!form.name || !form.targetAmount || !form.targetDate) {
      setError("Please fill in all required fields.");
      setIsSubmitting(false);
      return;
    }
    if (Number(form.targetAmount) <= 0) {
      setError("Target amount must be greater than zero.");
      setIsSubmitting(false);
      return;
    }

    try {
      setIsSubmitting(true)
      const res = await fetch("/api/savings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to create savings goal");
      }

      // Instantly inject the new card into your UI via Zustand!
      addSavingsCard(data.savingsCard);

      // Reset the form and close the modal
      setForm({
        name: "",
        targetAmount: "",
        targetDate: null,
        categoryIcon: "PiggyBank"
      });
      setIsOpen(false);

    } catch (err) {
      setError(err.message || "An unexpected error occurred");
    } finally {
      setIsSubmitting(false);
    }

  }

  // const unallocatedSavings = totalSavingsPool - allocatedSavings;

  return (
    <div className=" px-4 w-full max-w-5xl mx-auto py-8">
      <DataLoader />
      <div className="mb-8 relative overflow-hidden bg-white p-6 sm:p-8 rounded-3xl border border-zinc-200 shadow-sm">
        {/* Subtle Background Glow Effect */}
        <div className="absolute top-1/2 left-15 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

        {/* The 3-Column Stats Grid */}
        <div className="relative z-10 flex-1 grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-12 items-start sm:items-center">

          {/* 1. The Starting Pool: Total Savings */}
          <div>
            <h2 className="flex items-center gap-2 text-xs font-bold text-emerald-600 uppercase tracking-wider mb-2">
              <PiggyBank className="w-4 h-4" />
              Total Savings
            </h2>
            <div className="flex items-baseline gap-2 mb-3">
              <h1 suppressHydrationWarning className="text-3xl sm:text-4xl lg:text-[46px] font-bold text-zinc-900 tracking-tighter ">
                
              {formatSmartCurrency(totalSavings)}

              </h1>
            </div>
            <p className="text-xs font-semibold text-emerald-700 py-1">Overall savings pool</p>
          </div>

          {/* 2. The Action Item: Unallocated Savings */}
          <div className="sm:border-l sm:border-zinc-100 sm:pl-8 lg:pl-12">
            <h2 className="flex items-center gap-2 text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">
              <Sparkles className="w-4 h-4" />
              Unallocated Savings
            </h2>
            <h1 className="text-3xl sm:text-4xl font-bold text-zinc-800 tracking-tight mb-3">
              {formatSmartCurrency(unallocatedSavings)}

            </h1>
            <span className="text-xs font-medium text-zinc-400 mt-2">
              Ready for a goal
            </span>
          </div>

          {/* 3. The Result: Allocated Savings */}
          <div className="sm:border-l sm:border-zinc-100 sm:pl-8 lg:pl-12">
            <h2 className="flex items-center gap-2 text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">
              <PieChart className="w-4 h-4" />
              Allocated Savings
            </h2>
            <h1 className="text-3xl sm:text-4xl font-bold text-zinc-800 tracking-tight mb-3">
           
              {formatSmartCurrency(allocatedSavings)}
            </h1>
            <p className="text-xs font-medium text-zinc-400 mt-2">Locked in specific cards</p>
          </div>

        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between px-2 gap-4 mb-6">

        <div>
          <h1 className="text-3xl font-semibold">Goals</h1>
          <p className="text-sm text-zinc-500 mt-1">Track your progress toward your financial targets.</p>
        </div>

        <AddGoalModal/>
      </div>

      {/* 2. The Goal Cards Grid */}
      <div className="py-4">
        <SavingsCards />
      </div>
      {/* <CashFlowChart /> */}
    </div>
  );
}
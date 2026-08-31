"use client";
import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, LayoutGrid } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import useFinanceStore from "@/store/useFinanceStore";
import { Feedback } from "../comp/Feedback";
import { formatSmartCurrency } from "@/hooks/formatSmartCurrency";
import { CURRENCY_SYMBOLS } from "../setting/options";
import { useFilteredFinance } from "@/hooks/useFilteredFinance";
// We now pass the budget numbers as props to this component!
export function AddCategoryModal({ trigger }) {
  const { totalIncome, allocatedFunds, unallocatedFunds, activeWallets, currentMonthSavings, currentMonthSpendings } = useFilteredFinance();
  const [form, setForm] = useState({ name: "", balance: "" });
  const [isOpen, setIsOpen] = useState(false);


  // Prevent NaN / Division by zero when totalIncome is 0
  const totalAllocatedSoFar = (Number(allocatedFunds) || 0) + (Number(currentMonthSavings) || 0) + (Number(currentMonthSpendings) || 0);
  const percentageAllocated = totalIncome > 0
    ? Math.min(Math.round((totalAllocatedSoFar / totalIncome) * 100), 100)
    : 0;

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const addWallet = useFinanceStore((state) => state.addWallet);
  const user = useFinanceStore((state) => state.user);
  const symbol = CURRENCY_SYMBOLS[user?.currency] || "$";

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")
    const trimmedName = form.name.trim();
    const numericBalance = Number(form.balance);

    if (!trimmedName) {
      setError("Category name is required.");
      return;
    }

    if (trimmedName.toLowerCase() === "savings_wallet" || trimmedName.toLowerCase() === "savings pool") {
      setError("This name is reserved for the savings pool.");
      return;
    }
    // 2. Duplicate name check (case-insensitive)
    const isDuplicate = activeWallets.some(
      (w) => (w.cardName || w.name || "").trim().toLowerCase() === trimmedName.toLowerCase()
    );

    if (isDuplicate) {
      setError("A category with this name already exists.");
      return;
    }

    // 3. Amount validity check
    if (form.balance === "" || isNaN(numericBalance) || numericBalance < 0) {
      setError("Please enter a valid allocation amount.");
      return;
    }

    // 4. Budget limit check (allow $0 categories if user wants a placeholder)
    if (numericBalance > unallocatedFunds) {
      setError(
        `Allocation exceeds available unallocated funds.`
      );
      return;
    }

    try {
      setIsSubmitting(true)
      const res = await fetch("/api/wallet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          balance: numericBalance,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Failed to create category")
        return
      }

      addWallet(data.wallet);
      setForm({ name: "", balance: "" })
      setError("");
      setIsOpen(false);

    } catch (err) {
      setError(err.message || "An error occurred")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={(val) => {
      setIsOpen(val);
      if (!val) setError("");
    }}>
      {trigger ? trigger : (
        <DialogTrigger className=" min-h-35 rounded-2xl border-2 border-dashed border-zinc-300 bg-zinc-50/50 hover:bg-zinc-50 text-zinc-500 hover:text-emerald-600 hover:border-emerald-300 flex flex-col items-center justify-center gap-3 snap-center shrink-0 transition-all group focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2">
          <div className="p-3 bg-zinc-200/50 group-hover:bg-emerald-100 rounded-full transition-colors">
            <Plus className="w-6 h-6" />
          </div>
          <span className="font-semibold">Create New Category</span>
        </DialogTrigger>
      )}

      <DialogContent className="sm:max-w-106.25 rounded-2xl border-zinc-200 shadow-xl">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle className="text-xl text-zinc-800 font-bold flex items-center gap-2">
              <LayoutGrid className="w-5 h-5 text-emerald-500" />
              New Budget Category
            </DialogTitle>
          </DialogHeader>

          <Feedback feedback={error} />
          {/* --- THE NEW BUDGET CONTEXT DISPLAY --- */}
          <div className="bg-zinc-50 p-4 rounded-xl border border-zinc-100 my-2 space-y-3">

            <div className="flex justify-between items-center">
              <div>
                <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1">Available to Allocate</p>
                <h4 className="text-2xl font-bold text-zinc-800">{formatSmartCurrency(unallocatedFunds, symbol)}</h4>
              </div>

              <div className="text-right">
                <p className="text-xs text-zinc-500 font-medium">Allocated: {formatSmartCurrency(allocatedFunds, symbol)}</p>
              </div>
            </div>

            {/* Progress Bar showing how much of the pie is eaten up */}
            <Progress
              value={percentageAllocated}
              className="h-1.5 bg-zinc-200 [&>div]:bg-emerald-500"
            />
          </div>
          {/* -------------------------------------- */}

          <div className="grid gap-5 py-2">
            <div className="grid gap-2">
              <Label htmlFor="cat-name" className="text-zinc-700 font-medium">Category Name</Label>
              <Input
                id="cat-name"
                name="name"
                placeholder="e.g., Groceries, Car Maintenance"
                value={form.name}
                onChange={handleChange}
                className="py-5 border-zinc-200 focus-visible:ring-emerald-500 focus-visible:ring-2 rounded-xl"
              />
            </div>

            <div className="grid gap-2">
              <Label className="text-zinc-700 font-medium">Initial Allocation</Label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 font-medium">{symbol}</span>
                <Input
                  type="number"
                  placeholder="0.00"
                  name="balance"
                  value={form.balance}
                  onChange={handleChange}
                  className="pl-8 py-5 border-zinc-200 focus-visible:ring-emerald-500 focus-visible:ring-2 rounded-xl font-semibold"
                />
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl py-6 text-base font-medium"
            >
              {isSubmitting ? "Creating..." : "Create Category"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
"use client";
import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectGroup,
  SelectLabel,
  SelectSeparator,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowDownCircle, Receipt } from "lucide-react";
import useFinanceStore from "@/store/useFinanceStore";
import { Feedback } from "../comp/Feedback";
import { formatSmartCurrency } from "@/hooks/formatSmartCurrency";
import { CURRENCY_SYMBOLS } from "../setting/options";
import { useFilteredFinance } from "@/hooks/useFilteredFinance";

export function AddExpenseModal({ trigger }) {
  const { activeWallets } = useFilteredFinance();
  const updateWallet = useFinanceStore((state) => state.updateWallet);
  const [form, setForm] = useState({ amount: "", category: "", walletId: "", label: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [open, setOpen] = useState(false);
  const addTransaction = useFinanceStore((state) => state.addTransaction);
  const [error, setError] = useState("");
  const user = useFinanceStore((state) => state.user);
  const symbol = CURRENCY_SYMBOLS[user?.currency] || "$";

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const numericAmount = Number(form.amount);
    const trimmedLabel = form.label.trim();

    // 1. Required fields check
    if (!form.amount || !form.category || !form.walletId || !trimmedLabel) {
      setError("Please fill in all the required fields.");
      return;
    }

    // 2. Amount validity check
    if (isNaN(numericAmount) || numericAmount <= 0) {
      setError("Please enter a valid amount greater than zero.");
      return;
    }

    // 3. Wallet existence check
    const selectedWallet = activeWallets.find(
      (w) => String(w._id) === form.walletId
    );
    if (!selectedWallet) {
      setError("Selected wallet not found or is archived.");
      return;
    }

    // 4. Sufficient balance check
    const currentBalance = Number(selectedWallet.balance) || 0;
    if (numericAmount > currentBalance) {
      setError(
        `Insufficient balance in ${selectedWallet.cardName}. Available: ${formatSmartCurrency(currentBalance, symbol)}`
      );
      return;
    }

    try {
      setIsSubmitting(true);
      const res = await fetch("/api/transaction", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: numericAmount,
          category: form.category,
          walletId: form.walletId,
          label: trimmedLabel,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Failed to complete Transaction");
      }
      updateWallet(data.updatedWallet);
      addTransaction(data.transaction);
      setForm({ amount: "", category: "", walletId: "", label: "" });
      setError("");
      setOpen(false);
    } catch (err) {
      setError(err.message || "An error occurred");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(val) => {
        setOpen(val);
        if (!val) setError("");
      }}
    >
      {/* 1. The Trigger Button */}
      {trigger ? (
        trigger
      ) : (
        <DialogTrigger className="group inline-flex w-full justify-center lg:w-1/4 items-center gap-2 px-3.5 py-2 bg-zinc-50 hover:bg-rose-50/60 text-zinc-700 hover:text-rose-600 border border-zinc-200/80 hover:border-rose-200 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer">
          <ArrowDownCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-rose-400 hidden xxs:inline group-hover:text-rose-500 transition-colors" />
          <span>Add Expense</span>
        </DialogTrigger>
      )}

      {/* 2. The Pop-up Modal */}
      <DialogContent className="w-[calc(100%-2rem)] sm:max-w-106.25 rounded-2xl border-zinc-200 shadow-xl">
        <DialogHeader>
          <DialogTitle className="text-base sm:text-lg md:text-xl text-zinc-800 font-bold flex items-center gap-2">
            <Receipt className="w-4 h-4 sm:w-5 sm:h-5 text-red-500 shrink-0" />
            <span>Log an Expense</span>
          </DialogTitle>
        </DialogHeader>

        <Feedback feedback={error} />
        <form onSubmit={handleSubmit}>
          <div className="grid gap-3 sm:gap-5 py-2 sm:py-4">
            {/* Amount Input */}
            <div className="grid gap-1.5 sm:gap-2">
              <Label htmlFor="amount" className="text-xs sm:text-sm text-zinc-700 font-medium">
                Amount
              </Label>
              <div className="relative">
                <span className="absolute left-3.5 sm:left-4 top-1/2 -translate-y-1/2 text-zinc-500 font-medium text-xs sm:text-sm">
                  {symbol}
                </span>
                <Input
                  id="amount"
                  type="number"
                  placeholder="0.00"
                  name="amount"
                  value={form.amount}
                  onChange={handleChange}
                  className="pl-7 sm:pl-8 py-4 sm:py-5  border-zinc-200 focus-visible:ring-red-500 focus-visible:ring-2 rounded-xl [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none text-xs sm:text-sm lg:text-[15px]  font-semibold"
                />
              </div>
            </div>

            {/* Category Dropdown */}
            <div className="grid gap-1.5 sm:gap-2 relative">
              <Label className="text-xs sm:text-sm text-zinc-700 font-medium">Category</Label>
              <Select value={form.category} onValueChange={(val) => setForm({ ...form, category: val })} required>
                <SelectTrigger className="w-full py-4 sm:py-5 rounded-xl border-zinc-200 focus:ring-red-500 text-xs sm:text-sm">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent position="popper" sideOffset={4} className="rounded-xl border-zinc-200 shadow-md max-h-100">
                  <SelectGroup>
                    <SelectLabel className="text-zinc-500 text-[10px] sm:text-xs uppercase tracking-wider">Living & Essentials</SelectLabel>
                    <SelectItem value="housing" className="text-xs sm:text-sm">🏠 Housing & Rent</SelectItem>
                    <SelectItem value="utilities" className="text-xs sm:text-sm">⚡ Utilities & Bills</SelectItem>
                    <SelectItem value="groceries" className="text-xs sm:text-sm">🛒 Groceries</SelectItem>
                  </SelectGroup>

                  <SelectSeparator />

                  <SelectGroup>
                    <SelectLabel className="text-zinc-500 text-[10px] sm:text-xs uppercase tracking-wider">Lifestyle</SelectLabel>
                    <SelectItem value="dining" className="text-xs sm:text-sm">🍔 Dining Out</SelectItem>
                    <SelectItem value="transport" className="text-xs sm:text-sm">🚗 Transportation & Gas</SelectItem>
                    <SelectItem value="shopping" className="text-xs sm:text-sm">🛍️ Shopping & Clothing</SelectItem>
                    <SelectItem value="personal" className="text-xs sm:text-sm">✨ Personal Care</SelectItem>
                    <SelectItem value="entertainment" className="text-xs sm:text-sm">🎬 Entertainment</SelectItem>
                    <SelectItem value="subscriptions" className="text-xs sm:text-sm">🔁 Subscriptions</SelectItem>
                  </SelectGroup>

                  <SelectSeparator />

                  <SelectGroup>
                    <SelectLabel className="text-zinc-500 text-[10px] sm:text-xs uppercase tracking-wider">Health & Family</SelectLabel>
                    <SelectItem value="health" className="text-xs sm:text-sm">💊 Health & Medical</SelectItem>
                    <SelectItem value="insurance" className="text-xs sm:text-sm">🛡️ Insurance</SelectItem>
                    <SelectItem value="family" className="text-xs sm:text-sm">👶 Family & Childcare</SelectItem>
                    <SelectItem value="pets" className="text-xs sm:text-sm">🐾 Pets</SelectItem>
                  </SelectGroup>

                  <SelectSeparator />

                  <SelectGroup>
                    <SelectLabel className="text-zinc-500 text-[10px] sm:text-xs uppercase tracking-wider">Misc</SelectLabel>
                    <SelectItem value="business" className="text-xs sm:text-sm">💼 Business & Work</SelectItem>
                    <SelectItem value="gifts" className="text-xs sm:text-sm">🎁 Gifts & Donations</SelectItem>
                    <SelectItem value="other" className="text-xs sm:text-sm">📦 Other / Miscellaneous</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            {/* Wallet Source Dropdown */}
            <div className="grid gap-1.5 sm:gap-2">
              <Label className="text-xs sm:text-sm text-zinc-700 font-medium">Paid From</Label>
              <Select value={form.walletId} onValueChange={(val) => setForm({ ...form, walletId: val })} required>
                <SelectTrigger className="w-full py-4 sm:py-5 rounded-xl border-zinc-200 focus:ring-red-500 text-xs sm:text-sm">
                  <SelectValue placeholder="Select a wallet">
                    {form.walletId
                      ? activeWallets.find((w) => String(w._id) === form.walletId)?.cardName
                      : "Origin"}
                  </SelectValue>
                </SelectTrigger>

                <SelectContent className="rounded-xl border-zinc-200 shadow-md">
                  {activeWallets.map((wallet) => (
                    <SelectItem key={wallet._id} value={String(wallet._id)} className="text-xs sm:text-sm">
                      {wallet.cardName} ({formatSmartCurrency(wallet.balance || 0, symbol)})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Description Input */}
            <div className="grid gap-1.5 sm:gap-2">
              <Label htmlFor="desc" className="text-xs sm:text-sm text-zinc-700 font-medium">
                What was it for?
              </Label>
              <Input
                id="desc"
                type="text"
                name="label"
                value={form.label}
                onChange={handleChange}
                required
                placeholder="e.g. Dinner"
                className="py-4 sm:py-5 border-zinc-200 focus-visible:ring-red-500 focus-visible:ring-2 rounded-xl text-xs sm:text-sm"
              />
            </div>
          </div>

          {/* 3. The Action Footer */}
          <DialogFooter className="mt-3 sm:mt-4">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl py-4 sm:py-6 text-xs sm:text-sm md:text-base font-medium flex items-center justify-center gap-2 transition-colors"
            >
              {isSubmitting ? <span>Saving...</span> : "Save Transaction"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
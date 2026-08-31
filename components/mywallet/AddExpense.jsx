"use client"
import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectGroup,
  SelectLabel,
  SelectSeparator
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowDownCircle, Receipt , Loader2 } from "lucide-react";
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
      <DialogContent className="sm:max-w-106.25 rounded-2xl border-zinc-200 shadow-xl">
        <DialogHeader>
          <DialogTitle className="text-xl text-zinc-800 font-bold flex items-center gap-2">
            <Receipt className="w-5 h-5 text-red-500" />
            Log an Expense
          </DialogTitle>
        </DialogHeader>

        <Feedback feedback={error} />
        <form onSubmit={handleSubmit}>
          <div className="grid gap-5 py-4">
            {/* Amount Input (Using our custom spinner-hidden CSS!) */}
            <div className="grid gap-2">
              <Label htmlFor="amount" className="text-zinc-700 font-medium">
                Amount
              </Label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 font-medium">
                  {symbol}
                </span>
                <Input
                  id="amount"
                  type="number"
                  placeholder="0.00"
                  name="amount"
                  value={form.amount}
                  onChange={handleChange}
                  className="pl-8 py-5 border-zinc-200 focus-visible:ring-red-500 focus-visible:ring-2 rounded-xl [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none text-lg font-semibold"
                />
              </div>
            </div>

            {/* Category Dropdown */}
            <div className="grid gap-2 relative">
              <Label className="text-zinc-700 font-medium">Category</Label>
              <Select value={form.category} onValueChange={(val) => setForm({ ...form, category: val })} required>
                <SelectTrigger className="w-full py-5 rounded-xl border-zinc-200 focus:ring-red-500">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent position="popper" sideOffset={4} className="rounded-xl border-zinc-200 shadow-md max-h-100">
                  <SelectGroup>
                    <SelectLabel className="text-zinc-500 text-xs uppercase tracking-wider">Living & Essentials</SelectLabel>
                    <SelectItem value="housing">🏠 Housing & Rent</SelectItem>
                    <SelectItem value="utilities">⚡ Utilities & Bills</SelectItem>
                    <SelectItem value="groceries">🛒 Groceries</SelectItem>
                  </SelectGroup>

                  <SelectSeparator />

                  <SelectGroup>
                    <SelectLabel className="text-zinc-500 text-xs uppercase tracking-wider">Lifestyle</SelectLabel>
                    <SelectItem value="dining">🍔 Dining Out</SelectItem>
                    <SelectItem value="transport">🚗 Transportation & Gas</SelectItem>
                    <SelectItem value="shopping">🛍️ Shopping & Clothing</SelectItem>
                    <SelectItem value="personal">✨ Personal Care</SelectItem>
                    <SelectItem value="entertainment">🎬 Entertainment</SelectItem>
                    <SelectItem value="subscriptions">🔁 Subscriptions</SelectItem>
                  </SelectGroup>

                  <SelectSeparator />

                  <SelectGroup>
                    <SelectLabel className="text-zinc-500 text-xs uppercase tracking-wider">Health & Family</SelectLabel>
                    <SelectItem value="health">💊 Health & Medical</SelectItem>
                    <SelectItem value="insurance">🛡️ Insurance</SelectItem>
                    <SelectItem value="family">👶 Family & Childcare</SelectItem>
                    <SelectItem value="pets">🐾 Pets</SelectItem>
                  </SelectGroup>

                  <SelectSeparator />

                  <SelectGroup>
                    <SelectLabel className="text-zinc-500 text-xs uppercase tracking-wider">Misc</SelectLabel>
                    <SelectItem value="business">💼 Business & Work</SelectItem>
                    <SelectItem value="gifts">🎁 Gifts & Donations</SelectItem>
                    <SelectItem value="other">📦 Other / Miscellaneous</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            {/* Wallet Source Dropdown */}
            <div className="grid gap-2">
              <Label className="text-zinc-700 font-medium">Paid From</Label>
              <Select value={form.walletId} onValueChange={(val) => setForm({ ...form, walletId: val })} required>
                <SelectTrigger className="w-full py-5 rounded-xl border-zinc-200 focus:ring-red-500">
                  <SelectValue placeholder="Select a wallet">
                    {form.walletId
                      ? activeWallets.find(w => String(w._id) === form.walletId)?.cardName
                      : "Origin"
                    }
                  </SelectValue>
                </SelectTrigger>

                <SelectContent className="rounded-xl border-zinc-200 shadow-md">
                  {activeWallets.map((wallet) => (
                    <SelectItem key={wallet._id} value={String(wallet._id)}>
                      {wallet.cardName} ({formatSmartCurrency(wallet.balance || 0, symbol)})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Description Input */}
            <div className="grid gap-2">
              <Label htmlFor="desc" className="text-zinc-700 font-medium">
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
                className="py-5 border-zinc-200 focus-visible:ring-red-500 focus-visible:ring-2 rounded-xl"
              />
            </div>
          </div>

          {/* 3. The Action Footer */}
          <DialogFooter>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl py-6 text-base font-medium flex items-center justify-center gap-2"
            >
              {isSubmitting ? ( 
                  <span>Saving...</span>            
              ) : (
                "Save Transaction"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
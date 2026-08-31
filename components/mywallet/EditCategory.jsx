"use client";
import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LayoutGrid } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import useFinanceStore from "@/store/useFinanceStore";
import { Feedback } from "../comp/Feedback";
import { formatSmartCurrency } from "@/hooks/formatSmartCurrency";
import { CURRENCY_SYMBOLS } from "../setting/options";
import { useFilteredFinance } from "@/hooks/useFilteredFinance";

export function EditeCategoryModal({ source, onClose }) {
  const { totalIncome, allocatedFunds, unallocatedFunds, activeWallets, currentMonthSavings, currentMonthSpendings } = useFilteredFinance();
  const [form, setForm] = useState({ name: "", balance: "" });

  const user = useFinanceStore((state) => state.user);
  const symbol = CURRENCY_SYMBOLS[user?.currency] || "$";

  const totalAllocatedSoFar = (Number(allocatedFunds) || 0) + (Number(currentMonthSavings) || 0) + (Number(currentMonthSpendings) || 0);
  const percentageAllocated = totalIncome > 0
    ? Math.min(Math.round((totalAllocatedSoFar / totalIncome) * 100), 100)
    : 0;

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const updateWallet = useFinanceStore((state) => state.updateWallet);

  useEffect(() => {
    if (!source) return;

    setForm({
      name: source.cardName || source.name || "",
      balance: source.balance ?? "",
    });
  }, [source]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleEdit = async (e) => {
    e.preventDefault();
    setError("");

    const trimmedName = form.name.trim();
    const numericBalance = Number(form.balance);

    if (!source?._id) {
      setError("Category not found.");
      return;
    }

    if (!trimmedName) {
      setError("Category name is required");
      return;
    }
    if (trimmedName.toLowerCase() === "savings_wallet" || trimmedName.toLowerCase() === "savings pool") {
      setError("This name is reserved for the savings pool.");
      return;
    }
  // 2. Duplicate check (Excludes the current category being edited)
    const isDuplicate = activeWallets.some(
      (w) =>
        String(w._id) !== String(source._id) &&
        (w.cardName || w.name || "").trim().toLowerCase() === trimmedName.toLowerCase()
    );

    if (isDuplicate) {
      setError("A category with this name already exists.");
      return;
    }

  // 3. Amount validity (Allow 0 or positive numbers)
    if (form.balance === "" || !Number.isFinite(numericBalance) || numericBalance < 0) {
      setError("Please enter a valid balance (0 or greater).");
      return;
    }


   // 4. Budget limit check
    const currentBalance = Number(source.balance) || 0;
    const maxAllowed = currentBalance + (Number(unallocatedFunds) || 0);

    if (numericBalance > maxAllowed) {
      setError(`Amount exceeds available funds (${formatSmartCurrency(maxAllowed, symbol)} max).`);
      return;
    }

    // 5. Early exit if nothing changed
    const originalName = (source.cardName || source.name || "").trim();
    if (trimmedName === originalName && numericBalance === currentBalance) {
      onClose();
      return;
    }

    try {
      setIsSubmitting(true);
      const res = await fetch(`/api/wallet?id=${source._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          balance: numericBalance,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Failed to edit category");
        return;
      }

      updateWallet(data.wallet);
      setForm({ name: "", balance: "" });
      onClose();
    } catch (err) {
      setError(err.message || "An error occurred");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={true} onOpenChange={(isOpen) => { if (!isOpen) onClose() }}>
      <DialogContent className="sm:max-w-106.25 rounded-2xl border-zinc-200 shadow-xl">
        <form onSubmit={handleEdit}>
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <LayoutGrid className="w-5 h-5 text-emerald-600" />
              Edit Budget Category
            </DialogTitle>
          </DialogHeader>

          <Feedback feedback={error} />
          {/* --- THE NEW BUDGET CONTEXT DISPLAY --- */}
          <div className="bg-zinc-50 p-4 rounded-xl border border-zinc-100 my-2 space-y-3">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1">Available to Allocate</p>
                <h4 className="text-2xl font-bold text-zinc-900">{formatSmartCurrency(unallocatedFunds, symbol)}</h4>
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
              <Label className="text-zinc-700 font-medium">Allocated Balance</Label>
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
              type="Submit"
              disabled={isSubmitting}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl py-6 text-base font-medium"
            >
              {isSubmitting ? "Saving Changes..." : "Save Changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
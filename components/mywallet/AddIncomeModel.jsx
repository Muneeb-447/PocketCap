"use client";
import { ArrowUpCircle, WalletCards } from "lucide-react";
import { useState } from "react";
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
import useFinanceStore from "@/store/useFinanceStore";
import { Feedback } from "../comp/Feedback";
import { CURRENCY_SYMBOLS } from "../setting/options";

export function AddIncomeModal() {
  const [form, setForm] = useState({ name: "", amount: "" });
  const [isOpen, setIsOpen] = useState(false);
  const addIncomeSource = useFinanceStore((state) => state.addIncomeSource);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const user = useFinanceStore((state) => state.user);
  const symbol = CURRENCY_SYMBOLS[user?.currency] || "$";

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const trimmedName = form.name.trim();
    const numericAmount = Number(form.amount);

    // 1. Check for empty fields
    if (!form.amount || !trimmedName) {
      setError("Please fill in both the amount and source name.");
      return;
    }

    // 2. Validate amount is a positive number
    if (isNaN(numericAmount) || numericAmount <= 0) {
      setError("Please enter an income amount greater than 0.");
      return;
    }

    const existingSources = useFinanceStore.getState().incomeSources || [];
    const isDuplicate = existingSources.some(
      (source) => (source.name || "").trim().toLowerCase() === trimmedName.toLowerCase()
    );

    if (isDuplicate) {
      setError("An income source with this name already exists.");
      return;
    }

    try {
      setIsSubmitting(true);
      const res = await fetch("/api/income", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          amount: numericAmount,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Failed to create category");
        return;
      }

      addIncomeSource(data.income);
      setForm({ name: "", amount: "" });
      setError("");
      setIsOpen(false);
    } catch (err) {
      setError(err.message || "An error occurred");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        setIsOpen(open);
        if (!open) {
          setError("");
        }
      }}
    >
      <DialogTrigger className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.25 bg-emerald-500 hover:bg-emerald-600 text-white text-xs sm:text-sm font-medium rounded-xl shadow-sm hover:shadow-md transition-all cursor-pointer">
        <ArrowUpCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
        <span>Add Income</span>
      </DialogTrigger>

      <DialogContent className="w-[calc(100%-2rem)] sm:max-w-106.25 rounded-2xl border-zinc-200 shadow-xl">
        <DialogHeader>
          <DialogTitle className="text-base sm:text-lg md:text-xl font-bold flex items-center gap-2">
            <WalletCards className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-500 shrink-0" />
            <span>Log Monthly Income</span>
          </DialogTitle>
        </DialogHeader>

        <Feedback feedback={error} />

        <form onSubmit={handleSubmit}>
          <div className="grid gap-3 sm:gap-5 py-2 sm:py-4">
            <div className="grid gap-1.5 sm:gap-2">
              <Label htmlFor="income-amount" className="text-xs sm:text-sm text-zinc-700 font-medium">
                Amount <span className="text-[10px] sm:text-xs text-zinc-500 font-normal">(Goes to Unallocated Pool)</span>
              </Label>
              <div className="relative">
                <span className="absolute left-3.5 sm:left-4 top-1/2 -translate-y-1/2 text-zinc-500 font-medium text-xs sm:text-sm">
                  {symbol}
                </span>
                <Input
                  id="income-amount"
                  type="number"
                  name="amount"
                  placeholder="0.00"
                  value={form.amount}
                  onChange={handleChange}
                  className="pl-7 sm:pl-8 py-4 sm:py-5 border-zinc-200 focus-visible:ring-emerald-500 focus-visible:ring-2 rounded-xl [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none text-xs sm:text-sm lg:text-[15px] font-semibold"
                />
              </div>
            </div>

            <div className="grid gap-1.5 sm:gap-2">
              <Label htmlFor="income-source" className="text-xs sm:text-sm text-zinc-700 font-medium">
                Source
              </Label>
              <Input
                id="income-source"
                type="text"
                name="name"
                placeholder="e.g., Salary, Freelance Client"
                value={form.name}
                onChange={handleChange}
                className="py-4 sm:py-5 border-zinc-200 focus-visible:ring-emerald-500 focus-visible:ring-2 rounded-xl text-xs sm:text-sm"
              />
            </div>
          </div>

          <DialogFooter className="mt-3 sm:mt-4">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl py-4 sm:py-6 text-xs sm:text-sm md:text-base font-medium transition-colors"
            >
              {isSubmitting ? "Adding..." : "Add to Monthly Pool"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
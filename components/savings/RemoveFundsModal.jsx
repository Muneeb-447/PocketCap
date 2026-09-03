"use client";
import React, { useState } from "react";
import { Feedback } from "../comp/Feedback";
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
import { Target, Minus } from "lucide-react";
import { CURRENCY_SYMBOLS } from "../setting/options";
import { formatCurrency } from "@/hooks/formatSmartCurrency";

export default function RemoveFundsModal({ goalName, amountSaved, goalId }) {
  const [amount, setAmount] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const updateSavingsCard = useFinanceStore((state) => state.updateSavingsCard);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const user = useFinanceStore((state) => state.user);
  const symbol = CURRENCY_SYMBOLS[user?.currency] || "$";

  const handleRemoveFunds = async (e) => {
    e?.preventDefault();
    const amountToRemove = parseFloat(amount);

    if (!amount || isNaN(amountToRemove) || amountToRemove <= 0) {
      setError("Please enter a valid amount greater than zero.");
      return;
    }

    if (amountToRemove > (amountSaved ?? 0)) {
      setError(
        `Cannot remove more than the saved balance of ${formatCurrency(
          amountSaved ?? 0,
          symbol
        )}.`
      );
      return;
    }

    try {
      setError("");
      setIsSubmitting(true);
      const res = await fetch(`/api/savings/removefunds?id=${goalId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ amountToRemove }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Failed to remove funds");
        throw new Error(data.message || "Failed to remove funds");
      }

      updateSavingsCard(data.savingsCard);
      setAmount("");
      setError("");
      setIsOpen(false);

    } catch (error) {
      console.error("Error removing funds:", error.message);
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
          setAmount("");
        }
      }}
    >
      <DialogTrigger className="w-full inline-flex items-center justify-center bg-zinc-50 hover:bg-zinc-100 text-zinc-900 border border-zinc-200 hover:border-red-200 hover:text-red-700 shadow-sm rounded-xl py-2 sm:py-2.5 px-3 sm:px-4 font-medium text-xs sm:text-sm transition-all cursor-pointer">
        <Minus className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2 shrink-0" />
        <span>Remove Funds</span>
      </DialogTrigger>

      <DialogContent className="w-[calc(100%-2rem)] sm:max-w-106.25 p-4 sm:p-6 rounded-2xl border-zinc-200 shadow-xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="text-left">
          <DialogTitle className="text-sm sm:text-base md:text-xl font-bold flex items-center gap-2">
            <Target className="w-4 h-4 sm:w-5 sm:h-5 text-red-600 shrink-0" />
            <span>Remove Funds from Goals</span>
          </DialogTitle>
        </DialogHeader>

        <Feedback feedback={error} />
        <form onSubmit={handleRemoveFunds}>
          <div className="grid gap-2 sm:gap-3 py-2 sm:py-3">
            <div className="grid gap-1 sm:gap-1.5">
              <Label className="text-[11px] sm:text-xs text-zinc-700 font-medium">
                Amount{" "}
                <span className="text-[10px] sm:text-xs text-zinc-500 font-normal">
                  ({formatCurrency(amountSaved ?? 0, symbol)} saved)
                </span>
              </Label>
              <div className="relative">
                <span className="absolute left-2.5 sm:left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 font-medium text-[11px] sm:text-xs">
                  {symbol}
                </span>
                <Input
                  type="number"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => {
                    setAmount(e.target.value);
                    if (error) setError("");
                  }}
                  className="pl-6 sm:pl-8 h-9 sm:h-11 border-zinc-300 focus-visible:ring-red-500 focus-visible:ring-2 rounded-xl [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none font-semibold :text-xs md:text-sm  placeholder:text-xs w-full"
                />
              </div>
            </div>
          </div>

          <DialogFooter className="mt-3">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-red-600 hover:bg-red-700 text-white rounded-xl h-10 sm:h-11 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer shadow-xs transition-colors"
            >
              {isSubmitting ? "Removing..." : "Confirm Removal"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
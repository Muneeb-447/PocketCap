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
import { Target, Plus } from "lucide-react";
import useFinanceStore from "@/store/useFinanceStore";
import { formatCurrency } from "@/hooks/formatSmartCurrency";
import { CURRENCY_SYMBOLS } from "../setting/options";

export default function AddFundsModal({ goalName, amountRemaining, goalId }) {
    const [amount, setAmount] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState("");
    const updateSavingsCard = useFinanceStore((state) => state.updateSavingsCard);
      const [isOpen, setIsOpen] = useState(false);

      const user = useFinanceStore((state) => state.user);
  const symbol = CURRENCY_SYMBOLS[user?.currency] || "$";

    const handleAddFunds = async (id, amount) => {
        setError("");
        if (!amount || Number(amount) <= 0) {
            setError("Please enter an amount greater than zero.");
            return;
        }
        try {
            setIsSubmitting(true);
            const res = await fetch(`/api/savings/addfunds?id=${id}`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ amountToAdd: amount }),
            });

            const data = await res.json();

            if (!res.ok) {
                setError(data.message || "Failed to add funds");
                throw new Error(data.message || "Failed to add funds");
            }

            updateSavingsCard(data.savingsCard);
            setAmount("");
            setError("");

      setIsOpen(false);
        } catch (error) {
            console.error("Error adding funds:", error.message);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={(open) => {
            setIsOpen(open)
            if (!open) setError("");
        }}>
            {/* 1. The Trigger Button - Now Emerald */}
            <DialogTrigger className="w-full inline-flex items-center justify-center bg-zinc-50 hover:bg-zinc-100 text-zinc-900 border border-zinc-200 shadow-sm rounded-xl py-2.5 px-4 font-medium text-sm transition-all group-hover:border-emerald-200 group-hover:bg-emerald-50 group-hover:text-emerald-700 cursor-pointer">
                <Plus className="w-4 h-4 mr-2" />
                <span>Add Funds</span>
            </DialogTrigger>

            <DialogContent className="sm:max-w-106.25 rounded-2xl border-zinc-200 shadow-xl">
                <DialogHeader>
                    {/* Target Icon - Now Emerald */}
                    <DialogTitle className="text-xl font-bold flex items-center gap-2">
                        <Target className="w-5 h-5 text-emerald-600" />
                        Add Funds To Goals
                    </DialogTitle>
                </DialogHeader>

                <Feedback feedback={error} /> 

                <div className="grid gap-2">
                    <Label className="text-zinc-700 pb-1 font-medium">Amount
                        <span className="text-xs text-zinc-500">({formatCurrency(amountRemaining ?? 0, symbol)} Remaining)</span>
                    </Label>
                    <div className="relative ">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 font-medium">{symbol}</span>
                        <Input
                            type="number"
                            placeholder="0.00"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            className="pl-8 py-5 border-zinc-300 focus-visible:ring-emerald-600 focus-visible:ring-2 rounded-xl [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none font-semibold w-full"
                        />
                    </div>
                </div>

                <DialogFooter>
                    <Button
                        type='button'
                        disabled={isSubmitting}
                        className="w-full bg-zinc-900 hover:bg-zinc-800 text-white rounded-xl py-6 text-base font-medium"
                        onClick={() => { handleAddFunds(goalId, amount) }}
                    >
                        {isSubmitting ? "Transferring..." : "Confirm Transfer"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
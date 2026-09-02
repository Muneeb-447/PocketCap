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

        // 1. Basic positive number validation
        if (!amount || isNaN(amountToRemove) || amountToRemove <= 0) {
            setError("Please enter a valid amount greater than zero.");
            return;
        }

        // 2. Upper-bound check: prevent withdrawing more than currently saved in this goal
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
            console.log("Remove Funds Response:", data);
            console.log("Remove Funds Response Status:", res.status);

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
            <DialogTrigger className="w-full inline-flex items-center justify-center bg-zinc-50 hover:bg-zinc-100 text-zinc-900 border border-zinc-200 hover:border-red-200 hover:text-red-700 shadow-sm rounded-xl py-2.5 px-4 font-medium text-sm transition-all cursor-pointer">
                <Minus className="w-4 h-4 mr-2" />
                <span>Remove Funds</span>
            </DialogTrigger>

            <DialogContent className="sm:max-w-106.25 rounded-2xl border-zinc-200 shadow-xl">
                <DialogHeader>
                    <DialogTitle className="text-xl font-bold flex items-center gap-2">
                        <Target className="w-5 h-5 text-red-600" />
                        Remove Funds from Goals
                    </DialogTitle>
                </DialogHeader>

                <Feedback feedback={error} />
                <form onSubmit={handleRemoveFunds}>
                    <div className="grid gap-2">
                        <Label className="text-zinc-700 font-medium">
                            Amount <span className="text-xs text-zinc-500">({formatCurrency(amountSaved ?? 0, symbol)} saved)</span>
                        </Label>
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 font-medium">{symbol}</span>
                            <Input
                                type="number"
                                placeholder="0.00"
                                value={amount}
                                onChange={(e) => {
                                    setAmount(e.target.value);
                                    if (error) setError("");
                                }}
                                className="pl-8 py-5 border-zinc-300 focus-visible:ring-emerald-600 focus-visible:ring-2 rounded-xl [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none font-semibold w-full"
                            />
                        </div>
                    </div>

                    <DialogFooter>
                        <Button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full bg-red-600 hover:bg-red-700 text-white rounded-xl h-11 text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                        >
                            {isSubmitting ? "Removing..." : "Confirm Removal"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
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

import { Target, Plus} from "lucide-react";

export default function AddFundsModal({ goalName, amountRemaining }) {
    const [amount, setAmount] = useState("");
  

    return (
        <Dialog> 
            {/* 1. The Trigger Button - Now Emerald */}
            <DialogTrigger className="w-full" >
                <Button className="w-full bg-zinc-50 hover:bg-zinc-100 text-zinc-900 border border-zinc-200 shadow-sm rounded-xl py-5 transition-all group-hover:border-emerald-200 group-hover:bg-emerald-50 group-hover:text-emerald-700">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Funds
                </Button>
            </DialogTrigger>

            <DialogContent className="sm:max-w-106.25 rounded-2xl border-zinc-200 shadow-xl">
                <DialogHeader>
                    {/* Target Icon - Now Emerald */}
                    <DialogTitle className="text-xl font-bold flex items-center gap-2">
                        <Target className="w-5 h-5 text-emerald-600" />
                        Add Funds To Goals
                    </DialogTitle>
                </DialogHeader>

                <div className="grid gap-2">
                    <Label className="text-zinc-700 font-medium">Amount <span className="text-xs text-zinc-500">($600 Remaining)</span></Label>
                    <div className="relative ">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 font-medium">$</span>
                        <Input
                            type="number"
                            placeholder="0.00"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            className="pl-8 py-5 border-zinc-300 focus-visible:ring-emerald-600 rounded-xl [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none font-semibold w-full"
                        />
                    </div>

                </div>

                <DialogFooter>
                    <Button className="w-full bg-zinc-900 hover:bg-zinc-800 text-white rounded-xl py-6 text-base font-medium">
                        Confirm Transfer
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
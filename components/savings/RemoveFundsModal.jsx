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

import { Target, Plus , Minus } from "lucide-react";

export default function RemoveFundsModal({ goalName, amountRemaining }) {
    const [amount, setAmount] = useState("");


    return (
        <Dialog>

            <DialogTrigger className="w-full" >
                <Button className="w-full bg-zinc-50  text-zinc-900 border border-zinc-200 shadow-sm rounded-xl py-5 transition-all hover:border-red-200 hover:bg-zinc-100 hover:text-red-700">
                    <Minus className="w-4 h-4 mr-2" />
                    Remove Funds
                </Button>
            </DialogTrigger>

            <DialogContent className="sm:max-w-106.25 rounded-2xl border-zinc-200 shadow-xl">

                <DialogHeader>
                    <DialogTitle className="text-xl font-bold flex items-center gap-2">
                        <Target className="w-5 h-5 text-red-600" />
                        Remove Funds from Goals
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
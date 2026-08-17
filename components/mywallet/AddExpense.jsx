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
  SelectValue
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowDownCircle, Receipt } from "lucide-react";

export function AddExpenseModal() {
  const [amount, setAmount] = useState("");
  const [wallet, setWallet] = useState("");
  const [category, setCategory] = useState("");

  return (
    <Dialog>
      {/* 1. The Trigger Button */}
      <DialogTrigger >
        <Button className="bg-red-500 hover:bg-red-600 text-white rounded-xl flex items-center gap-2 px-6 py-6 shadow-sm transition-all hover:shadow-md">
          <ArrowDownCircle className="w-5 h-5" />
          <span className="font-medium text-base">Add Expense</span>
        </Button>
      </DialogTrigger>

      {/* 2. The Pop-up Modal */}
      <DialogContent className="sm:max-w-106.25 rounded-2xl border-zinc-200 shadow-xl">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold flex items-center gap-2">
            <Receipt className="w-5 h-5 text-red-500" />
            Log an Expense
          </DialogTitle>
        </DialogHeader>

        <div className="grid gap-5 py-4">

          {/* Amount Input (Using our custom spinner-hidden CSS!) */}
          <div className="grid gap-2">
            <Label htmlFor="amount" className="text-zinc-700 font-medium">
              Amount
            </Label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 font-medium">
                $
              </span>
              <Input
                id="amount"
                type="number"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="pl-8 py-5 border-zinc-200 focus-visible:ring-red-500 focus-visible:ring-2 rounded-xl [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none text-lg font-semibold"
              />
            </div>
          </div>

          {/* Category Dropdown */}
          <div className="grid gap-2 relative">
            <Label className="text-zinc-700 font-medium">Category</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="w-full py-5 rounded-xl border-zinc-200 focus:ring-red-500">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent className="rounded-xl absolute -top-11 -translate-x-1/2 border-zinc-200 shadow-md">
                <SelectItem value="food">🍔 Food & Dining</SelectItem>
                <SelectItem value="shopping">🛍️ Shopping</SelectItem>
                <SelectItem value="transport">🚗 Transportation</SelectItem>
                <SelectItem value="health">💊 Health & Medical</SelectItem>
                <SelectItem value="personal">✨ Personal Care</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Wallet Source Dropdown */}
          <div className="grid gap-2">
            <Label className="text-zinc-700 font-medium">Paid From</Label>
            <Select value={wallet} onValueChange={setWallet}>

              <SelectTrigger className="w-full py-5 rounded-xl border-zinc-200 focus:ring-red-500">
                <SelectValue placeholder="Select a wallet" />
              </SelectTrigger>

              <SelectContent className="rounded-xl  border-zinc-200 shadow-md">
                <SelectItem value="checking">Main Checking</SelectItem>
                <SelectItem value="credit">Credit Card</SelectItem>
                <SelectItem value="cash">Cash in Pocket</SelectItem>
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
              placeholder="e.g. Dinner"
              className="py-5 border-zinc-200 focus-visible:ring-red-500 focus-visible:ring-2 rounded-xl"
            />
          </div>

        </div>

        {/* 3. The Action Footer */}
        <DialogFooter>
          <Button className="w-full bg-zinc-900 hover:bg-zinc-800 text-white rounded-xl py-6 text-base font-medium">
            Save Transaction
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
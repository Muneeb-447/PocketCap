"use client"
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
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Button } from "../ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function AddIncomeModal() {
  const [amount, setAmount] = useState("");
  const [wallet, setWallet] = useState("");

  return (
    <Dialog>
      <DialogTrigger >
        {/* Emerald Green for Income */}
        <Button className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl flex items-center gap-2 px-6 py-6 shadow-sm transition-all hover:shadow-md">
          <ArrowUpCircle className="w-5 h-5" />
          <span className="font-medium text-base">Add Income</span>
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-106.25 rounded-2xl border-zinc-200 shadow-xl">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold flex items-center gap-2">
            <WalletCards className="w-5 h-5 text-emerald-500" />
            Log Income
          </DialogTitle>
        </DialogHeader>

        <div className="grid gap-5 py-4">
          <div className="grid gap-2">
            <Label htmlFor="income-amount" className="text-zinc-700 font-medium">Amount</Label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 font-medium">$</span>
              <Input
                id="income-amount"
                type="number"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="pl-8 py-5 border-zinc-200 focus-visible:ring-emerald-500 focus-visible:ring-2 rounded-xl [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none text-lg font-semibold"
              />
            </div>
          </div>

          <div className="grid gap-2">
            <Label className="text-zinc-700 font-medium">Deposit To</Label>
            <Select value={wallet} onValueChange={setWallet}>
              <SelectTrigger className="w-full py-5 rounded-xl border-zinc-200 focus:ring-emerald-500">
                <SelectValue placeholder="Select a wallet" />
              </SelectTrigger>
              <SelectContent className="rounded-xl border-zinc-200 shadow-md">
                <SelectItem value="checking">Main Checking</SelectItem>
                <SelectItem value="savings">Emergency Fund</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="income-desc" className="text-zinc-700 font-medium">Source (e.g., Salary, Freelance)</Label>
            <Input id="income-desc" type="text" placeholder="e.g., Web Dev Client" className="py-5 border-zinc-200 focus-visible:ring-emerald-500 focus-visible:ring-2 rounded-xl" />
          </div>
        </div>

        <DialogFooter>
          <Button className="w-full bg-zinc-900 hover:bg-zinc-800 text-white rounded-xl py-6 text-base font-medium">
            Save Income
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
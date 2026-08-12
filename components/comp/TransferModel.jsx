"use client"
import { ArrowRightLeft, Repeat } from "lucide-react";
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

export function TransferModal() {
  const [amount, setAmount] = useState("");
  const [fromWallet, setFromWallet] = useState("");
  const [toWallet, setToWallet] = useState("");

  return (
    <Dialog>
      <DialogTrigger >
        {/* Blue for Neutral internal movement */}
        <Button className="bg-blue-500 hover:bg-blue-600 text-white rounded-xl flex items-center gap-2 px-6 py-6 shadow-sm transition-all hover:shadow-md">
          <ArrowRightLeft className="w-5 h-5" />
          <span className="font-medium text-base">Transfer</span>
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-106.25 rounded-2xl border-zinc-200 shadow-xl">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold flex items-center gap-2">
            <Repeat className="w-5 h-5 text-blue-500" />
            Transfer Funds
          </DialogTitle>
        </DialogHeader>

        <div className="grid gap-5 py-4">
          <div className="grid gap-2">
            <Label htmlFor="transfer-amount" className="text-zinc-700 font-medium">Amount to Transfer</Label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 font-medium">$</span>
              <Input
                id="transfer-amount"
                type="number"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="pl-8 py-5 border-zinc-200 focus-visible:ring-blue-500 focus-visible:ring-2 rounded-xl [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none text-lg font-semibold"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* FROM WALLET */}
            <div className="grid gap-2">
              <Label className="text-zinc-700 font-medium">From</Label>
              <Select value={fromWallet} onValueChange={setFromWallet}>
                <SelectTrigger className="w-full py-5 rounded-xl border-zinc-200 focus:ring-blue-500">
                  <SelectValue placeholder="Origin" />
                </SelectTrigger>
                <SelectContent className="rounded-xl border-zinc-200 shadow-md">
                  <SelectItem value="checking">Main Checking</SelectItem>
                  <SelectItem value="savings">Emergency Fund</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* TO WALLET */}
            <div className="grid gap-2">
              <Label className="text-zinc-700 font-medium">To</Label>
              <Select value={toWallet} onValueChange={setToWallet}>
                <SelectTrigger className="w-full py-5 rounded-xl border-zinc-200 focus:ring-blue-500">
                  <SelectValue placeholder="Destination" />
                </SelectTrigger>
                <SelectContent className="rounded-xl border-zinc-200 shadow-md">
                  <SelectItem value="credit">Credit Card</SelectItem>
                  <SelectItem value="savings">Emergency Fund</SelectItem>
                </SelectContent>
              </Select>
            </div>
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
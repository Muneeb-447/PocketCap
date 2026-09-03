"use client";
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
  SelectValue,
  SelectGroup,
  SelectLabel
} from "@/components/ui/select";
import { Button } from "../ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import useFinanceStore from "@/store/useFinanceStore";
import { Feedback } from "../comp/Feedback";
import { formatSmartCurrency } from "@/hooks/formatSmartCurrency";
import { CURRENCY_SYMBOLS } from "../setting/options";
import { useFilteredFinance } from "@/hooks/useFilteredFinance";

export function TransferModal({ trigger }) {
  const { unallocatedSavings, activeWallets } = useFilteredFinance();
  const updateWallet = useFinanceStore((state) => state.updateWallet);
  const addSavingsTransaction = useFinanceStore(state => state.addSavingsTransaction);
  const user = useFinanceStore((state) => state.user);
  const symbol = CURRENCY_SYMBOLS[user?.currency] || "$";

  const [form, setForm] = useState({ amount: "", fromWalletId: "", toWalletId: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const numericAmount = Number(form.amount);
    if (!form.amount || !form.fromWalletId || !form.toWalletId) {
      setError("Please fill in all fields.");
      return;
    }
    if (isNaN(numericAmount) || numericAmount <= 0) {
      setError("Please enter a transfer amount greater than 0.");
      return;
    }

    if (form.fromWalletId === form.toWalletId) {
      setError("Cannot transfer to the same wallet");
      return;
    }

    // Validate source balance (Wallet vs. Savings Pool)
    if (form.fromWalletId === "savings_wallet") {
      const availableSavings = Number(unallocatedSavings) || 0;
      if (numericAmount > availableSavings) {
        setError(`Insufficient savings. Available: ${formatSmartCurrency(availableSavings, symbol)}`);
        return;
      }
    } else {
      const sourceWallet = activeWallets.find((w) => String(w._id) === form.fromWalletId);

      if (!sourceWallet) {
        setError("Selected source wallet not found.");
        return;
      }

      const sourceBalance = Number(sourceWallet.balance) || 0;
      if (numericAmount > sourceBalance) {
        setError(`Insufficient wallet balance. Available: ${formatSmartCurrency(sourceBalance, symbol)}`);
        return;
      }
    }

    if (form.toWalletId !== "savings_wallet") {
      const destWallet = activeWallets.find((w) => String(w._id) === form.toWalletId);
      if (!destWallet) {
        setError("Selected destination wallet not found.");
        return;
      }
    }

    try {
      setIsSubmitting(true);
      const res = await fetch("/api/transfer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: numericAmount,
          fromWalletId: form.fromWalletId,
          toWalletId: form.toWalletId,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Failed to transfer funds");
      }

      if (data.updatedFromWallet) updateWallet(data.updatedFromWallet);
      if (data.updatedToWallet) updateWallet(data.updatedToWallet);
      if (data.newTransaction) addSavingsTransaction(data.newTransaction);

      setForm({ amount: "", fromWalletId: "", toWalletId: "" });
      setOpen(false);
    } catch (err) {
      setError(err.message || "An error occurred");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(val) => {
      setOpen(val);
      if (!val) setError("");
    }}>
      {trigger ? (
        trigger
      ) : (
        <DialogTrigger className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-blue-500 hover:bg-blue-600 text-white font-medium text-xs sm:text-sm md:text-base rounded-xl shadow-sm hover:shadow-md transition-all cursor-pointer">
          <ArrowRightLeft className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
          <span>Transfer</span>
        </DialogTrigger>
      )}

      <DialogContent className="w-[calc(100%-2rem)] sm:max-w-106.25 rounded-2xl border-zinc-200 shadow-xl">
        <DialogHeader>
          <DialogTitle className="text-base sm:text-lg md:text-xl text-zinc-800 font-bold flex items-center gap-2">
            <Repeat className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500 shrink-0" />
            <span>Transfer Funds</span>
          </DialogTitle>
        </DialogHeader>

        <Feedback feedback={error} />
        <form onSubmit={handleSubmit}>
          <div className="grid gap-3 sm:gap-5 py-2 sm:py-4">
            <div className="grid gap-1.5 sm:gap-2">
              <Label htmlFor="transfer-amount" className="text-xs sm:text-sm text-zinc-700 font-medium">
                Amount to Transfer
              </Label>
              <div className="relative">
                <span className="absolute left-3.5 sm:left-4 top-1/2 -translate-y-1/2 text-zinc-500 font-medium text-xs sm:text-sm">
                  {symbol}
                </span>
                <Input
                  id="transfer-amount"
                  type="number"
                  placeholder="0.00"
                  name="amount"
                  value={form.amount}
                  onChange={handleChange}
                  className="pl-7 sm:pl-8 py-4 sm:py-5 border-zinc-200 focus-visible:ring-blue-500 focus-visible:ring-2 rounded-xl  [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none text-xs sm:text-sm lg:text-[15px] font-semibold"
                />
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:gap-4">
              {/* FROM WALLET */}
              <div className="grid gap-1.5 sm:gap-2">
                <Label className="text-xs sm:text-sm text-zinc-700 font-medium">From</Label>
                <Select
                  value={form.fromWalletId}
                  onValueChange={(val) => setForm({ ...form, fromWalletId: val })}
                  required
                >
                  <SelectTrigger className="w-full py-4 sm:py-5 rounded-xl border-zinc-200 focus:ring-blue-500 text-xs sm:text-sm">
                    <SelectValue placeholder="Select a wallet">
                      {form.fromWalletId === "savings_wallet"
                        ? "💰 Savings Pool"
                        : activeWallets.find((w) => String(w._id) === form.fromWalletId)?.cardName || "Select a wallet"}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent className="rounded-xl border-zinc-200 shadow-md">
                    <SelectGroup>
                      <SelectLabel className="text-zinc-500 font-bold text-[10px] sm:text-xs uppercase">Savings</SelectLabel>
                      <SelectItem value="savings_wallet" className="text-xs sm:text-sm">
                        💰 Savings Pool
                      </SelectItem>
                    </SelectGroup>

                    <SelectGroup>
                      <SelectLabel className="text-zinc-500 font-bold text-[10px] sm:text-xs uppercase">Wallets</SelectLabel>
                      {activeWallets.map((wallet) => (
                        <SelectItem key={wallet._id} value={String(wallet._id)} className="text-xs sm:text-sm">
                          {wallet.cardName} ({formatSmartCurrency(wallet.balance || 0, symbol)})
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>

              {/* TO WALLET */}
              <div className="grid gap-1.5 sm:gap-2">
                <Label className="text-xs sm:text-sm text-zinc-700 font-medium">To</Label>
                <Select
                  value={form.toWalletId}
                  onValueChange={(val) => setForm({ ...form, toWalletId: val })}
                  required
                >
                  <SelectTrigger className="w-full py-4 sm:py-5 rounded-xl border-zinc-200 focus:ring-blue-500 text-xs sm:text-sm">
                    <SelectValue placeholder="Select a wallet">
                      {form.toWalletId === "savings_wallet"
                        ? "💰 Savings Pool"
                        : activeWallets.find((w) => String(w._id) === form.toWalletId)?.cardName || "Select a wallet"}
                    </SelectValue>
                  </SelectTrigger>

                  <SelectContent className="rounded-xl border-zinc-200 shadow-md">
                    <SelectGroup>
                      <SelectLabel className="text-zinc-500 font-bold text-[10px] sm:text-xs uppercase">Savings</SelectLabel>
                      <SelectItem value="savings_wallet" className="text-xs sm:text-sm">
                        💰 Savings Pool
                      </SelectItem>
                    </SelectGroup>

                    <SelectGroup>
                      <SelectLabel className="text-zinc-500 font-bold text-[10px] sm:text-xs uppercase">Wallets</SelectLabel>
                      {activeWallets.map((wallet) => (
                        <SelectItem key={wallet._id} value={String(wallet._id)} className="text-xs sm:text-sm">
                          {wallet.cardName} ({formatSmartCurrency(wallet.balance || 0, symbol)})
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <DialogFooter className="mt-3 sm:mt-4">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl py-4 sm:py-6 text-xs sm:text-sm md:text-base font-medium transition-colors"
            >
              {isSubmitting ? "Transferring..." : "Confirm Transfer"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
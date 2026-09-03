"use client";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { Calendar as CalendarIcon } from "lucide-react";
import { format, addYears } from "date-fns";
import { Calendar } from "@/components/ui/calendar";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { CalendarClock } from "lucide-react";
import useFinanceStore from "@/store/useFinanceStore";
import DataLoader from "../DataLoader";
import { Feedback } from "../comp/Feedback";
import { formatSmartCurrency } from "@/hooks/formatSmartCurrency";
import { useFilteredFinance } from "@/hooks/useFilteredFinance";
import { CURRENCY_SYMBOLS } from "../setting/options";
import { syncAndProcessSubscriptions } from "../DataLoader";

export default function EditSubscriptionModal({ source, onClose }) {
  const { activeWallets } = useFilteredFinance();

  const user = useFinanceStore((state) => state.user);
  const symbol = CURRENCY_SYMBOLS[user?.currency] || "$";

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const updateSubscription = useFinanceStore((state) => state.updateSubscription);

  const [form, setForm] = useState({
    name: source?.name || "",
    amount: source?.amount || "",
    walletId: source?.walletId || "",
    frequency: source?.frequency || "monthly",
    nextDueDate: source?.nextDueDate ? new Date(source.nextDueDate) : null
  });

  const handleEdit = async (e) => {
    e.preventDefault();
    setError("");

    if (!source?._id) {
      setError("Subscription source not found.");
      return;
    }

    const trimmedName = form.name.trim();
    const numericAmount = Number(form.amount);

    if (!trimmedName || form.amount === "" || !form.walletId || !form.nextDueDate || !form.frequency) {
      setError("Please fill in all the required fields.");
      return;
    }

    if (isNaN(numericAmount) || numericAmount <= 0) {
      setError("Please enter a valid amount greater than zero.");
      return;
    }

    const parsedDate = new Date(form.nextDueDate);
    if (isNaN(parsedDate.getTime())) {
      setError("Please select a valid due date.");
      return;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const checkDate = new Date(parsedDate);
    checkDate.setHours(0, 0, 0, 0);

    if (checkDate < today) {
      setError("Due date cannot be in the past.");
      return;
    }

    const selectedWallet = activeWallets.find((w) => String(w._id) === form.walletId);
    if (!selectedWallet) {
      setError("Selected wallet not found.");
      return;
    }

    const sourceDate = source.nextDueDate ? new Date(source.nextDueDate).getTime() : 0;
    const isUnchanged =
      trimmedName === (source.name || "").trim() &&
      numericAmount === Number(source.amount) &&
      String(form.walletId) === String(source.wallet || source.walletId) &&
      form.frequency === source.frequency &&
      parsedDate.getTime() === sourceDate;

    if (isUnchanged) {
      onClose();
      return;
    }

    try {
      setIsLoading(true);
      const res = await fetch(`/api/subscriptions?id=${source._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          amount: numericAmount,
          walletId: form.walletId,
          frequency: form.frequency,
          nextDueDate: parsedDate.toISOString()
        })
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Failed to edit subscription");
        return;
      }

      updateSubscription(data.subscription);
      await syncAndProcessSubscriptions();

      onClose();
    } catch (err) {
      console.error(err);
      setError(err.message || "Something went wrong saving the bill. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={true} onOpenChange={(open) => { if (!open) onClose(); }}>
      <DataLoader />

      <DialogContent className="w-[calc(100%-2rem)] sm:max-w-md rounded-2xl border-zinc-200 shadow-xl max-h-[90vh] overflow-y-auto">
        <form onSubmit={handleEdit}>
          <DialogHeader>
            <DialogTitle className="text-base sm:text-lg md:text-xl font-bold flex items-center gap-2">
              <CalendarClock className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 shrink-0" />
              <span>Edit Subscription / Bill</span>
            </DialogTitle>
          </DialogHeader>

          <Feedback feedback={error} />

          <div className="grid gap-3 sm:gap-5 py-2 sm:py-4">
            <div className="grid gap-1.5 sm:gap-2">
              <Label className="text-xs sm:text-sm text-zinc-700 font-medium">Bill Name</Label>
              <Input
                placeholder="e.g., Spotify, Electricity"
                className="py-4 sm:py-5 border-zinc-200 rounded-xl focus-visible:ring-emerald-500 focus-visible:ring-2 text-xs sm:text-sm"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="grid gap-1.5 sm:gap-2">
                <Label className="text-xs sm:text-sm text-zinc-700 font-medium">Amount</Label>
                <div className="relative">
                  <span className="absolute left-3.5 sm:left-4 top-1/2 -translate-y-1/2 text-zinc-500 font-medium text-xs sm:text-sm">
                    {symbol}
                  </span>
                  <Input
                    type="number"
                    placeholder="0.00"
                    className="pl-7 sm:pl-8 py-4 sm:py-5 border-zinc-200 rounded-xl focus-visible:ring-emerald-500 focus-visible:ring-2 text-xs sm:text-sm lg:text-[15px] [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none font-semibold"
                    value={form.amount}
                    onChange={(e) => setForm({ ...form, amount: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid gap-1.5 sm:gap-2">
                <Label className="text-xs sm:text-sm text-zinc-700 font-medium">Next Due Date</Label>
                <Popover>
                  <PopoverTrigger
                    className={cn(
                      "flex items-center w-full h-10 sm:h-11 px-3 sm:px-4 justify-start text-left font-normal rounded-xl border border-zinc-200 bg-white hover:bg-zinc-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 text-xs sm:text-sm",
                      !form.nextDueDate && "text-zinc-500"
                    )}
                  >
                    <CalendarIcon className="mr-1.5 sm:mr-2 h-3.5 w-3.5 sm:h-4 sm:w-4 text-zinc-500 shrink-0" />
                    <span className="truncate">
                      {form.nextDueDate ? format(form.nextDueDate, "PPP") : "Pick due date"}
                    </span>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 rounded-xl border-zinc-200 shadow-lg" align="start">
                    <Calendar
                      mode="single"
                      selected={form.nextDueDate}
                      onSelect={(date) => setForm((prev) => ({ ...prev, nextDueDate: date }))}
                      disabled={(date) => {
                        const today = new Date();
                        today.setHours(0, 0, 0, 0);
                        const maxDate = addYears(today, 2);
                        return date < today || date > maxDate;
                      }}
                      initialFocus
                      className="rounded-xl"
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="grid gap-1.5 sm:gap-2">
                <Label className="text-xs sm:text-sm text-zinc-700 font-medium">Repeats</Label>
                <Select value={form.frequency} onValueChange={(val) => setForm({ ...form, frequency: val })}>
                  <SelectTrigger className="w-full py-4 sm:py-5 rounded-xl border-zinc-200 focus:ring-emerald-500 text-xs sm:text-sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent position="popper" sideOffset={4} className="rounded-xl shadow-md">
                    <SelectItem value="weekly" className="text-xs sm:text-sm">Weekly</SelectItem>
                    <SelectItem value="monthly" className="text-xs sm:text-sm">Monthly</SelectItem>
                    <SelectItem value="yearly" className="text-xs sm:text-sm">Yearly</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-1.5 sm:gap-2">
                <Label className="text-xs sm:text-sm text-zinc-700 font-medium">Paid From</Label>
                <Select value={form.walletId} onValueChange={(val) => setForm({ ...form, walletId: val })}>
                  <SelectTrigger className="w-full py-4 sm:py-5 rounded-xl border-zinc-200 focus:ring-emerald-500 text-xs sm:text-sm">
                    <SelectValue placeholder="Select a wallet">
                      {form.walletId
                        ? activeWallets.find((w) => String(w._id) === form.walletId)?.cardName
                        : "Select Wallet"}
                    </SelectValue>
                  </SelectTrigger>

                  <SelectContent position="popper" sideOffset={4} className="rounded-xl border-zinc-200 shadow-md">
                    {activeWallets.map((wallet) => (
                      <SelectItem key={wallet._id} value={String(wallet._id)} className="text-xs sm:text-sm">
                        {wallet.cardName} ({formatSmartCurrency(wallet.balance || 0, symbol)})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <DialogFooter className="mt-3 sm:mt-4">
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl py-4 sm:py-6 text-xs sm:text-sm md:text-base font-medium transition-all shadow-emerald-100"
            >
              {isLoading ? "Saving..." : "Save Bill"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
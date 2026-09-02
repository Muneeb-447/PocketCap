"use client"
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
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Plus, CalendarClock, Loader2 } from "lucide-react";
import useFinanceStore from "@/store/useFinanceStore";
import DataLoader from "../DataLoader";
import { Feedback } from "../comp/Feedback";
import { format, addYears } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import { syncAndProcessSubscriptions } from "../DataLoader";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar as CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatSmartCurrency } from "@/hooks/formatSmartCurrency";
import { CURRENCY_SYMBOLS } from "../setting/options";
import { useFilteredFinance } from "@/hooks/useFilteredFinance";
export default function AddSubscription({ trigger }) {
    const {   activeWallets } = useFilteredFinance();

    // 1. Setup the state
    const [isOpen, setIsOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const addSubscription = useFinanceStore(state => state.addSubscription);
    const [form, setForm] = useState({
        name: "",
        amount: "",
        walletId: "",
        frequency: "monthly",
        nextDueDate: null
    });

    const user = useFinanceStore((state) => state.user);
    const symbol = CURRENCY_SYMBOLS[user?.currency] || "$";

    // 2. The Submit Handler
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

       const trimmedName = form.name.trim();
        const numericAmount = Number(form.amount);

        // 1. Required fields check
        if (!trimmedName || !form.amount || !form.walletId || !form.nextDueDate || !form.frequency) {
            setError("Please fill in all the fields.");
            return;
        }

        // 2. Valid amount check
        if (isNaN(numericAmount) || numericAmount <= 0) {
            setError("Amount must be a valid number greater than zero.");
            return;
        }

        // 3. Valid date check
        if (!(form.nextDueDate instanceof Date) || isNaN(form.nextDueDate.getTime())) {
            setError("Please select a valid due date.");
            return;
        }

        // 4. Wallet existence check
        const selectedWallet = activeWallets.find((w) => String(w._id) === form.walletId);
        if (!selectedWallet) {
            setError("Selected wallet not found or is archived.");
            return;
        }

        
        try {
            setIsLoading(true);
            const res = await fetch("/api/subscriptions", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
          name: trimmedName,
          amount: numericAmount,
          walletId: form.walletId,
          frequency: form.frequency,
          nextDueDate: form.nextDueDate.toISOString(),
        }),
            });

            const data = await res.json();

            if (!res.ok) {
      setError(data.message || "Failed to save subscription");
      return; // Return early instead of throwing
    }

            // Success cleanup
            setForm({ name: "", amount: "", walletId: "", frequency: "monthly", nextDueDate: null });
            setError("");

            addSubscription(data.subscription);
            await syncAndProcessSubscriptions();
            setIsOpen(false);

        } catch (err) {
            console.error(err);
            setError(err.message || "Something went wrong saving the bill. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={(open) => {
            setIsOpen(open);
            if (!open) {
                setError("");
            }
        }}>
            <DataLoader />
            {trigger ? trigger : (
                <DialogTrigger
                    className="inline-flex items-center justify-center gap-1 h-8 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 cursor-pointer"
                >
                    <Plus className="w-4 h-4" />
                    <span>New</span>
                </DialogTrigger>
            )}

            <DialogContent className="sm:max-w-md rounded-2xl border-zinc-200 shadow-xl">
                <DialogHeader>
                    <DialogTitle className="text-xl font-bold flex items-center gap-2">
                        <CalendarClock className="w-5 h-5 text-emerald-600" />
                        Add Subscription / Bill
                    </DialogTitle>
                </DialogHeader>

                <Feedback feedback={error} />

                <form onSubmit={handleSubmit}>
                    <div className="grid gap-5 py-4">
                        <div className="grid gap-2">
                            <Label className="text-zinc-700 font-medium">Bill Name</Label>
                            <Input
                                placeholder="e.g., Spotify, Electricity"
                                className="py-5 border-zinc-200 rounded-xl focus-visible:ring-emerald-500 focus-visible:ring-2"
                                value={form.name}
                                onChange={(e) => setForm({ ...form, name: e.target.value })}
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label className="text-zinc-700 font-medium">Amount</Label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 font-medium">{symbol}</span>
                                    <Input
                                        type="number"
                                        placeholder="0.00"
                                        className="pl-8 py-5 border-zinc-200 rounded-xl focus-visible:ring-emerald-500 focus-visible:ring-2"
                                        value={form.amount}
                                        onChange={(e) => setForm({ ...form, amount: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="grid gap-2">
                                <Label className="text-zinc-700 font-medium">Next Due Date</Label>
                                <Popover>
                                    <PopoverTrigger
                                        className={cn(
                                            "flex items-center w-full h-11 px-4 justify-start text-left font-normal rounded-xl border border-zinc-200 bg-white hover:bg-zinc-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500",
                                            !form.nextDueDate && "text-zinc-500"
                                        )}
                                    >
                                        <CalendarIcon className="mr-2 h-4 w-4 text-zinc-500 shrink-0" />
                                        {form.nextDueDate ? (
                                            format(form.nextDueDate, "PPP")
                                        ) : (
                                            <span>Pick a due date</span>
                                        )}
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

                        <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label className="text-zinc-700 font-medium">Repeats</Label>
                                <Select value={form.frequency} onValueChange={(val) => setForm({ ...form, frequency: val })}>
                                    <SelectTrigger className="w-full py-5 rounded-xl border-zinc-200 focus:ring-emerald-500">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent className="rounded-xl shadow-md">
                                        <SelectItem value="weekly">Weekly</SelectItem>
                                        <SelectItem value="monthly">Monthly</SelectItem>
                                        <SelectItem value="yearly">Yearly</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="grid gap-2">
                                <Label className="text-zinc-700 font-medium">Paid From</Label>
                                <Select value={form.walletId} onValueChange={(val) => setForm({ ...form, walletId: val })}>
                                    <SelectTrigger className="w-full py-5 rounded-xl border-zinc-200 focus:ring-emerald-500">
                                        <SelectValue placeholder="Select a wallet">
                                            {form.walletId
                                                ? activeWallets.find(w => String(w._id) === form.walletId)?.cardName
                                                : "Select Wallet"
                                            }
                                        </SelectValue>
                                    </SelectTrigger>

                                    <SelectContent className="rounded-xl border-zinc-200 shadow-md">
                                        {activeWallets.map((wallet) => (
                                            <SelectItem key={wallet._id} value={String(wallet._id)}>
                                                {wallet.cardName} ({formatSmartCurrency(wallet.balance || 0, symbol)})
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </div>

                    <DialogFooter>
                        <Button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl py-6 text-base font-medium transition-all"
                        >
                            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Save Bill"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
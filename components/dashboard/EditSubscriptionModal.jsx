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
import { FormError } from "../comp/ErrorMessage";
import { formatSmartCurrency } from "@/hooks/formatSmartCurrency";
import { currencyOptions } from "../setting/options";
import { CURRENCY_SYMBOLS } from "../setting/options";

export default function EditSubscriptionModal( {source , onClose}) {
    const wallets = useFinanceStore(state => state.wallets);
    
    const user = useFinanceStore((state) => state.user);
  const symbol = CURRENCY_SYMBOLS[user?.currency] || "$";
  
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('')
    const subscriptions = useFinanceStore(state => state.subscriptions);
    const updateSubscription =useFinanceStore(state => state.updateSubscription)
    console.log(source)
    const [form, setForm] = useState({ 
        name: source.name || "", 
        amount: source.amount || "", 
        walletId: source.walletId || "", 
        frequency: source.frequency || "monthly", 
        nextDueDate: source.nextDueDate ? new Date(source.nextDueDate).toISOString().split('T')[0] : "" 
    });

    // 2. The Submit Handler
   const handleEdit = async (e) => {
    e.preventDefault()
   
    setError("");

    // 2. Validation
    if (!form.name || !form.amount || !form.walletId || !form.nextDueDate || !form.frequency) {
        setError("Please fill in all the fields.");
        return;
    }
    setIsLoading(true);


    try {
        const res = await fetch(`/api/subscriptions?id=${source._id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form)
        });

        if (!res.ok) throw new Error("Failed to save subscription");

        const data = await res.json();

        // 3. Success! Clean up everything.
        setForm({ name: "", amount: "", walletId: "", frequency: "monthly", nextDueDate: "" });
        setError(""); 
        
       
        updateSubscription(data.subscription);
        console.log(subscriptions)
        onClose();

    } catch (error) {
        console.error(error);
        // 5. Catch block now uses your UI state instead of a browser alert!
        setError("Something went wrong saving the bill. Please try again.");
    } finally {
        setIsLoading(false);
    }
};

    return (
        <Dialog open={true} onOpenChange={(open) => { if (!open) onClose(); }}>
            <DataLoader  />
            {/*  */}

            <DialogContent className="sm:max-w-md rounded-2xl border-zinc-200 shadow-xl">
                <form onSubmit={handleEdit}>

                <DialogHeader>
                    <DialogTitle className="text-xl font-bold flex items-center gap-2">
                        {/* Changed icon color to emerald */}
                        <CalendarClock className="w-5 h-5 text-emerald-600" />
                        Edit Subscription / Bill
                    </DialogTitle>
                </DialogHeader>
<FormError message={error} />

                <div className="grid gap-5 py-4">
                    <div className="grid gap-2">
                        <Label className="text-zinc-700 font-medium">Bill Name</Label>
                        <Input 
                            placeholder="e.g., Spotify, Electricity" 
                            className="py-5 border-zinc-200 rounded-xl focus-visible:ring-emerald-500"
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
                                    className="pl-8 py-5 border-zinc-200 rounded-xl focus-visible:ring-emerald-500" 
                                    value={form.amount}
                                    onChange={(e) => setForm({ ...form, amount: e.target.value })}
                                    />
                            </div>
                        </div>

                        <div className="grid gap-2">
                            <Label className="text-zinc-700 font-medium">Next Due Date</Label>
                            <Input 
                                type="date" 
                                className="py-5 border-zinc-200 rounded-xl text-zinc-600 block w-full focus-visible:ring-emerald-500" 
                                value={form.nextDueDate}
                                onChange={(e) => setForm({ ...form, nextDueDate: e.target.value })}
                                />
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
                                            ? wallets.find(w => String(w._id) === form.walletId)?.cardName
                                            : "Select Wallet"
                                        }
                                    </SelectValue>
                                </SelectTrigger>

                                <SelectContent className="rounded-xl border-zinc-200 shadow-md">
                                    {wallets.filter(w => !w.isArchive).map((wallet) => (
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
                    {/* Changed button to emerald theme */}
                    <Button 
                        type="Submit"
                        disabled={isLoading}
                        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl py-6 text-base font-medium transition-all shadow-lg shadow-emerald-100"
                        >
                        {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Save Bill"}
                    </Button>
                </DialogFooter>
                        </form>
            </DialogContent>
        </Dialog>
    )
}
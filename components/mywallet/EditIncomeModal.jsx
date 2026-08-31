"use client"
import { WalletCards } from "lucide-react";
import { useState , useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"; 
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import useFinanceStore from "@/store/useFinanceStore";
import { Feedback } from "../comp/Feedback";
import { CURRENCY_SYMBOLS } from "../setting/options";

// Accept 'onClose'
export default function EditIncomeModal({ source, onClose }) {
  const [form, setForm] = useState({ name: source.name, amount: source.amount });
  const updateIncomeSource = useFinanceStore((state) => state.updateIncomeSource);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
    const user = useFinanceStore((state) => state.user);
  const symbol = CURRENCY_SYMBOLS[user?.currency] || "$";

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  useEffect(() => {
    if (!source) return;
    setForm({
      name: source.name || "",
      amount: source.amount ?? "",
    });
  }, [source]);

  const handleEdit = async (e) => {
    e.preventDefault();
    setError("");
    
    if (!source?._id) {
      setError("Income source not found.");
      return;
    }

    const trimmedName = (form.name || "").trim();
    const numericAmount = Number(form.amount);

    // 1. Required fields check
    if (!trimmedName || form.amount === "") {
      setError("Please fill in both fields.");
      return;
    }
   
   // 3. Amount validity check
    if (isNaN(numericAmount) || numericAmount <= 0) {
      setError("Please enter a valid amount greater than zero.");
      return;
    }

    // 4. Duplicate check (Excludes the item currently being edited)
    const existingSources = useFinanceStore.getState().incomeSources || [];
    const isDuplicate = existingSources.some(
      (item) =>
        String(item._id) !== String(source._id) &&
        (item.name || "").trim().toLowerCase() === trimmedName.toLowerCase()
    );

    if (isDuplicate) {
      setError("An income source with this name already exists.");
      return;
    }

    // 5. No changes detected -> just close
    if (
      trimmedName === (source.name || "").trim() &&
      numericAmount === Number(source.amount)
    ) {
      onClose();
      return;
    }
    
    try {
      setIsSubmitting(true);
      const res = await fetch(`/api/income/${source._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          amount: numericAmount,
        }),
      });
      const data = await res.json();
      
      if (!res.ok) throw new Error(data.message || "Failed to update category");
      
      updateIncomeSource(data.income);
      onClose(); // Close on success
    } catch (err) {
      setError(err.message || "An error occurred");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Dialog open={true} onOpenChange={(isOpen) => { if (!isOpen) onClose() }}>
      <DialogContent className="sm:max-w-106.25 rounded-2xl border-zinc-200 shadow-xl">
        <form onSubmit={handleEdit}>
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <WalletCards className="w-5 h-5 text-emerald-500" />
              Edit Income Source
            </DialogTitle>
          </DialogHeader>

          <Feedback feedback={error} />

          <div className="grid gap-5 py-4">
            <div className="grid gap-2">
              <Label htmlFor="edit-amount" className="text-zinc-700 font-medium">Amount</Label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 font-medium">{symbol}</span>
                <Input
                  id="edit-amount" type="number" name="amount" value={form.amount} onChange={handleChange}
                  className="pl-8 py-5 border-zinc-200 focus-visible:ring-emerald-500 focus-visible:ring-2 rounded-xl text-lg font-semibold"
                />
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="edit-source" className="text-zinc-700 font-medium">Source</Label>
              <Input
                id="edit-source" type="text" name="name" value={form.name} onChange={handleChange}
                className="py-5 border-zinc-200 focus-visible:ring-emerald-500 focus-visible:ring-2 rounded-xl"
              />
            </div>
          </div>

          <DialogFooter>
            <Button type='submit' disabled={isSubmitting} className="w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl py-6 text-base font-medium transition-all">
              {isSubmitting ? "Saving..." : "Save Changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
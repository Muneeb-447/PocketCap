"use client";
import React, { useState, useEffect } from "react";
import { format } from "date-fns";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
    SelectGroup,
    SelectLabel,
    SelectSeparator
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import {
    Popover,
    PopoverContent,
    PopoverTrigger
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { Target, Calendar as CalendarIcon } from "lucide-react";
import useFinanceStore from "@/store/useFinanceStore";
import { Feedback } from "../comp/Feedback";
import { CURRENCY_SYMBOLS } from "../setting/options";

export default function EditGoalModal({ source, onClose }) {
    // 2. Pull the update function from Zustand instead of add
    const updateSavingsCard = useFinanceStore((state) => state.updateSavingsCard);
    const [isCalendarOpen, setIsCalendarOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState("");
    const user = useFinanceStore((state) => state.user);
    const symbol = CURRENCY_SYMBOLS[user?.currency] || "$";

    const [form, setForm] = useState({
        name: "",
        targetAmount: "",
        categoryIcon: "piggybank",
        targetDate: null
    });

    useEffect(() => {
  if (source) {
    setForm({
      name: source.name || "",
      targetAmount: source.targetAmount !== undefined ? String(source.targetAmount) : "",
      categoryIcon: source.categoryIcon?.toLowerCase() || "piggybank",
      targetDate: source.targetDate ? new Date(source.targetDate) : null,
    });
    // Clear any previous submission errors
    setError("");
  }
}, [source]);

    const handleEdit = async (e) => {
        e.preventDefault();
        setError("");

       // 1. Sanitize values
  const trimmedName = form.name.trim();
  const numericTargetAmount = parseFloat(form.targetAmount);

  // 2. Validate required fields with trimmed name
  if (!trimmedName || !form.targetAmount || !form.targetDate) {
    setError("Please fill in all required fields.");
    return;
  }

  // 3. Numeric validation
  if (isNaN(numericTargetAmount) || numericTargetAmount <= 0) {
    setError("Target amount must be greater than zero.");
    return;
  }

  // 4. No-Op Check: Prevent unnecessary API requests if nothing was changed
  const originalDate = source?.targetDate ? new Date(source.targetDate).toISOString() : null;
  const newDate = form.targetDate ? form.targetDate.toISOString() : null;
  if (
    source &&
    trimmedName === source.name &&
    numericTargetAmount === Number(source.targetAmount) &&
    form.categoryIcon === (source.categoryIcon?.toLowerCase() || "piggybank") &&
    originalDate === newDate
  ) {
    onClose();
    return;
  }

        try {
            setIsSubmitting(true);

            const res = await fetch(`/api/savings?id=${source._id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
               body: JSON.stringify({
        name: trimmedName,
        targetAmount: numericTargetAmount,
        categoryIcon: form.categoryIcon,
        targetDate: newDate,
      }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || "Failed to update savings goal");
            }

            updateSavingsCard(data.savingsCard); // Update the card in Zustand store

            onClose(); // Close on success

        } catch (err) {
            setError(err.message || "An unexpected error occurred");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        // 6. The trigger is gone! The Dialog relies entirely on the 'isOpen' prop now.
        <Dialog open={true} onOpenChange={(isOpen) => { if (!isOpen) onClose() }}>
            <DialogContent className="sm:max-w-106.25 rounded-2xl border-zinc-200 shadow-xl">
                <DialogHeader>
                    <DialogTitle className="text-xl font-bold flex items-center gap-2">
                        <Target className="w-5 h-5 text-emerald-500" />
                        Edit Savings Goal
                    </DialogTitle>
                </DialogHeader>

                <Feedback feedback={error} />

                <form onSubmit={handleEdit}>
                    <div className="grid gap-5 py-4">

                        <div className="grid gap-2">
                            <Label htmlFor="goal-name" className="text-zinc-700 font-medium">
                                What are you saving for?
                            </Label>
                            <Input
                                id="goal-name"
                                placeholder="e.g., MacBook Pro, Bali Vacation"
                                value={form.name}
                                onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                                className="py-5 border-zinc-200 focus-visible:ring-emerald-500 focus-visible:ring-2 rounded-xl"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label className="text-zinc-700 font-medium">Target Amount</Label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 font-medium">{symbol}</span>
                                    <Input
                                        type="number"
                                        placeholder="0.00"
                                        value={form.targetAmount}
                                        onChange={(e) => setForm((prev) => ({ ...prev, targetAmount: e.target.value }))}
                                        className="pl-8 py-5 border-zinc-200 focus-visible:ring-emerald-500 focus-visible:ring-2 rounded-xl [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none font-semibold"
                                    />
                                </div>
                            </div>

                            <div className="grid gap-2">
                                <Label className="text-zinc-700 font-medium">Category Icon</Label>
                                <Select value={form.categoryIcon} onValueChange={(val) => setForm(prev => ({ ...prev, categoryIcon: val }))}>
                                    <SelectTrigger className="w-full py-5 rounded-xl border-zinc-200 focus:ring-emerald-600">
                                        <SelectValue placeholder="Select icon" />
                                    </SelectTrigger>
                                    <SelectContent position="popper" sideOffset={4} className="rounded-xl border-zinc-200 shadow-md max-h-60">
                                        <SelectGroup>
                                            <SelectLabel className="text-zinc-500 font-bold text-xs uppercase tracking-wider">Major Goals</SelectLabel>
                                            <SelectItem value="home">🏠 Real Estate</SelectItem>
                                            <SelectItem value="car">🚗 Vehicle</SelectItem>
                                            <SelectItem value="education">🎓 Education</SelectItem>
                                            <SelectItem value="wedding">💍 Wedding / Events</SelectItem>
                                            <SelectItem value="baby">🍼 Baby / Kids</SelectItem>
                                        </SelectGroup>
                                        <SelectSeparator className="bg-zinc-100" />
                                        <SelectGroup>
                                            <SelectLabel className="text-zinc-500 font-bold text-xs uppercase tracking-wider">Tech & Hobbies</SelectLabel>
                                            <SelectItem value="laptop">💻 Tech / Gadgets</SelectItem>
                                            <SelectItem value="camera">📷 Photography</SelectItem>
                                            <SelectItem value="gamepad">🎮 Gaming</SelectItem>
                                        </SelectGroup>
                                        <SelectSeparator className="bg-zinc-100" />
                                        <SelectGroup>
                                            <SelectLabel className="text-zinc-500 font-bold text-xs uppercase tracking-wider">Essentials & Funds</SelectLabel>
                                            <SelectItem value="emergency">🚨 Emergency Fund</SelectItem>
                                            <SelectItem value="health">🏥 Medical / Health</SelectItem>
                                            <SelectItem value="piggybank">🐖 General Savings</SelectItem>
                                        </SelectGroup>
                                        <SelectSeparator className="bg-zinc-100" />
                                        <SelectGroup>
                                            <SelectLabel className="text-zinc-500 font-bold text-xs uppercase tracking-wider">Lifestyle</SelectLabel>
                                            <SelectItem value="plane">✈️ Travel</SelectItem>
                                            <SelectItem value="gift">🎁 Gifts</SelectItem>
                                        </SelectGroup>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <div className="grid gap-2 ">
                            <Label className="text-zinc-700 font-medium">Target Date</Label>
                            <Popover open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
                                <PopoverTrigger
                                    className={cn(
                                        "flex items-center w-full px-4 py-5 rounded-xl border border-zinc-200 bg-white hover:bg-zinc-50 transition-colors justify-start text-left font-normal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600",
                                        !form.targetDate ? "text-zinc-500" : "text-zinc-900"
                                    )}
                                >
                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                    {form.targetDate ? format(form.targetDate, "PPP") : <span>Pick a deadline</span>}
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0 rounded-xl border-zinc-100 shadow-lg" align="start">
                                    <Calendar
                                        mode="single"
                                        selected={form.targetDate}
                                        onSelect={(newDate) => {
                                            setForm((prev) => ({ ...prev, targetDate: newDate || null }));
                                            setIsCalendarOpen(false);
                                            if (error) setError("");
                                        }}
                                        disabled={(date) => {
                                            const yesterday = new Date();
                                            yesterday.setHours(0, 0, 0, 0);
                                            return date < yesterday;
                                        }}
                                        initialFocus
                                        className="rounded-xl"
                                    />
                                </PopoverContent>
                            </Popover>
                        </div>
                    </div>

                    <DialogFooter>
                        <Button type="submit" disabled={isSubmitting} className="w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl py-6 text-base font-medium" >
                            {isSubmitting ? "Saving Changes..." : "Save Changes"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
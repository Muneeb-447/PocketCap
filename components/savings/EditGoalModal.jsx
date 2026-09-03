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
      setError("");
    }
  }, [source]);

  const handleEdit = async (e) => {
    e.preventDefault();
    setError("");

    const trimmedName = form.name.trim();
    const numericTargetAmount = parseFloat(form.targetAmount);

    if (!trimmedName || !form.targetAmount || !form.targetDate) {
      setError("Please fill in all required fields.");
      return;
    }

    if (isNaN(numericTargetAmount) || numericTargetAmount <= 0) {
      setError("Target amount must be greater than zero.");
      return;
    }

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

      updateSavingsCard(data.savingsCard);
      onClose();

    } catch (err) {
      setError(err.message || "An unexpected error occurred");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={true} onOpenChange={(isOpen) => { if (!isOpen) onClose(); }}>
      <DialogContent className="w-[calc(100%-2rem)] sm:max-w-106.25 p-4 sm:p-6 rounded-2xl border-zinc-200 shadow-xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="text-left">
          <DialogTitle className="text-sm sm:text-base md:text-xl font-bold flex items-center gap-2">
            <Target className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-500 shrink-0" />
            <span>Edit Savings Goal</span>
          </DialogTitle>
        </DialogHeader>

        <Feedback feedback={error} />

        <form onSubmit={handleEdit}>
          <div className="grid gap-2.5 sm:gap-4 py-2 sm:py-3">
            <div className="grid gap-1 sm:gap-1.5">
              <Label htmlFor="goal-name" className="text-[11px] sm:text-xs text-zinc-700 font-medium">
                What are you saving for?
              </Label>
              <Input
                id="goal-name"
                placeholder="e.g., MacBook Pro, Bali Vacation"
                value={form.name}
                onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                className="h-9 sm:h-11 px-3 border-zinc-200 focus-visible:ring-emerald-500 focus-visible:ring-2 rounded-xl text-[11px] sm:text-xs md:text-sm placeholder:text-[11px] placeholder:sm:text-xs"
              />
            </div>

            <div className="grid grid-cols-2 gap-2 sm:gap-3">
              <div className="grid gap-1 sm:gap-1.5">
                <Label className="text-[11px] sm:text-xs text-zinc-700 font-medium">Target Amount</Label>
                <div className="relative">
                  <span className="absolute left-2.5 sm:left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 font-medium text-[11px] sm:text-xs">
                    {symbol}
                  </span>
                  <Input
                    type="number"
                    placeholder="0.00"
                    value={form.targetAmount}
                    onChange={(e) => setForm((prev) => ({ ...prev, targetAmount: e.target.value }))}
                    className="pl-6 sm:pl-8 h-9 sm:h-11 border-zinc-200 focus-visible:ring-emerald-500 focus-visible:ring-2 rounded-xl [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none font-semibold text-[11px] sm:text-xs md:text-sm placeholder:text-[11px] placeholder:sm:text-xs"
                  />
                </div>
              </div>

              <div className="grid gap-1 sm:gap-1.5">
                <Label className="text-[11px] sm:text-xs text-zinc-700 font-medium">Category Icon</Label>
                <Select
                  value={form.categoryIcon}
                  onValueChange={(val) => setForm((prev) => ({ ...prev, categoryIcon: val }))}
                >
                  <SelectTrigger className="w-full h-9 sm:h-11 px-2.5 sm:px-3 rounded-xl border-zinc-200 focus:ring-emerald-600 text-[11px] sm:text-xs md:text-sm">
                    <SelectValue placeholder="Select icon" />
                  </SelectTrigger>

                  <SelectContent position="popper" sideOffset={4} className="rounded-xl border-zinc-200 shadow-md max-h-60 z-50">
                    <SelectGroup>
                      <SelectLabel className="text-zinc-500 font-bold text-[10px] sm:text-xs uppercase tracking-wider">
                        Major Goals
                      </SelectLabel>
                      <SelectItem value="home" className="text-[11px] sm:text-xs">🏠 Real Estate</SelectItem>
                      <SelectItem value="car" className="text-[11px] sm:text-xs">🚗 Vehicle</SelectItem>
                      <SelectItem value="education" className="text-[11px] sm:text-xs">🎓 Education</SelectItem>
                      <SelectItem value="wedding" className="text-[11px] sm:text-xs">💍 Wedding / Events</SelectItem>
                      <SelectItem value="baby" className="text-[11px] sm:text-xs">🍼 Baby / Kids</SelectItem>
                    </SelectGroup>

                    <SelectSeparator className="bg-zinc-100" />

                    <SelectGroup>
                      <SelectLabel className="text-zinc-500 font-bold text-[10px] sm:text-xs uppercase tracking-wider">
                        Tech & Hobbies
                      </SelectLabel>
                      <SelectItem value="laptop" className="text-[11px] sm:text-xs">💻 Tech / Gadgets</SelectItem>
                      <SelectItem value="camera" className="text-[11px] sm:text-xs">📷 Photography</SelectItem>
                      <SelectItem value="gamepad" className="text-[11px] sm:text-xs">🎮 Gaming</SelectItem>
                    </SelectGroup>

                    <SelectSeparator className="bg-zinc-100" />

                    <SelectGroup>
                      <SelectLabel className="text-zinc-500 font-bold text-[10px] sm:text-xs uppercase tracking-wider">
                        Essentials & Funds
                      </SelectLabel>
                      <SelectItem value="emergency" className="text-[11px] sm:text-xs">🚨 Emergency Fund</SelectItem>
                      <SelectItem value="health" className="text-[11px] sm:text-xs">🏥 Medical / Health</SelectItem>
                      <SelectItem value="piggybank" className="text-[11px] sm:text-xs">🐖 General Savings</SelectItem>
                    </SelectGroup>

                    <SelectSeparator className="bg-zinc-100" />

                    <SelectGroup>
                      <SelectLabel className="text-zinc-500 font-bold text-[10px] sm:text-xs uppercase tracking-wider">
                        Lifestyle
                      </SelectLabel>
                      <SelectItem value="plane" className="text-[11px] sm:text-xs">✈️ Travel</SelectItem>
                      <SelectItem value="gift" className="text-[11px] sm:text-xs">🎁 Gifts</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid gap-1 sm:gap-1.5">
              <Label className="text-[11px] sm:text-xs text-zinc-700 font-medium">Target Date</Label>
              <Popover open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
                <PopoverTrigger
                  className={cn(
                    "flex items-center w-full h-9 sm:h-11 px-2.5 sm:px-3 rounded-xl border border-zinc-200 bg-white hover:bg-zinc-50 transition-colors justify-start text-left font-normal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 text-[11px] sm:text-xs md:text-sm",
                    !form.targetDate ? "text-zinc-500" : "text-zinc-900"
                  )}
                >
                  <CalendarIcon className="mr-1.5 h-3.5 w-3.5 text-zinc-500 shrink-0" />
                  <span className="truncate">
                    {form.targetDate ? format(form.targetDate, "MMM d, yyyy") : <span>Pick a deadline</span>}
                  </span>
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
                    className="rounded-xl text-xs"
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          <DialogFooter className="mt-3">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl h-10 sm:h-12 text-xs sm:text-sm font-medium transition-all"
            >
              {isSubmitting ? "Saving Changes..." : "Save Changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
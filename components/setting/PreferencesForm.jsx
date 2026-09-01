"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { currencyOptions, timezoneOptions } from "./options";
import {
  Pencil,
  Sun,
  Moon,
  Monitor,
  Loader2,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Feedback } from "../comp/Feedback";
import useFinanceStore from "@/store/useFinanceStore";
import { cn } from "@/lib/utils";

export default function PreferencesForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", message: "" });
  const [isEditing, setIsEditing] = useState(false);
  const user = useFinanceStore((state) => state.user);
  const updateUser = useFinanceStore((state) => state.updateUser);
  const [form, setForm] = useState({ currency: "", timezone: "", theme: "light" });



  const handleSelectChange = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    setFeedback({ type: "", message: "" });
  };

  const themeOptions = [
    { id: "light", label: "Light", icon: Sun },
    { id: "dark", label: "Dark", icon: Moon },
    { id: "system", label: "System", icon: Monitor },
  ];

  useEffect(() => {
    if (user) {
      setForm({
        currency: user.currency || "PKR",
        timezone: user.timezone || "Asia/Karachi",
        theme: user.theme || "system",
      });
    }
  }, [user]);

  const handleCancel = () => {
    if (user) {
      setForm({
        currency: user.currency || "PKR",
        timezone: user.timezone || "Asia/Karachi",
        theme: user.theme || "system",
      });
    }
    setFeedback({ type: "", message: "" });
    setIsEditing(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback({ type: "", message: "" });
    
    if (
      form.currency === (user?.currency || "PKR") &&
      form.timezone === (user?.timezone || "Asia/Karachi") &&
      form.theme === (user?.theme || "system")
    ) {
      setIsEditing(false);
      return;
    }
    
    try {
      setIsLoading(true);
      const res = await fetch("/api/settings/preferences", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to save preferences.");
      }
      // Merge returned preference fields into the existing Zustand user
    updateUser({ ...user, ...data.user})

      setFeedback({
        type: "success",
        message: "Preferences updated successfully!",
      });
      setIsEditing(false);
    } catch (error) {
      setFeedback({
        type: "error",
        message: error.message || "Something went wrong.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 max-w-3xl w-full">
      <div className="border-b border-zinc-100 pb-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base sm:text-lg font-bold text-zinc-900">
            App Preferences
          </h2>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              if (isEditing) {
                handleCancel();
              } else {
                setIsEditing(true);
                setFeedback({ type: "", message: "" });
              }
            }}
            className="w-fit border-none hover:bg-emerald-50 cursor-pointer flex items-center gap-2"
          >
            <Pencil className="h-4 w-4 text-emerald-700" />
            <span className="text-sm font-semibold text-emerald-700">
              {isEditing ? "Cancel" : "Edit"}
            </span>
          </Button>
        </div>

        <p className="text-xs sm:text-sm text-zinc-500 mt-1">
          Customize your currency, timezone, and dashboard appearance.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6 sm:gap-8">
        {/* 1. Currency Dropdown */}
        <div className="grid gap-2 sm:gap-3">
          <Label className="text-zinc-700 font-medium text-sm">
            Primary Currency
          </Label>
          <Select
            value={form.currency}
            disabled={!isEditing}
            onValueChange={(value) => handleSelectChange("currency", value)}
          >
            <SelectTrigger
              disabled={!isEditing}
              className="w-full h-11 sm:h-12 py-4.5 rounded-xl border-zinc-200 focus:ring-emerald-600 disabled:opacity-60 disabled:bg-zinc-50"
            >
              <SelectValue placeholder="Select a currency" />
            </SelectTrigger>
            <SelectContent position="popper" sideOffset={4} className=" rounded-xl border-zinc-200 max-h-60">
              {currencyOptions.map((currency) => (
                <SelectItem
                  key={currency.code}
                  value={currency.code}
                  className="rounded-lg cursor-pointer"
                >
                  {currency.label} ({currency.symbol})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p className="text-xs text-zinc-500">
            This currency will be used across all your dashboard charts and tables.
          </p>
        </div>

        {/* 2. Timezone Dropdown */}
        <div className="grid gap-2 sm:gap-3">
          <Label className="text-zinc-700 font-medium text-sm">Timezone</Label>
          <Select
            value={form.timezone}
            disabled={!isEditing}
            onValueChange={(value) => handleSelectChange("timezone", value)}
          >
            <SelectTrigger
              disabled={!isEditing}
              className="w-full h-11 sm:h-12 py-4.5 rounded-xl border-zinc-200 focus:ring-emerald-600 disabled:opacity-60 disabled:bg-zinc-50"
            >
              <SelectValue placeholder="Select a timezone" />
            </SelectTrigger>
            <SelectContent position="popper" sideOffset={4} className="rounded-xl border-zinc-200 max-h-60">
              {timezoneOptions.map((timezone) => (
                <SelectItem
                  key={timezone.value}
                  value={timezone.value}
                  className="rounded-lg cursor-pointer"
                >
                  {timezone.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* 3. Theme Selector */}
        <div className="grid gap-2 sm:gap-3">
          <Label className="text-zinc-700 font-medium text-sm">Theme</Label>
          <div className="grid grid-cols-1 2xs:grid-cols-3 gap-3 sm:gap-4">
           {themeOptions.map(({ id, label, icon: Icon }) => {
  const isSelected = form.theme === id;

  return (
    <button
      key={id}
      type="button"
      disabled={true}
      className={cn(
        "flex flex-row 2xs:flex-col items-center justify-center gap-2.5 sm:gap-3 p-3.5 sm:p-4 rounded-xl border-2 transition-all cursor-not-allowed select-none",
        isSelected
          ? "border-emerald-600/70 bg-emerald-50/50 text-emerald-700/80 opacity-80"
          : "border-zinc-200/70 bg-zinc-50/60 text-zinc-400 opacity-60"
      )}
    >
      <Icon className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
      <span className="text-xs sm:text-sm font-semibold">{label}</span>
    </button>
  );
})}
          </div>
        </div>

        {/* Feedback Message */}
        {feedback.message && <Feedback feedback={feedback} />}

        {/* Save Actions */}
        <div className="flex flex-col 2xs:flex-row items-stretch 2xs:items-center gap-2 sm:gap-4 mt-2 sm:mt-4 pt-4 border-t border-zinc-100">
          <Button
            type="submit"
            disabled={isLoading || !isEditing}
            size="lg"
            className="bg-emerald-600 h-10 hover:bg-emerald-700 text-white rounded-xl px-6 cursor-pointer"
          >
            {isLoading && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
            Save Preferences
          </Button>
          <Button
            disabled={isLoading || !isEditing}
            type="button"
            variant="outline"
            onClick={handleCancel}
            className="h-10 px-5 rounded-xl border border-zinc-200/80 bg-white hover:bg-zinc-50 text-zinc-700 hover:text-zinc-900 font-medium text-sm transition-all shadow-xs disabled:opacity-50 cursor-pointer"
          >
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}
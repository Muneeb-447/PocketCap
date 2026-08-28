"use client";

import React, { useState } from "react";
import { Filter, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { format, subMonths } from "date-fns";
import useFinanceStore from "@/store/useFinanceStore";

export function DashboardFilterBar({ isSignedIn = true }) {
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // STEP 1: Connect to Zustand State & Setters
  const selectedMonth = useFinanceStore((state) => state.selectedMonth);
  const selectedYear = useFinanceStore((state) => state.selectedYear);
  const selectedCategory = useFinanceStore((state) => state.selectedCategory);

  const setSelectedMonth = useFinanceStore((state) => state.setSelectedMonth);
  const setSelectedYear = useFinanceStore((state) => state.setSelectedYear);
  const setSelectedCategory = useFinanceStore((state) => state.setSelectedCategory);

  // STEP 2: Generate Past 12 Months with 0-Indexed Month Values
  const pastMonths = Array.from({ length: 12 }).map((_, index) => {
    const date = subMonths(new Date(), index);
    return {
      label: format(date, "MMMM yyyy"), // e.g., "August 2026"
      value: `${date.getFullYear()}-${date.getMonth()}`, // e.g., "2026-7"
    };
  });

  // Derive current select value for the time dropdown
  const currentTimeValue =
    selectedMonth === "all"
      ? "all"
      : `${selectedYear}-${selectedMonth}`;

  // STEP 3: Handle Date Selection & Parse to Store
  const handleTimeChange = (val) => {
    if (val === "all") {
      setSelectedMonth("all");
      setSelectedYear("all");
    } else {
      const [year, month] = val.split("-");
      setSelectedYear(Number(year));
      setSelectedMonth(Number(month));
    }
  };

  // STEP 4: Handle Filter Toggle & Reset
  const toggleFilters = () => {
    if (isFilterOpen) {
      // Clear filters back to current month and all categories
      setSelectedMonth(new Date().getMonth());
      setSelectedYear(new Date().getFullYear());
      setSelectedCategory("all");
    }
    setIsFilterOpen(!isFilterOpen);
  };

  return (
    <div className="w-full bg-zinc0100 border-b border-zinc-200 pb-5 transition-all">
      {/* Top Row: Toggle Button & Dropdowns */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <Button
          onClick={toggleFilters}
          variant={isFilterOpen ? "secondary" : "outline"}
          className={`rounded-xl h-9 px-4 flex items-center gap-2 transition-colors cursor-pointer w-fit ${
            isFilterOpen
              ? "bg-red-50 text-red-500 hover:text-red-600 border-red-200 hover:bg-red-100/50"
              : "text-zinc-600 hover:text-emerald-600 hover:bg-emerald-50 hover:border-emerald-200"
          }`}
        >
          {isFilterOpen ? <X className="w-4 h-4" /> : <Filter className="w-4 h-4" />}
          <span className="text-sm font-medium">
            {isFilterOpen ? "Clear Filters" : "Filter"}
          </span>
        </Button>

        {/* Collapsible Filter Dropdowns */}
        {isFilterOpen && (
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto animate-in fade-in slide-in-from-top-2 duration-200">
            {/* Time Range Filter */}
            {isSignedIn && (
              <div className="w-full sm:w-56">
                <Select value={currentTimeValue} onValueChange={handleTimeChange}>
                  <SelectTrigger className="w-full bg-zinc-50 border-zinc-200 focus:ring-emerald-600 rounded-xl">
                    <SelectValue placeholder="Select Time Range" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl border-zinc-200 shadow-md max-h-72">
                    <SelectGroup>
                      <SelectLabel className="text-zinc-500 font-medium text-xs uppercase tracking-wider">
                        Quick Ranges
                      </SelectLabel>
                      <SelectItem value="all">All Time</SelectItem>
                    </SelectGroup>

                    <SelectSeparator className="bg-zinc-100 my-1" />

                    <SelectGroup>
                      <SelectLabel className="text-zinc-500 font-medium text-xs uppercase tracking-wider">
                        Specific Months
                      </SelectLabel>
                      {pastMonths.map((m) => (
                        <SelectItem key={m.value} value={m.value}>
                          {m.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
            )}

            {/* Category Filter */}
            <div className="w-full sm:w-60">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-full bg-zinc-50 border-zinc-200 focus:ring-emerald-600 rounded-xl">
                  <SelectValue placeholder="Select Category" />
                </SelectTrigger>
                <SelectContent className="rounded-xl border-zinc-200 shadow-md max-h-80">
                  <SelectItem value="all">All Categories</SelectItem>
                  
                  <SelectSeparator className="bg-zinc-100 my-1" />

                  <SelectGroup>
                    <SelectLabel className="text-zinc-500 font-medium text-xs uppercase tracking-wider">
                      Living & Essentials
                    </SelectLabel>
                    <SelectItem value="housing">🏠 Housing & Rent</SelectItem>
                    <SelectItem value="utilities">⚡ Utilities & Bills</SelectItem>
                    <SelectItem value="groceries">🛒 Groceries</SelectItem>
                  </SelectGroup>

                  <SelectSeparator className="bg-zinc-100 my-1" />

                  <SelectGroup>
                    <SelectLabel className="text-zinc-500 font-medium text-xs uppercase tracking-wider">
                      Lifestyle
                    </SelectLabel>
                    <SelectItem value="dining">🍔 Dining Out</SelectItem>
                    <SelectItem value="transport">🚗 Transportation & Gas</SelectItem>
                    <SelectItem value="shopping">🛍️ Shopping & Clothing</SelectItem>
                    <SelectItem value="personal">✨ Personal Care</SelectItem>
                    <SelectItem value="entertainment">🎬 Entertainment</SelectItem>
                    <SelectItem value="subscriptions">🔁 Subscriptions</SelectItem>
                  </SelectGroup>

                  <SelectSeparator className="bg-zinc-100 my-1" />

                  <SelectGroup>
                    <SelectLabel className="text-zinc-500 font-medium text-xs uppercase tracking-wider">
                      Health & Family
                    </SelectLabel>
                    <SelectItem value="health">💊 Health & Medical</SelectItem>
                    <SelectItem value="insurance">🛡️ Insurance</SelectItem>
                    <SelectItem value="family">👶 Family & Childcare</SelectItem>
                    <SelectItem value="pets">🐾 Pets</SelectItem>
                  </SelectGroup>

                  <SelectSeparator className="bg-zinc-100 my-1" />

                  <SelectGroup>
                    <SelectLabel className="text-zinc-500 font-medium text-xs uppercase tracking-wider">
                      Misc
                    </SelectLabel>
                    <SelectItem value="business">💼 Business & Work</SelectItem>
                    <SelectItem value="gifts">🎁 Gifts & Donations</SelectItem>
                    <SelectItem value="other">📦 Other / Miscellaneous</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
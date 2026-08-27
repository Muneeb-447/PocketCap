"use client"
import React, { useState } from "react";
import { 
  Filter, 
  X, 
  ArrowDownToLine, 
  ArrowUpFromLine, 
  ArrowRightLeft 
} from "lucide-react";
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

export function TransactionFilterBar({ isSignedIn = true }) {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedTimeRange, setSelectedTimeRange] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  // 1. New State for Transaction Type
  const [selectedType, setSelectedType] = useState("all");

  const pastMonths = Array.from({ length: 12 }).map((_, index) => {
    const date = subMonths(new Date(), index);
    return {
      label: format(date, "MMMM yyyy"), 
      value: format(date, "yyyy-MM"),   
    };
  });

  const toggleFilters = () => {
    if (isFilterOpen) {
      // Wipe everything clean when closed
      setSelectedTimeRange("all");
      setSelectedCategory("all");
      setSelectedType("all"); 
    }
    setIsFilterOpen(!isFilterOpen);
  };

  return (
    <div className="w-full bg-white border border-zinc-200 shadow-sm rounded-2xl p-3 sm:p-4 mb-6 sm:mb-8 transition-all">
      
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-xs sm:text-sm font-semibold text-zinc-900 truncate">Transaction History</h3>
        
        <Button
          onClick={toggleFilters}
          variant={isFilterOpen ? "secondary" : "outline"}
          className={`rounded-xl h-8 sm:h-9 px-3 sm:px-4 shrink-0 flex items-center gap-1.5 sm:gap-2 transition-colors ${
            isFilterOpen 
              ? "bg-zinc-100 text-zinc-900" 
              : "text-zinc-600 hover:text-emerald-600 hover:bg-emerald-50 hover:border-emerald-200"
          }`}
        >
          {isFilterOpen ? <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : <Filter className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
          <span className="text-xs sm:text-sm font-medium">
            {isFilterOpen ? "Clear & Close" : "Filter"}
          </span>
        </Button>
      </div>

      {isFilterOpen && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 pt-3 sm:pt-4 mt-3 sm:mt-4 border-t border-zinc-100 animate-in fade-in slide-in-from-top-2 duration-200">
          
          {/* Filter 2: Time Range */}
          {isSignedIn && (
            <div className="w-full min-w-0">
              <Select value={selectedTimeRange} onValueChange={setSelectedTimeRange}>
                <SelectTrigger className="w-full bg-zinc-50 border-zinc-200 focus:ring-emerald-600 rounded-xl text-xs sm:text-sm h-9 sm:h-10">
                  <SelectValue placeholder="Select Time Range" />
                </SelectTrigger>
                <SelectContent className="rounded-xl border-zinc-200 shadow-md max-h-60 sm:max-h-72">
                  <SelectGroup>
                    <SelectLabel className="text-zinc-500 font-medium text-[10px] sm:text-xs uppercase tracking-wider">Quick Ranges</SelectLabel>
                    <SelectItem value="all">All Time</SelectItem>
                    <SelectItem value="last-90-days">Last 90 Days</SelectItem>
                    <SelectItem value="this-year">This Year</SelectItem>
                  </SelectGroup>
                  <SelectSeparator className="bg-zinc-100 my-1" />
                  <SelectGroup>
                    <SelectLabel className="text-zinc-500 font-medium text-[10px] sm:text-xs uppercase tracking-wider">Specific Months</SelectLabel>
                    {pastMonths.map((month) => (
                      <SelectItem key={month.value} value={month.value}>
                        {month.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
          )}

          {/* Filter 3: Category */}
          <div className="w-full min-w-0">
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full bg-zinc-50 border-zinc-200 focus:ring-emerald-600 rounded-xl text-xs sm:text-sm h-9 sm:h-10">
                <SelectValue placeholder="Select Category" />
              </SelectTrigger>
              <SelectContent className="rounded-xl border-zinc-200 shadow-md max-h-60 sm:max-h-72">
                <SelectGroup>
                  <SelectLabel className="text-zinc-500 font-medium text-[10px] sm:text-xs uppercase tracking-wider">Categories</SelectLabel>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="food">🍔 Food & Dining</SelectItem>
                  <SelectItem value="shopping">🛍️ Shopping</SelectItem>
                  <SelectItem value="transport">🚗 Transportation</SelectItem>
                  <SelectItem value="housing">🏠 Housing & Rent</SelectItem>
                  <SelectItem value="health">💊 Health & Wellness</SelectItem>
                  <SelectItem value="education">📚 Education</SelectItem>
                  <SelectItem value="entertainment">🎬 Entertainment</SelectItem>
                  <SelectItem value="bills">⚡ Fixed Bills</SelectItem>
                  <SelectItem value="subscriptions">🔄 Subscriptions</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>

        </div>
      )}
    </div>
  );
}
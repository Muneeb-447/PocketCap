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
    <div className="w-full bg-white border border-zinc-200 shadow-sm rounded-2xl p-4 mb-8 transition-all">
      
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-zinc-900">Transaction History</h3>
        
        <Button
          onClick={toggleFilters}
          variant={isFilterOpen ? "secondary" : "outline"}
          className={`rounded-xl h-9 px-4 flex items-center gap-2 transition-colors ${
            isFilterOpen 
              ? "bg-zinc-100 text-zinc-900" 
              : "text-zinc-600 hover:text-emerald-600 hover:bg-emerald-50 hover:border-emerald-200"
          }`}
        >
          {isFilterOpen ? <X className="w-4 h-4" /> : <Filter className="w-4 h-4" />}
          <span className="text-sm font-medium">
            {isFilterOpen ? "Clear & Close" : "Filter"}
          </span>
        </Button>
      </div>

      {isFilterOpen && (
        // 2. Upgraded to a 3-Column Grid for perfect spacing
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 mt-4 border-t border-zinc-100 animate-in fade-in slide-in-from-top-2 duration-200">
          
          {/* Filter 1: Transaction Type (New!) */}
          <div className="w-full">
            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger className="w-full bg-zinc-50 border-zinc-200 focus:ring-emerald-600 rounded-xl">
                <SelectValue placeholder="Transaction Type" />
              </SelectTrigger>
              <SelectContent className="rounded-xl border-zinc-200 shadow-md">
                <SelectGroup>
                  <SelectLabel className="text-zinc-500 font-medium text-xs uppercase tracking-wider">Type</SelectLabel>
                  <SelectItem value="all">All Transactions</SelectItem>
                  <SelectItem value="added">
                    <span className="flex items-center gap-2"><ArrowDownToLine className="w-4 h-4 text-emerald-500"/> Money Added (Income)</span>
                  </SelectItem>
                  <SelectItem value="deducted">
                    <span className="flex items-center gap-2"><ArrowUpFromLine className="w-4 h-4 text-rose-500"/> Money Deducted (Expense)</span>
                  </SelectItem>
                  <SelectItem value="transfer">
                    <span className="flex items-center gap-2"><ArrowRightLeft className="w-4 h-4 text-blue-500"/> Money Transfer</span>
                  </SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>

          {/* Filter 2: Time Range */}
          {isSignedIn && (
            <div className="w-full">
              <Select value={selectedTimeRange} onValueChange={setSelectedTimeRange}>
                <SelectTrigger className="w-full bg-zinc-50 border-zinc-200 focus:ring-emerald-600 rounded-xl">
                  <SelectValue placeholder="Select Time Range" />
                </SelectTrigger>
                <SelectContent className="rounded-xl border-zinc-200 shadow-md max-h-72">
                  <SelectGroup>
                    <SelectLabel className="text-zinc-500 font-medium text-xs uppercase tracking-wider">Quick Ranges</SelectLabel>
                    <SelectItem value="all">All Time</SelectItem>
                    <SelectItem value="last-90-days">Last 90 Days</SelectItem>
                    <SelectItem value="this-year">This Year</SelectItem>
                  </SelectGroup>
                  <SelectSeparator className="bg-zinc-100 my-1" />
                  <SelectGroup>
                    <SelectLabel className="text-zinc-500 font-medium text-xs uppercase tracking-wider">Specific Months</SelectLabel>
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
          <div className="w-full">
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full bg-zinc-50 border-zinc-200 focus:ring-emerald-600 rounded-xl">
                <SelectValue placeholder="Select Category" />
              </SelectTrigger>
              <SelectContent className="rounded-xl border-zinc-200 shadow-md max-h-72">
                <SelectGroup>
                  <SelectLabel className="text-zinc-500 font-medium text-xs uppercase tracking-wider">Categories</SelectLabel>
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
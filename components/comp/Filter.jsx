"use client"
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

export function DashboardFilterBar({ isSignedIn = true }) {
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [selectedTimeRange, setSelectedTimeRange] = useState("all");
    const [selectedCategory, setSelectedCategory] = useState("all");

    // Dynamic Month Generator Engine
    const pastMonths = Array.from({ length: 12 }).map((_, index) => {
        const date = subMonths(new Date(), index);
        return {
            label: format(date, "MMMM yyyy"), // e.g., "August 2026"
            value: format(date, "yyyy-MM"),   // e.g., "2026-08"
        };
    });

    const toggleFilters = () => {
        if (isFilterOpen) {
            setSelectedTimeRange("all");
            setSelectedCategory("all");
        }
        setIsFilterOpen(!isFilterOpen);
    };

    return (
        <div className="w-full bg-white border-b border-zinc-200 pb-5 transition-all">

            {/* Top Row: Title and Toggle Button */}
            <div className="flex  items-center justify-between">


                <Button
                    onClick={toggleFilters}
                    variant={isFilterOpen ? "secondary" : "outline"}
                    className={`rounded-xl h-9 px-4 flex items-center gap-2 transition-colors cursor-pointer ${isFilterOpen
                            ? "bg-red-50 text-red-400 hover:text-red-500 border-red-300 hover:border-red-400 hover:bg-red-50"
                            : "text-zinc-600 hover:text-emerald-600 hover:bg-emerald-50 hover:border-emerald-200"
                        }`}
                >
                    {isFilterOpen ? <X className="w-4 h-4 " /> : <Filter className="w-4 h-4" />}
                    <span className="text-sm font-medium ">
                        {isFilterOpen ? "Clear" : "Filter"}
                    </span>
                </Button>

                {/* The Collapsible Filter Area */}
                {isFilterOpen && (
                    <div className="flex flex-col sm:flex-row gap-4  animate-in fade-in slide-in-from-top-2 duration-200">

                        {/* Time Range Filter (Conditional: Only renders if Signed In) */}
                        {isSignedIn && (
                            <div className="w-full sm:w-55">
                                <Select value={selectedTimeRange} onValueChange={setSelectedTimeRange}>
                                    <SelectTrigger className="w-full bg-zinc-50 border-zinc-200 focus:ring-emerald-600 rounded-xl">
                                        <SelectValue placeholder="Select Time Range" />
                                    </SelectTrigger>
                                    <SelectContent className="rounded-xl border-zinc-200 shadow-md max-h-72">

                                        {/* Section 1: Universal Quick Ranges */}
                                        <SelectGroup>
                                            <SelectLabel className="text-zinc-500 font-medium text-xs uppercase tracking-wider">Quick Ranges</SelectLabel>
                                            <SelectItem value="All">All Time</SelectItem>
                                            <SelectItem value="Last 90 days">Last 90 Days</SelectItem>
                                            <SelectItem value="This Year">This Year</SelectItem>
                                        </SelectGroup>

                                        <SelectSeparator className="bg-zinc-100 my-1" />

                                        {/* Section 2: Granular Months */}
                                        <SelectGroup>
                                            <SelectLabel className="text-zinc-500 font-medium text-xs uppercase tracking-wider">Specific Months</SelectLabel>
                                            {pastMonths.map((month) => (
                                                <SelectItem key={month.value} value={month.label}>
                                                    {month.label}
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
                                <SelectContent className="rounded-xl border-zinc-200 shadow-md max-h-72">
                                    <SelectGroup>
                                        <SelectLabel className="text-zinc-500 font-medium text-xs uppercase tracking-wider">Transaction Type</SelectLabel>
                                        <SelectItem value="All">All Categories</SelectItem>
                                        <SelectItem value="Food">🍔 Food & Dining</SelectItem>
                                        <SelectItem value="Shopping">🛍️ Shopping</SelectItem>
                                        <SelectItem value="Transport">🚗 Transportation</SelectItem>
                                        <SelectItem value="Housing">🏠 Housing & Rent</SelectItem>
                                        <SelectItem value="Health">💊 Health & Wellness</SelectItem>
                                        <SelectItem value="Education">📚 Education</SelectItem>
                                        <SelectItem value="Entertainment">🎬 Entertainment</SelectItem>
                                        <SelectItem value="Bills">⚡ Fixed Bills</SelectItem>
                                        <SelectItem value="Subscriptions">🔄 Subscriptions</SelectItem>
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
"use client";

import { useCountUp } from "@/hooks/use-count-up";
import { Card, CardContent } from "@/components/ui/card";
import { Wallet, ShoppingCart, Home, Receipt } from "lucide-react";
import { formatSmartCurrency } from "@/hooks/formatSmartCurrency";

export function AnimatedWidget() {
    // 1. Initialize animated numbers
    const budget = useCountUp(45000);
    const grocery = useCountUp(8500);
    const rent = useCountUp(12000);
    const bills = useCountUp(3500);
    const remaining = useCountUp(21000);

    // Calculate percentage for the progress bar
    const percentLeft = Math.min(Math.max((remaining / 45000) * 100, 0), 100);

    return (
        <Card className="w-full max-w-sm sm:max-w-md border border-zinc-200 bg-white shadow-xl sm:shadow-2xl shadow-zinc-200/50 rounded-2xl overflow-hidden transition-all">

            {/* Top Section */}
            <div className="p-5 sm:px-6 sm:pt-6 sm:pb-3">
                <div className="flex items-center gap-2 text-zinc-500 mb-2 sm:mb-3">
                    <Wallet className="w-4 h-4 shrink-0" />
                    <h3 className="text-[11px] sm:text-xs font-bold uppercase tracking-wider">
                        Monthly Budget
                    </h3>
                </div>

                <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 tracking-tight tabular-nums">
                    {formatSmartCurrency(budget)}
                </h2>

                {/* Visual Progress Bar (Original custom CSS bar) */}
                <div className="mt-4 sm:mt-5">
                    <div className="flex justify-between text-xs font-bold mb-2">
                        <span className="text-emerald-600">Available</span>
                        <span className="text-zinc-500 tabular-nums">{percentLeft.toFixed(0)}%</span>
                    </div>
                    <div className="h-2 w-full bg-zinc-100 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-emerald-500 transition-all duration-1000 ease-out"
                            style={{ width: `${percentLeft}%` }}
                        />
                    </div>
                </div>
            </div>

            <CardContent className="px-5 pb-5 sm:px-6 sm:pb-6 space-y-3.5 sm:space-y-4">

                {/* Middle Section: 3-Col Expense Breakdown */}
                <div className="grid grid-cols-3 divide-x divide-zinc-200/60 py-3  bg-zinc-50/60 rounded-xl">

                    <div className="flex flex-col gap-0.5 sm:gap-1 items-center justify-center text-center px-1">
                        <ShoppingCart className="w-4 h-4 text-zinc-400 mb-0.5 sm:mb-1 shrink-0" />
                        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Grocery</span>
                        <span className="text-xs sm:text-sm font-bold text-zinc-900 tabular-nums truncate max-w-full">
                            {formatSmartCurrency(grocery )}
                        </span>
                    </div>

                    <div className="flex flex-col gap-0.5 sm:gap-1 items-center justify-center text-center px-1">
                        <Home className="w-4 h-4 text-zinc-400 mb-0.5 sm:mb-1 shrink-0" />
                        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Rent</span>
                        <span className="text-xs sm:text-sm font-bold text-zinc-900 tabular-nums truncate max-w-full">
                            {formatSmartCurrency(rent)}
                        </span>
                    </div>

                    <div className="flex flex-col gap-0.5 sm:gap-1 items-center justify-center text-center px-1">
                        <Receipt className="w-4 h-4 text-zinc-400 mb-0.5 sm:mb-1 shrink-0" />
                        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Bills</span>
                        <span className="text-xs sm:text-sm font-bold text-zinc-900 tabular-nums truncate max-w-full">
                            {formatSmartCurrency(bills)}
                        </span>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="flex items-center justify-between p-3.5 sm:p-4 rounded-xl bg-emerald-50/80">
                    <span className="text-emerald-950 font-semibold text-xs sm:text-sm">
                        Total Remaining
                    </span>
                    <span className="text-emerald-600 font-extrabold text-lg sm:text-xl tabular-nums">
                        {formatSmartCurrency(remaining)}
                    </span>
                </div>

            </CardContent>
        </Card>
    );
}
"use client";

import { useCountUp } from "@/hooks/use-count-up";
import { Card, CardContent } from "@/components/ui/card";
import { Wallet, ShoppingCart, Home, Utensils } from "lucide-react";

export function AnimatedWidget() {
    // 1. Initialize our animated numbers
    const budget = useCountUp(45000);
    const grocery = useCountUp(8500);
    const rent = useCountUp(12000);
    const messDues = useCountUp(3500);
    const remaining = useCountUp(21000); // 45000 - (8500 + 12000 + 3500)

    // Calculate percentage for the progress bar
    const percentLeft = Math.max((remaining / 45000) * 100, 0);

    return (
        <Card className="w-full max-w-md border border-blue-400/50 rounded-none shadow-none bg-transparent overflow-hidden">
            {/* Top Section: Main Budget */}
            <div className="px-6 pb-3 bg-slate-50  border-slate-100">
                <div className="flex items-center gap-2 text-slate-500 mb-2">
                    <Wallet className="w-4 h-4" />
                    <h3 className="text-xs font-bold uppercase tracking-wider">Monthly Budget</h3>
                </div>
                
                <h2 className="text-4xl font-extrabold text-slate-900">
                    Rs {budget.toLocaleString()}
                </h2>

                {/* Visual Progress Bar */}
                <div className="mt-4">
                    <div className="flex justify-between text-xs font-semibold mb-1.5">
                        <span className="text-blue-600">Available</span>
                        <span className="text-slate-500">{percentLeft.toFixed(0)}%</span>
                    </div>
                    <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                        <div 
                            className="h-full bg-blue-600 transition-all duration-1000 ease-out" 
                            style={{ width: `${percentLeft}%` }}
                        />
                    </div>
                </div>
            </div>

            <CardContent className="px-6">
                {/* Middle Section: Categorized Expenses (Grid Layout) */}
                <div className="grid grid-cols-3 divide-x  divide-slate-300 p-3  mb-5 bg-blue-100/40">
                    {/* Grocery */}
                    <div className="flex flex-col items-center justify-center  text-center">
                        <ShoppingCart className="w-5 h-5 text-emerald-500 mb-1.5" />
                        <span className="text-[11px] font-semibold text-slate-700 uppercase">Grocery</span>
                        <span className="text-sm font-bold text-red-500 mt-0.5">Rs {grocery.toLocaleString()}</span>
                    </div>

                    {/* Rent */}
                    <div className="flex flex-col items-center justify-center  text-center">
                        <Home className="w-5 h-5 text-indigo-500 mb-1.5" />
                        <span className="text-[11px] font-semibold text-slate-700 uppercase">Rent</span>
                        <span className="text-sm font-bold text-red-500 mt-0.5">Rs {rent.toLocaleString()}</span>
                    </div>

                    {/* Mess Dues */}
                    <div className="flex flex-col items-center justify-center  text-center">
                        <Utensils className="w-5 h-5 text-orange-500 mb-1.5" />
                        <span className="text-[11px] font-semibold text-slate-700 uppercase">Mess Dues</span>
                        <span className="text-sm font-bold text-red-500 mt-0.5">Rs {messDues.toLocaleString()}</span>
                    </div>
                </div>
               

                {/* Bottom Section: Total Remaining Highlight */}
                <div className="flex items-center justify-between p-4 rounded-xl bg-blue-50 border border-blue-100/50">
                    <span className="text-blue-900 font-semibold">Total Remaining</span>
                    <span className="text-green-700 font-extrabold text-xl">Rs {remaining.toLocaleString()}</span>
                </div>
            </CardContent>
        </Card>
    );
}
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
    const remaining = useCountUp(21000);

    // Calculate percentage for the progress bar
    const percentLeft = Math.max((remaining / 45000) * 100, 0);

    return (
        <Card className="w-full max-w-md border border-zinc-200 bg-white shadow-2xl shadow-zinc-200/50 rounded-2xl overflow-hidden">
            
            {/* Top Section: Added pt-6 for breathing room */}
            <div className="px-6 pt-6 pb-4">
                <div className="flex items-center gap-2 text-zinc-500 mb-3">
                    <Wallet className="w-4 h-4" />
                    <h3 className="text-xs font-bold uppercase tracking-wider">Monthly Budget</h3>
                </div>
                
                <h2 className="text-4xl font-extrabold text-zinc-900 tracking-tight">
                    Rs {budget.toLocaleString()}
                </h2>

                {/* Visual Progress Bar */}
                <div className="mt-5">
                    <div className="flex justify-between text-xs font-bold mb-2">
                        <span className="text-emerald-600">Available</span>
                        <span className="text-zinc-500">{percentLeft.toFixed(0)}%</span>
                    </div>
                    <div className="h-2 w-full bg-zinc-100 rounded-full overflow-hidden">
                        <div 
                            className="h-full bg-emerald-500 transition-all duration-1000 ease-out" 
                            style={{ width: `${percentLeft}%` }}
                        />
                    </div>
                </div>
            </div>

            <CardContent className="px-6 pb-6 space-y-4">
                
                {/* Middle Section: Removed heavy borders, changed icons to neutral, changed red text to zinc-900 */}
                <div className="grid grid-cols-3 divide-x divide-zinc-200/60 py-4 bg-zinc-50/50 rounded-xl">
                    
                    <div className="flex flex-col gap-1 items-center justify-center text-center">
                        <ShoppingCart className="w-4 h-4 text-zinc-400 mb-1" />
                        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wide">Grocery</span>
                        <span className="text-sm font-bold text-zinc-900">Rs {grocery.toLocaleString()}</span>
                    </div>

                    <div className="flex flex-col gap-1 items-center justify-center text-center">
                        <Home className="w-4 h-4 text-zinc-400 mb-1" />
                        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wide">Rent</span>
                        <span className="text-sm font-bold text-zinc-900">Rs {rent.toLocaleString()}</span>
                    </div>

                    <div className="flex flex-col gap-1 items-center justify-center text-center">
                        <Utensils className="w-4 h-4 text-zinc-400 mb-1" />
                        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wide">Mess Dues</span>
                        <span className="text-sm font-bold text-zinc-900">Rs {messDues.toLocaleString()}</span>
                    </div>
                </div>

                {/* Bottom Section: Removed border, softened background for a cleaner look */}
                <div className="flex items-center justify-between p-4 rounded-xl bg-emerald-50/80">
                    <span className="text-emerald-950 font-semibold text-sm">Total Remaining</span>
                    <span className="text-emerald-600 font-extrabold text-xl">Rs {remaining.toLocaleString()}</span>
                </div>
                
            </CardContent>
        </Card>
    );
}
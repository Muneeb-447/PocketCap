"use client"

import { useCountUp } from "@/hooks/use-count-up"

export function StatsBanner() {
    const activeStudents = useCountUp(2500)
    const budgetManaged = useCountUp(15)
    const mealsLogged = useCountUp(1200)
    const avgPercent = useCountUp(18)
    
    return (
        <div className="border-y border-zinc-200 bg-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                
                {/* The Grid: Replaced slate dividers with soft zinc dividers */}
                <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-zinc-200/70">
                    
                    {/* Stat 1 */}
                    <div className="flex flex-col items-center justify-center gap-2 px-6 py-8 text-center">
                        <h4 className="text-4xl font-extrabold text-zinc-900 tracking-tight">
                            {activeStudents.toLocaleString()}<span className="text-emerald-600">+</span>
                        </h4>
                        <p className="text-sm font-semibold text-zinc-500 uppercase tracking-wide">Active Students</p>
                    </div>

                    {/* Stat 2 */}
                    <div className="flex flex-col items-center justify-center gap-2 px-6 py-8 text-center">
                        <h4 className="text-4xl font-extrabold text-zinc-900 tracking-tight">
                            <span className=" mr-2">Rs</span>{budgetManaged.toLocaleString()}<span className="text-emerald-600">M+</span>
                        </h4>
                        <p className="text-sm font-semibold text-zinc-500 uppercase tracking-wide">Budgets Managed</p>
                    </div>

                    {/* Stat 3 */}
                    <div className="flex flex-col items-center justify-center gap-2 px-6 py-8 text-center">
                        <h4 className="text-4xl font-extrabold text-zinc-900 tracking-tight">
                            {mealsLogged.toLocaleString()}<span className="text-emerald-600">+</span>
                        </h4>
                        <p className="text-sm font-semibold text-zinc-500 uppercase tracking-wide">Mess Meals Logged</p>
                    </div>

                    {/* Stat 4 */}
                    <div className="flex flex-col items-center justify-center gap-2 px-6 py-8 text-center">
                        <h4 className="text-4xl font-extrabold text-zinc-900 tracking-tight">
                            {avgPercent.toLocaleString()}<span className="text-emerald-600">%</span>
                        </h4>
                        <p className="text-sm font-semibold text-zinc-500 uppercase tracking-wide">Avg. Monthly Savings</p>
                    </div>

                </div>
            </div>
        </div>
    )
}
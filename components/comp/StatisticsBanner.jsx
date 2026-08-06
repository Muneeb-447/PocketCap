"use client"

import { useCountUp } from "@/hooks/use-count-up"

export function StatsBanner() {

    const activeStudents = useCountUp(2500)
    const budgetManaged = useCountUp(15)
    const mealsLogged = useCountUp(1200)
    const avgPercent = useCountUp(18)
  return (
    <div className="border-y border-slate-200 bg-white ">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* The Grid: 2 columns on mobile, 4 on desktop */}
        {/* We use divide-x for vertical borders and divide-y for horizontal borders on mobile */}
        <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-slate-200">
          
          {/* Stat 1 */}
          <div className="flex flex-col items-center justify-center gap-2 px-6 py-7 text-center">
            <h4 className="text-4xl font-extrabold text-slate-900 ">{activeStudents.toLocaleString()}+</h4>
            <p className="text-sm font-medium text-slate-500">Active Students</p>
          </div>

          {/* Stat 2 */}
          <div className="flex flex-col items-center justify-center gap-2 px-6 py-7 text-center">
            <h4 className="text-4xl font-extrabold text-slate-900">Rs {budgetManaged.toLocaleString()}M+</h4>
            <p className="text-sm font-medium text-slate-500">Budgets Managed</p>
          </div>

          {/* Stat 3 */}
          <div className="flex flex-col items-center justify-center gap-2 px-6 py-7 text-center">
            <h4 className="text-4xl font-extrabold text-slate-900">{mealsLogged.toLocaleString()}+</h4>
            <p className="text-sm font-medium text-slate-500">Mess Meals Logged</p>
          </div>

          {/* Stat 4 */}
          <div className="flex flex-col items-center justify-center gap-2 px-6 py-7 text-center">
            <h4 className="text-4xl font-extrabold text-slate-900">{avgPercent.toLocaleString()}%</h4>
            <p className="text-sm font-medium text-slate-500">Avg. Monthly Savings</p>
          </div>

        </div>
      </div>
    </div>
  )
}
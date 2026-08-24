"use client";
import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import useFinanceStore from "@/store/useFinanceStore";
import { cn } from "@/lib/utils";
import { CalendarClock, CheckCircle2, CreditCard } from "lucide-react";
import ScheduledExpenseModal from "./ScheduledExpenseModal";
// Mock Data
const initialBills = [
  { id: "bill-1", name: "Apartment Rent", amount: 1200.00, daysUntilDue: 3 },
  { id: "bill-2", name: "Netflix Premium", amount: 15.99, daysUntilDue: 6 },
];

export default function ScheduledPayments() {
  const [bills, setBills] = useState(initialBills);

  const handleMarkAsPaid = (billId) => {
    setBills(bills.filter(bill => bill.id !== billId));
  };

  const subscriptions = useFinanceStore(state => state.subscriptions)

  return (
    <Card className="w-full h-full  border-zinc-200 shadow-sm rounded-2xl">
      <CardHeader className="pb-4 border-b border-zinc-100 flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-bold flex items-center gap-2 text-zinc-900">
          <CalendarClock className="w-5 h-5 text-blue-500" />
          Upcoming Bills
        </CardTitle>

        {/* THE NEW ADD BUTTON & MODAL */}
        <ScheduledExpenseModal />

      </CardHeader>

      {/* ... The rest of the CardContent mapping over the bills stays exactly the same ... */}
     <CardContent className="grid gap-3 ">
  {subscriptions.map((bill) => (
    <div
      key={bill.id}
      className="flex items-center justify-between my-1  group"
    >
      {/* Left: Icon, Name & Due Badge */}
      <div className="flex items-center gap-3.5 min-w-0">
        <div className="p-2.5 rounded-lg border border-zinc-200/80 bg-white shadow-xs shrink-0">
          <CreditCard className="w-4 h-4 text-zinc-500" />
        </div>

        <div className="flex flex-col gap-1 min-w-0">
          <p className="font-semibold text-zinc-900 text-sm truncate leading-none">
            {bill.name}
          </p>
          <div>
            <Badge
              variant="secondary"
              className={cn(
                "text-[10px] font-medium bg-transparent tracking-wide p-0 rounded-md leading-none",
                bill.dueIn <= 3
                  ? " text-rose-700  "
                  : " text-zinc-600  "
              )}
            >
              {bill.dueIn <= 1 ? "Due Soon" : `In ${bill.dueIn} days`}
            </Badge>
          </div>
        </div>
      </div>

      {/* Center: Status Pill */}
      <div className="hidden sm:flex items-center justify-center">
        <span className="text-xs font-medium px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200/50">
          {bill.status}
        </span>
      </div>

      {/* Right: Price */}
      <div className="text-right shrink-0">
        <span className="font-bold text-sm sm:text-base text-zinc-900 tabular-nums">
          ${(bill.amount || 0).toFixed(2)}
        </span>
      </div>
    </div>
  ))}
</CardContent>
    </Card>
  );
}
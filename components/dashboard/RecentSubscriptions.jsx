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

  const subscriptions = useFinanceStore(state => state.subscriptions) || [];

  return (
    <Card className="w-full h-full border-zinc-200 shadow-sm rounded-2xl p-0 overflow-hidden flex flex-col">
      <CardHeader className="p-4 sm:p-6 pb-3 sm:pb-4 border-b border-zinc-100 flex flex-row items-center justify-between gap-2">
        <CardTitle className="text-base sm:text-lg font-bold flex items-center gap-2 text-zinc-900 truncate">
          <CalendarClock className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500 shrink-0" />
          <span className="truncate">Upcoming Bills</span>
        </CardTitle>

        {/* THE NEW ADD BUTTON & MODAL */}
        <div className="shrink-0">
          <ScheduledExpenseModal />
        </div>
      </CardHeader>

      <CardContent className="px-4 sm:px-5 py-2 grid gap-3 sm:gap-4 overflow-y-auto min-w-0">
        {subscriptions.length === 0 ? (
          <div className="text-center py-6 text-zinc-400 text-xs sm:text-sm">
            No upcoming bills scheduled.
          </div>
        ) : (
          subscriptions.map((bill) => (
            <div
              key={bill._id}
              className="flex items-center justify-between gap-2.5 sm:gap-4 my-0.5 group min-w-0"
            >
              {/* Left: Icon, Name & Due Badge */}
              <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0 flex-1">
                <div className="p-2 sm:p-2.5 rounded-lg border border-zinc-200/80 bg-white shadow-xs shrink-0">
                  <CreditCard className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-zinc-500" />
                </div>

                <div className="flex flex-col gap-0.5 sm:gap-1 min-w-0 flex-1">
                  <p className="font-semibold text-zinc-900 text-xs sm:text-sm truncate leading-snug">
                    {bill.name}
                  </p>
                  <div className="flex items-center gap-1.5 min-w-0">
                    <Badge
                      variant="secondary"
                      className={cn(
                        "text-[10px] font-medium bg-transparent tracking-wide p-0 rounded-md leading-none truncate",
                        bill.dueIn <= 3
                          ? "text-rose-700"
                          : "text-zinc-600"
                      )}
                    >
                      {bill.dueIn <= 1 ? "Due Soon" : `In ${bill.dueIn} days`}
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Center: Status Pill (Hidden on narrow mobile screens, visible on sm+) */}
              {bill.status && (
                <div className=" lg:hidden xl:flex items-center justify-center shrink-0">
                  <span className="text-[11px] sm:text-xs font-medium px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200/50">
                    {bill.status}
                  </span>
                </div>
              )}

              {/* Right: Price */}
              <div className="text-right shrink-0">
                <span className="font-bold text-xs sm:text-sm md:text-base text-zinc-900 tabular-nums">
                  ${Number(bill.amount || 0).toFixed(2)}
                </span>
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
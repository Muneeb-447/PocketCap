"use client";

import React from "react";
import useFinanceStore from "@/store/useFinanceStore";
import { formatSmartCurrency } from "@/hooks/formatSmartCurrency";
import { cn } from "@/lib/utils";
import { CalendarClock, CreditCard } from "lucide-react";
import ScheduledExpenseModal from "./AddSubscription";
import { CURRENCY_SYMBOLS } from "../setting/options";
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from "@/components/ui/table";

export default function ScheduledPayments() {
  
  const subscriptions = (useFinanceStore((state) => state.subscriptions) || []).slice(0, 5);
  const user = useFinanceStore((state) => state.user);
  const symbol = CURRENCY_SYMBOLS[user?.currency] || "$";

  return (
    <div className="w-full h-full border border-zinc-200 shadow-sm rounded-2xl bg-white flex flex-col min-w-0 overflow-hidden">
      {/* Header */}
      <div className="p-4 sm:p-5 pb-3 sm:pb-4 border-b border-zinc-100 flex flex-row items-center justify-between gap-2 shrink-0">
        <div className="text-base sm:text-lg font-bold flex items-center gap-2 text-zinc-900 truncate">
          <CalendarClock className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 shrink-0" />
          <span className="truncate">Upcoming Bills</span>
        </div>

        <div className="shrink-0">
          <ScheduledExpenseModal />
        </div>
      </div>

      {/* Body / Scroll Area */}
      <div className="p-1 sm:p-2 overflow-y-auto min-w-0 flex-1">
        {subscriptions.length === 0 ? (
          <div className="text-center py-8 text-zinc-400 text-xs sm:text-sm">
            No upcoming bills scheduled.
          </div>
        ) : (
          /* Horizontal Scroll Container (Flat track, no arrow buttons) */
          <div className="overflow-x-auto w-full -mx-1 sm:mx-0">
            <Table className="min-w-85 sm:min-w-full text-left border-collapse">
              <TableBody>
                {subscriptions.map((bill) => (
                  <TableRow
                    key={bill._id}
                    className=" border-none  hover:bg-zinc-50/50 transition-colors group"
                  >
                    {/* Left: Icon, Name & Due Badge */}
                    <TableCell className="py-2.5 sm:py-3 px-2.5 sm:px-4 min-w-0 align-middle">
                      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 max-w-45 xs:max-w-[240px] sm:max-w-none">
                        <div className="p-2 sm:p-2.5 rounded-lg border border-zinc-200/80 bg-zinc-50/50 group-hover:bg-white shadow-2xs shrink-0 transition-colors">
                          <CreditCard className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-zinc-500" />
                        </div>

                        <div className="flex flex-col gap-0.5 min-w-0 flex-1">
                          <p className="font-semibold text-zinc-900 text-xs sm:text-sm truncate leading-snug">
                            {bill.name}
                          </p>
                          <div className="flex items-center gap-1.5 min-w-0">
                            <span
                              className={cn(
                                "text-[9px] sm:text-[10px] font-medium tracking-wide px-1.5 py-0.5 rounded truncate inline-block leading-none",
                                bill.dueIn <= 3
                                  ? "bg-red-50 text-red-700"
                                  : "bg-zinc-100 text-zinc-600"
                              )}
                            >
                              {bill.dueIn <= 1 ? "Due Soon" : `In ${bill.dueIn}d`}
                            </span>
                          </div>
                        </div>
                      </div>
                    </TableCell>

                    {/* Right: Amount */}
                    <TableCell className="py-2.5 sm:py-3 px-2.5 sm:px-4 text-right shrink-0 align-middle">
                      <span className="font-bold text-xs sm:text-sm text-zinc-900 tabular-nums">
                        {formatSmartCurrency(bill.amount || 0, symbol)}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </div>
    </div>
  );
}
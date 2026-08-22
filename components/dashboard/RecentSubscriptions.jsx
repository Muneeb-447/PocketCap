"use client";
import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import useFinanceStore from "@/store/useFinanceStore";

import { CalendarClock, CheckCircle2, CreditCard } from "lucide-react";
import ScheduledExpenseModal from "./ScheduledExpenseModal";
// Mock Data
const initialBills = [
  { id: "bill-1", name: "Apartment Rent", amount: 1200.00, daysUntilDue: 3 },
  { id: "bill-2", name: "Netflix Premium", amount: 15.99, daysUntilDue: 6},
];

export default function ScheduledPayments() {
  const [bills, setBills] = useState(initialBills);

  const handleMarkAsPaid = (billId) => {
    setBills(bills.filter(bill => bill.id !== billId));
  };

  const subscriptions = useFinanceStore(state=>state.subscriptions)

  return (
    <Card className="w-full  border-zinc-200 shadow-sm rounded-2xl">
      <CardHeader className="pb-4 border-b border-zinc-100 flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-bold flex items-center gap-2 text-zinc-900">
          <CalendarClock className="w-5 h-5 text-blue-500" />
          Upcoming Bills
        </CardTitle>
        
        {/* THE NEW ADD BUTTON & MODAL */}
        <ScheduledExpenseModal />
        
      </CardHeader>
      
      {/* ... The rest of the CardContent mapping over the bills stays exactly the same ... */}
      <CardContent className="pt-4 grid gap-4">
        {subscriptions.map((bill) => (
          <div key={bill.id} className="flex items-center justify-between p-4 rounded-xl border border-zinc-100 bg-zinc-50/50 transition-all hover:bg-zinc-50 hover:border-zinc-200 group">
            {/* Left Side: Details & Urgency */}
            <div className="flex gap-4 items-center">

              <div className="bg-white p-2.5 rounded-lg border border-zinc-200 shadow-sm">
                <CreditCard className="w-4 h-4 text-zinc-400" />
              </div>

              <div>
                <p className="font-semibold text-zinc-900 text-sm">{bill.name}</p>

                  <Badge variant="secondary" className={`text-[10px] font-medium uppercase tracking-wider px-2 py-0.5 ${bill.dueIn <= 3 ? 'bg-red-100 text-red-700' : 'bg-zinc-200/50 text-zinc-600'}`}>
                    {bill.dueIn <= 1 ? 'Due Soon' : `In ${bill.dueIn} days`}
                  </Badge>

              </div>

              
            </div>

            {/* center */}
          <div className="bg-emerald-50 text-emerald-700 rounded-xl px-2 py-0.5">
          {bill.status}
          </div>

            {/* Right Side: Amount & Action */}
            <div className="flex items-center gap-4">
              <span className="font-bold text-zinc-900">${bill.amount.toFixed(2)}</span>
              {/* <Button onClick={() => handleMarkAsPaid(bill.id)} variant="ghost" size="icon" className="text-emerald-600 opacity-0 group-hover:opacity-100 hover:bg-emerald-50 hover:text-emerald-700 transition-all rounded-full h-8 w-8">
                <CheckCircle2 className="w-5 h-5" />
              </Button> */}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
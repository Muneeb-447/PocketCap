import React from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, ShoppingBag, Utensils, MonitorPlay } from "lucide-react";

// The data architecture for a transaction
const transactions = [
  {
    id: 1,
    name: "Netflix Subscription",
    date: "Aug 10, 2026",
    amount: 15.99,
    type: "expense",
    icon: MonitorPlay,
    
    color: "bg-red-100 text-red-600",
  },
  {
    id: 2,
    name: "Freelance Client (Web Dev)",
    date: "Aug 08, 2026",
    amount: 1250.00,
    type: "income",
    icon: ArrowUpRight,
    color: "bg-emerald-100 text-emerald-600",
  },
  {
    id: 3,
    name: "Whole Foods Market",
    date: "Aug 06, 2026",
    amount: 84.50,
    type: "expense",
    icon: ShoppingBag,
    color: "bg-zinc-100 text-zinc-600",
  },
];

export default function RecentTransactions() {
  return (
    <Card className="flex flex-col h-full border-zinc-200 shadow-sm rounded-2xl">
      
      {/* Header Area */}
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <CardTitle className="text-lg font-bold text-zinc-900">Recent Transactions</CardTitle>
        <Button variant="ghost" className="text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50" asChild>
          <Link href="/dashboard/transactions">View All</Link>
        </Button>
      </CardHeader>
      
      {/* List Area */}
      <CardContent className="flex flex-col gap-6">
        {transactions.map((transaction) => {
          const Icon = transaction.icon;
          const isIncome = transaction.type === "income";

          return (
            <div key={transaction.id} className="flex items-center justify-between">
              
              {/* Left Side: Icon and Name */}
              <div className="flex items-center gap-4">
                <Avatar className="h-10 w-10 flex items-center justify-center border border-zinc-100">
                  <AvatarFallback className={transaction.color}>
                    <Icon className="h-5 w-5" />
                  </AvatarFallback>
                </Avatar>
                
                <div>
                  <p className="text-sm font-medium text-zinc-900">{transaction.name}</p>
                  <p className="text-xs text-zinc-500">{transaction.date}</p>
                </div>
              </div>

              {/* Right Side: Amount */}
              <div className={`text-sm font-bold ${isIncome ? "text-emerald-600" : "text-zinc-900"}`}>
                {isIncome ? "+" : "-"}${transaction.amount.toFixed(2)}
              </div>
              
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
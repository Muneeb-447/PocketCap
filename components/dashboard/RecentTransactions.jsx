import React from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import useFinanceStore from '@/store/useFinanceStore';
import { PiggyBank , ArrowDownRight } from "lucide-react";
import { useFilteredFinance } from '@/hooks/useFilteredFinance';
import { formatSmartCurrency } from '@/hooks/formatSmartCurrency';
import { CURRENCY_SYMBOLS } from '../setting/options';


export default function RecentTransactions() {
  const allTransactions = useFinanceStore((state) => state.transactions) || [];
    const { totalIncome, totalSpendings, monthlySavings, filteredTransactions } = useFilteredFinance();
    const user = useFinanceStore((state) => state.user);
  const symbol = CURRENCY_SYMBOLS[user?.currency] || "$";
  

  // Sort by newest date first and limit to 8 items
  const recentTransactions = [...filteredTransactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 7);

  return (
    <Card className="flex flex-col h-full p-0 border-zinc-200 shadow-sm rounded-2xl overflow-hidden">
      {/* Header Area */}
      <CardHeader className="p-4 sm:p-6 pb-3 sm:pb-4 flex flex-row items-center justify-between gap-3 border-b border-zinc-100">
        <CardTitle className="text-base sm:text-lg font-bold text-zinc-900 truncate">
          Recent Transactions
        </CardTitle>
        <Button 
          
          variant="ghost" 
          size="sm"
          className="text-xs sm:text-sm text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 h-8 px-2.5 sm:px-3 shrink-0"
        >
          <Link href="/transaction">View All</Link>
        </Button>
      </CardHeader>
 
      {/* List Area */}
      <CardContent className="p-4 sm:px-5 py-2 flex flex-col gap-4 sm:gap-6 overflow-y-auto">
        {recentTransactions.length === 0 ? (
          <div className="text-center py-6 text-zinc-400 text-xs sm:text-sm">
            No recent transactions found.
          </div>
        ) : (
          recentTransactions.map((transaction) => (
            <div 
              key={transaction._id} 
              className="flex items-center justify-between gap-3 sm:gap-4 min-w-0"
            >
              {/* Left Side: Icon and Name */}
              <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
               <div
                              className={`p-1.5 sm:p-2 rounded-lg shrink-0
                                bg-red-50 "
                                `}
                            >
                          
                                <ArrowDownRight className="w-3.5 text-red-600 h-3.5 sm:w-4 sm:h-4" />
                             
                            </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs sm:text-sm font-medium text-zinc-900 truncate leading-snug">
                    {transaction.label}
                  </p>
                  <p className="text-[11px] sm:text-xs text-zinc-500 truncate">
                    {new Date(transaction.date).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </p>
                </div>
              </div>

              {/* Right Side: Price */}
              <div className="text-xs sm:text-sm font-bold text-zinc-900 shrink-0 tabular-nums text-right">
                - {formatSmartCurrency(transaction.amount || 0, symbol)}
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
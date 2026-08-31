import React from "react";
import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ArrowDownRight, ArrowUpRight, MoreHorizontal , Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import useFinanceStore from "@/store/useFinanceStore";
import DataLoader from "../DataLoader";
import { formatSmartCurrency } from "@/hooks/formatSmartCurrency";
import { CURRENCY_SYMBOLS } from "../setting/options";

export function RecentLogs() {
  const transactions = useFinanceStore((state) => state.transactions);
  const wallets = useFinanceStore((state) => state.wallets);
  const user = useFinanceStore((state) => state.user);
  const symbol = CURRENCY_SYMBOLS[user?.currency] || "$";
  const recentTransactions = [...transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 6);

    const handleDeleteTransaction = async (transactionId) => {
    const isConfirmed = window.confirm(
      "Are you sure you want to delete this transaction? This will reverse the wallet balance."
    );
    if (!isConfirmed) return;

    try {
      const res = await fetch(`/api/transaction?id=${transactionId}`, {
        method: "DELETE",
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to delete transaction");
      }

      // 1. Remove transaction from Zustand store
      useFinanceStore.getState().deleteTransaction(transactionId);

      // if (data.refundAmount !== 0) {

      // }
      // 2. Update wallet balance in Zustand store if returned by backend
      if (data.updatedWallet) {
        useFinanceStore.getState().updateWallet(data.updatedWallet);
      }
    } catch (error) {
      console.error("Delete transaction error:", error);
      alert(error.message || "Could not delete transaction. Please try again.");
    }
  };

  return (
    <div className="w-full mt-2 bg-white border border-zinc-200/80 rounded-2xl p-4 sm:p-5 lg:p-6 shadow-xs">
      <DataLoader />

      {/* Header Area */}
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <h3 className="text-base sm:text-lg font-bold text-zinc-900 tracking-tight">
          Recent Transactions
        </h3>
        <Button variant="outline" size="sm" className="text-xs sm:text-sm rounded-xl h-8 sm:h-9">
          <Link href="/transaction">View All</Link>
        </Button>
      </div>

      {/* The Shadcn Table */}
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-zinc-100 hover:bg-transparent">
              <TableHead className="text-zinc-500 font-medium text-xs sm:text-sm pl-0 sm:pl-4">
                Transaction
              </TableHead>
              <TableHead className="text-zinc-500 font-medium text-xs sm:text-sm hidden lg:table-cell">
                Wallet
              </TableHead>
              <TableHead className="text-zinc-500 font-medium text-xs sm:text-sm hidden sm:table-cell">
                Date
              </TableHead>
              <TableHead className="text-zinc-500 font-medium text-xs sm:text-sm text-right pr-0 sm:pr-4">
                Amount
              </TableHead>
              <TableHead className="w-12 text-right pr-4">
                <span className="sr-only">Actions</span>
              </TableHead>

            </TableRow>
          </TableHeader>

          <TableBody>
            {(recentTransactions || []).filter(tx => tx !== undefined).map((tx) => (
              <TableRow key={tx._id} className="border-zinc-100 group">

                {/* Description & Category */}
                <TableCell className="py-3 sm:py-4 pl-0 sm:pl-4">
                  <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                    <div className={`p-1.5 sm:p-2 rounded-lg shrink-0 ${tx.type === 'expense' ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-600'}`}>
                      {tx.type === 'expense' ? (
                        <ArrowDownRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      ) : (
                        <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium text-xs sm:text-sm text-zinc-900 truncate">
                        {tx.label}
                      </p>
                      <Badge variant="secondary" className="mt-0.5 sm:mt-1 bg-zinc-100 text-zinc-600 hover:bg-zinc-100 font-normal text-[10px] sm:text-xs px-1.5 sm:px-2 py-0 sm:py-0.5">
                        {tx.category}
                      </Badge>
                    </div>
                  </div>
                </TableCell>

                {/* Wallet (Hidden on small screens) */}
                <TableCell className="py-3 sm:py-4 hidden lg:table-cell text-xs sm:text-sm text-zinc-600">
                  {wallets.find(w => String(w._id) === String(tx.wallet))?.cardName || "Unknown Wallet"}
                </TableCell>

                {/* Date (Hidden on small screens) */}
                <TableCell className="py-3 sm:py-4 hidden sm:table-cell text-xs sm:text-sm text-zinc-600">
                  {new Date(tx.date).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </TableCell>

                {/* Amount */}
                <TableCell className="py-3 sm:py-4 text-right font-semibold text-xs sm:text-sm pr-0 sm:pr-4 whitespace-nowrap tabular-nums">
                  <span className={tx.type === 'expense' ? 'text-zinc-900' : 'text-emerald-600'}>
                    {tx.type === 'expense' ? '-' : '+'} {formatSmartCurrency(tx.amount || 0, symbol)}
                  </span>
                </TableCell>

                <TableCell className="py-3 sm:py-4 text-right pr-4">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDeleteTransaction(tx._id)}
                    className="h-8 w-8 text-zinc-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                    title="Delete Transaction"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </TableCell>

              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
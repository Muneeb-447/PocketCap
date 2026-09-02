"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import useFinanceStore from "@/store/useFinanceStore";
import { useFilteredFinance } from "@/hooks/useFilteredFinance";
import { Trash, Trash2 } from "lucide-react";
import { DashboardFilterBar } from "@/components/dashboard/Filter";
import {
  ArrowUpRight,
  ArrowDownRight,
  CalendarClock,
  MoreHorizontal,
  Search,
} from "lucide-react";
import RowActions from "@/components/mywallet/RowActions";
import DataLoader from "@/components/DataLoader";
import EditSubscriptionModal from "@/components/dashboard/EditSubscriptionModal";
import { formatSmartCurrency } from "@/hooks/formatSmartCurrency";
import { CURRENCY_SYMBOLS } from "@/components/setting/options";
export default function TransactionsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentTab = searchParams.get("tab") || "recent";
  const deleteTransaction = useFinanceStore((state) => state.deleteTransaction);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  // Store data
  const wallets = useFinanceStore((state) => state.wallets) || [];
  const subscriptions = useFinanceStore((state) => state.subscriptions) || [];
  const setTransactions = useFinanceStore((state) => state.setTransactions);
  const transactions = useFinanceStore((state) => state.transactions);
  const removeSubscription = useFinanceStore((state) => state.removeSubscription);

  const { filteredTransactions } = useFilteredFinance();

  const user = useFinanceStore((state) => state.user);
  const symbol = CURRENCY_SYMBOLS[user?.currency] || "$";
  // Search filtering layered on top of active date/category filters
  const filteredRecent = (filteredTransactions || []).filter((trx) =>
    (trx.label || trx.title || "")
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  const filteredSubscriptions = (subscriptions || []).filter((sub) =>
    (sub.name || "").toLowerCase().includes(searchTerm.toLowerCase())
  );

  // // Initial fetch for transaction history
  // useEffect(() => {
  //   const fetchAllTransactions = async () => {
  //     try {
  //       const res = await fetch("/api/transaction?limit=50&page=1");
  //       if (res.ok) {
  //         const data = await res.json();
  //         setTransactions(data.transactions || []);
  //       }
  //     } catch (error) {
  //       console.error("Failed to fetch full transactions list:", error);
  //     }
  //   };

  //   fetchAllTransactions();
  // }, [setTransactions]);

  // Pagination loader
  const loadMoreTransactions = async () => {
    setIsLoading(true);
    const nextPage = page + 1;

    try {
      const res = await fetch(`/api/transaction?limit=50&page=${nextPage}`);
      if (res.ok) {
        const data = await res.json();
        const newBatch = data.transactions || [];

        // 1. Get the current raw transactions directly from store
        const currentRaw = useFinanceStore.getState().transactions || [];
        // 2. Track all existing IDs in a Set for O(1) lookups
        const existingIds = new Set(currentRaw.map((tx) => String(tx._id)));
        // 3. Keep only items from newBatch that don't already exist
        const uniqueNewItems = newBatch.filter(
          (tx) => !existingIds.has(String(tx._id))
        );

        // 4. Append only unique items
        setTransactions([...currentRaw, ...uniqueNewItems]);
        setPage(nextPage);

        if (newBatch.length < 50) {
          setHasMore(false);
        }
      }
    } catch (error) {
      console.error("Failed to load more:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteSubscription = async (id) => {
    if (!id || String(id).trim() === "") return;
    const subscriptionId = String(id).trim();

    try {
      const res = await fetch(
        `/api/subscriptions?id=${encodeURIComponent(subscriptionId)}`,
        {
          method: "DELETE",
          headers: { Accept: "application/json" },
        }
      );

      if (!res.ok) throw new Error("Delete failed");
      removeSubscription(id);
    } catch (error) {
      console.error("Failed to delete subscription:", error);
    }
  };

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
      deleteTransaction(transactionId);

      // 2. Update wallet balance in Zustand store if returned by backend
      if (data.updatedWallet) {
        useFinanceStore.getState().updateWallet(data.updatedWallet);
      }
    } catch (error) {
      console.error("Delete transaction error:", error);
      alert(error.message || "Could not delete transaction. Please try again.");
    }
  };

  const handleTabChange = (val) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("tab", val);
    router.replace(`?${params.toString()}`, { scroll: false });
  };
  return (
    <div className="flex flex-col px-3 sm:px-4 md:px-6 py-4 sm:py-6 gap-4 sm:gap-6 md:gap-8 max-w-7xl mx-auto w-full min-w-0">
      <DataLoader />

      {/* Primary Transaction Filter Bar */}
      <DashboardFilterBar />

      <Tabs value={currentTab} onValueChange={handleTabChange} className="w-full">
        {/* Navigation & Search Row */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4 mb-4 sm:mb-6">
          <TabsList className="grid w-full sm:w-80 grid-cols-2 bg-zinc-100 p-1 rounded-xl h-10 sm:h-11 shrink-0">
            <TabsTrigger
              value="recent"
              className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-emerald-700 data-[state=active]:shadow-xs text-xs sm:text-sm font-medium py-1.5 sm:py-2"
            >
              Recent Activity
            </TabsTrigger>
            <TabsTrigger
              value="scheduled"
              className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-emerald-700 data-[state=active]:shadow-xs text-xs sm:text-sm font-medium py-1.5 sm:py-2"
            >
              Scheduled
            </TabsTrigger>
          </TabsList>

          <div className="relative w-full sm:max-w-xs">
            <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 sm:h-4 sm:w-4 -translate-y-1/2 text-zinc-400 pointer-events-none" />
            <Input
              type="text"
              placeholder="Search transactions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-8.5 sm:pl-9 h-9 sm:h-10 bg-zinc-50 border-zinc-200 focus-visible:ring-emerald-600 focus-visible:ring-2 focus-visible:bg-white rounded-xl text-xs sm:text-sm w-full"
            />
          </div>
        </div>

        {/* TAB 1: Recent Activity */}
        <TabsContent
          value="recent"
          className="bg-white rounded-2xl border border-zinc-200 shadow-xs p-1 sm:p-3 md:p-4 flex flex-col min-w-0"
        >
          <div className="overflow-x-auto w-full -mx-1 sm:mx-0">
            <Table className="min-w-85 sm:min-w-full">
              <TableHeader>
                <TableRow className="border-zinc-100 hover:bg-transparent">
                  <TableHead className="text-zinc-500 font-medium text-xs sm:text-sm px-2.5 sm:px-4">Transaction</TableHead>
                  <TableHead className="text-zinc-500 font-medium text-xs sm:text-sm  px-2 sm:px-4">Wallet</TableHead>
                  <TableHead className="text-zinc-500 font-medium text-xs sm:text-sm hidden sm:table-cell px-2 sm:px-4">Date</TableHead>
                  <TableHead className="text-zinc-500 font-medium text-xs sm:text-sm text-right px-2.5 sm:px-4">Amount</TableHead>
                  <TableHead className="w-12 text-right pr-4">
                    <span className="sr-only">Actions</span>
                  </TableHead>

                </TableRow>
              </TableHeader>

              <TableBody>
                {filteredRecent.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="h-32 text-center text-zinc-500 text-xs sm:text-sm px-4">
                      No transactions found matching "{searchTerm}"
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredRecent.map((tx) => {
                    const walletId = tx.wallet?._id || tx.wallet;

                    const wallet = wallets.find((w) => String(w._id) === String(walletId));
                    const walletName = wallet?.cardName || tx.wallet?.cardName || "Unknown Wallet";

                    return (
                      <TableRow key={tx._id} className="border-zinc-100 group">

                        <TableCell className="py-2.5 sm:py-3 md:py-4 px-2.5 sm:px-4">
                          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 max-w-45 xs:max-w-60 sm:max-w-none">
                            <div
                              className={`p-1.5 sm:p-2 rounded-lg shrink-0 ${tx.type === "expense"
                                ? "bg-red-50 text-red-600"
                                : "bg-emerald-50 text-emerald-600"
                                }`}
                            >
                              {tx.type === "expense" ? (
                                <ArrowDownRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                              ) : (
                                <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                              )}
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="font-medium text-zinc-900 text-xs sm:text-sm truncate">
                                {tx.label || tx.title}
                              </p>
                              <div className="flex items-center gap-1.5 mt-0.5">
                                <Badge
                                  variant="secondary"
                                  className="bg-zinc-100 text-zinc-600 hover:bg-zinc-100 font-normal text-[9px] sm:text-[10px] px-1.5 py-0 capitalize truncate max-w-30 sm:max-w-none"
                                >
                                  {tx.category || "General"}
                                </Badge>
                                {/* Mobile-only visible date */}
                                <span className="text-[10px] text-zinc-400 sm:hidden truncate">
                                  {new Date(tx.date || tx.createdAt).toLocaleDateString("en-US", {
                                    month: "short",
                                    day: "numeric",
                                  })}
                                </span>
                              </div>
                            </div>
                          </div>
                        </TableCell>

                        <TableCell className="py-2.5 sm:py-3 md:py-4  text-zinc-600 text-xs sm:text-sm px-2 sm:px-4">
                          <span className="truncate block max-w-35 lg:max-w-none">
                            {walletName}
                          </span>
                        </TableCell>

                        <TableCell className="py-2.5 sm:py-3 md:py-4 hidden sm:table-cell text-zinc-600 text-xs sm:text-sm px-2 sm:px-4 whitespace-nowrap">
                          {new Date(tx.date || tx.createdAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </TableCell>

                        <TableCell className="py-2.5 sm:py-3 md:py-4 text-right font-semibold text-xs sm:text-sm tabular-nums px-2.5 sm:px-4 shrink-0">
                          <span className={tx.type === "expense" ? "text-zinc-900" : "text-emerald-600"}>
                            {tx.type === "expense" ? "-" : "+"} {formatSmartCurrency(tx.amount || 0, symbol)}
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
                    )
                  })
                )}
              </TableBody>
            </Table>
          </div>

          {hasMore && filteredRecent.length > 0 && (
            <div className="flex justify-center pt-4 sm:pt-6 pb-2 border-t border-zinc-100 mt-auto">
              <Button
                variant="outline"
                onClick={loadMoreTransactions}
                disabled={isLoading}
                className="rounded-xl px-4 sm:px-6 h-8 sm:h-9 text-xs sm:text-sm text-zinc-600 hover:text-zinc-900"
              >
                {isLoading ? "Loading..." : "Load More Transactions"}
              </Button>
            </div>
          )}
        </TabsContent>

        {/* TAB 2: Scheduled Payments */}
        <TabsContent
          value="scheduled"
          className="bg-white rounded-2xl border border-zinc-200 shadow-xs p-1 sm:p-3 md:p-4 overflow-hidden min-w-0"
        >
          <div className="overflow-x-auto w-full -mx-1 sm:mx-0">
            <Table className="min-w-85 sm:min-w-full">
              <TableHeader>
                <TableRow className="hover:bg-transparent border-zinc-100">
                  <TableHead className="w-48 sm:w-64 md:w-72 text-xs sm:text-sm px-2.5 sm:px-4">Subscription / Bill</TableHead>
                  <TableHead className="text-xs sm:text-sm px-2 sm:px-4">Wallet</TableHead>
                  <TableHead className="hidden md:table-cell text-xs sm:text-sm px-2 sm:px-4">Frequency</TableHead>
                  <TableHead className=" text-xs sm:text-sm px-2 sm:px-4">Next Due</TableHead>
                  <TableHead className=" text-xs sm:text-sm px-2 sm:px-4">Status</TableHead>
                  <TableHead className="text-right text-xs sm:text-sm px-2.5 sm:px-4">Amount</TableHead>
                  <TableHead className="w-8 sm:w-10 px-1 sm:px-2"></TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {filteredSubscriptions.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="h-32 text-center text-zinc-500 text-xs sm:text-sm px-4">
                      No scheduled payments found matching "{searchTerm}"
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredSubscriptions.map((sub) => {
                    const walletId = sub.wallet?._id || sub.wallet;
                    const wallet = wallets.find((w) => String(w._id) === String(walletId));
                    const walletName = wallet?.cardName || sub.wallet?.cardName || "Unknown Wallet";

                    return (
                      <TableRow key={sub._id} className="border-zinc-100 group">
                        <TableCell className="font-medium py-2.5 sm:py-3 md:py-4 px-2.5 sm:px-4">
                          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 max-w-45 xs:max-w-60 sm:max-w-none">

                            <div className="p-1.5 sm:p-2 rounded-lg bg-zinc-100 text-zinc-600 shrink-0">
                              <CalendarClock className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                            </div>
                            <div className="flex flex-col gap-0.5 min-w-0 flex-1">
                              <span className="truncate  text-xs sm:text-sm text-zinc-900">
                                {sub.name}
                              </span>
                              <div className="flex items-center gap-1.5">
                                {sub.status !== "cancelled" &&
                                <Badge
                                  variant="secondary"
                                  className={`text-[9px] sm:text-[10px] font-medium uppercase tracking-wider px-1.5 py-0 w-fit shrink-0 ${sub.dueIn <= 3 ? "bg-red-100 text-red-700" : "bg-zinc-100 text-zinc-600"
                                    }`}
                                >
                                  {`In ${sub.dueIn}d`}
                                </Badge>
                  }
                                {/* Mobile-only frequency tag */}
                                <span className="text-[10px] text-zinc-400 md:hidden capitalize truncate">
                                  • {sub.frequency}
                                </span>
                              </div>
                            </div>
                          </div>
                        </TableCell>

                        <TableCell className="py-2.5 sm:py-3 md:py-4 text-zinc-600 text-xs sm:text-sm px-2 sm:px-4">
                          <span className="truncate block max-w-35 lg:max-w-none">
                            {walletName}
                          </span>
                        </TableCell>

                        <TableCell className="text-zinc-500 text-xs sm:text-sm hidden md:table-cell capitalize py-2.5 sm:py-3 md:py-4 px-2 sm:px-4">
                          {sub.frequency}
                        </TableCell>

                        <TableCell className="text-zinc-500 text-xs sm:text-sm  py-2.5 sm:py-3 md:py-4 px-2 sm:px-4 whitespace-nowrap">
                          {new Date(sub.nextDueDate).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </TableCell>

                        <TableCell className=" py-2.5 sm:py-3 md:py-4 px-2 sm:px-4">
                          <Badge
                            variant="secondary"
                            className={`font-normal text-[10px] capitalize px-1.5 py-0.5 ${sub.status === "active"
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-amber-50 text-amber-700"
                              }`}
                          >
                            {sub.status}
                          </Badge>
                        </TableCell>

                        <TableCell className="text-right font-semibold text-xs sm:text-sm text-zinc-900 tabular-nums py-2.5 sm:py-3 md:py-4 px-2.5 sm:px-4 shrink-0">
                          - {formatSmartCurrency(sub.amount || 0, symbol)}
                        </TableCell>

                        <TableCell className="text-right shrink-0">
                          <RowActions
                            item={sub}
                            onDelete={handleDeleteSubscription}
                            UpdateComponent={EditSubscriptionModal}
                            editLabel="Edit"
                          />
                        </TableCell>
                      </TableRow>
                    )
                  })
                )}
              </TableBody>
            </Table>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
"use client"

import React, { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from '@/components/ui/button'

import useFinanceStore from '@/store/useFinanceStore';
import { TransactionFilterBar } from '@/components/transactions/TransactionFilter';
import { ArrowUpRight, ArrowDownRight, ShoppingBag, Utensils, MonitorPlay, CalendarClock, MoreHorizontal, Music, Home, Wifi, Search } from "lucide-react";
import RowActions from '@/components/mywallet/RowActions';
import DataLoader from '@/components/DataLoader';
import EditSubscriptionModal from '@/components/dashboard/EditSubscriptionModal';



export default function TransactionsPage() {
    const [searchTerm, setSearchTerm] = useState("");
    const wallets = useFinanceStore((state) => state.wallets);
    const transactions = useFinanceStore((state) => state.transactions);
    const [page, setPage] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);
    const setTransactions = useFinanceStore((state) => state.setTransactions); // Bring in the setter!
    const subscriptions = useFinanceStore((state) => state.subscriptions);

    const getActiveWallets = useFinanceStore((state) => state.getActiveWallets);

    // 2. Call the function as a normal variable inside your component
    const activeWallets = getActiveWallets();
    // Dynamically filter the data based on the search bar
    const filteredRecent = (transactions || []).filter(trx =>
        trx.label.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const filteredSubscriptions = (subscriptions || []).filter(sub =>
        (sub.name || "").toLowerCase().includes(searchTerm.toLowerCase())
    );

    useEffect(() => {
        const fetchAllTransactions = async () => {
            try {
                // Ask the exact same API for 50 items instead of 10!
                const res = await fetch("/api/transaction?limit=50&page=1");
                if (res.ok) {
                    const data = await res.json();
                    // Update Zustand with the massive list
                    setTransactions(data.transactions);
                }
            } catch (error) {
                console.error("Failed to fetch full transactions list:", error);
            }
        };

        fetchAllTransactions();
    }, [setTransactions]);

    const loadMoreTransactions = async () => {
        setIsLoading(true)
        const nextPage = page + 1;


        try {
            const res = await fetch(`/api/transaction?limit=50&page=${nextPage}`);
            const data = await res.json()
            setTransactions([...transactions, ...data.transactions]);
            setPage(nextPage);

            if (data.transactions.length < 50) {
                setHasMore(false);
            }
        }
        catch (error) {
            console.error("Failed to load more:", error);
        } finally {
            setIsLoading(false);
        }
    }

    const removeSubscription = useFinanceStore((state) => state.removeSubscription)

    const handleDelete = async (id) => {
        if ((typeof id !== "string" && typeof id !== "number") || String(id).trim() === "") {
            return;
        }

        const subscriptionId = String(id).trim();
        if (subscriptionId.length > 128) {
            return;
        }

        try {
            const res = await fetch(
                `/api/subscriptions?id=${encodeURIComponent(subscriptionId)}`,
                {
                    method: "DELETE",
                    headers: { Accept: "application/json" },
                }
            );

            if (!res.ok) {
                throw new Error(`Delete failed with status ${res.status}`);
            }

            removeSubscription(id);
        } catch (error) {
            console.error("Failed to delete subscription:", error);
        }
    }


    return (
        <div className="flex flex-col px-5 py-7 gap-8">

            <DataLoader />
            <TransactionFilterBar />

            <Tabs defaultValue="recent" className="w-full">

                <div className=' flex items-center justify-around mb-8'>

                    <TabsList className=" w-90 max-w-md grid-cols-2 bg-zinc-100 py-5  flex items-center justify-center h-auto rounded-xl ">
                        <TabsTrigger
                            value="recent"
                            className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-emerald-700 data-[state=active]:shadow-sm py-4 text-base"
                        >
                            Recent Activity
                        </TabsTrigger>
                        <TabsTrigger
                            value="scheduled"
                            className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-emerald-700 data-[state=active]:shadow-sm py-4 text-base"
                        >
                            Scheduled
                        </TabsTrigger>
                    </TabsList>

                    {/* The New Search Bar */}
                    <div className="relative w-full md:max-w-sm">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                        <Input
                            type="text"
                            placeholder="Search transactions..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-9 h-10  bg-zinc-100 border-zinc-300 focus-visible:ring-emerald-600 focus-visible:ring-2 focus-visible:bg-white rounded-xl"
                        />
                    </div>

                </div>

                {/* TAB 1: Recent Transactions */}
                <TabsContent value="recent" className="bg-white rounded-2xl border border-zinc-200 shadow-sm p-1 md:p-2 flex flex-col">
                    <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow className="border-zinc-100 hover:bg-transparent">
                                    <TableHead className="text-zinc-500 font-medium">Transaction</TableHead>
                                    <TableHead className="text-zinc-500 font-medium hidden md:table-cell">Wallet</TableHead>
                                    <TableHead className="text-zinc-500 font-medium hidden sm:table-cell">Date</TableHead>
                                    <TableHead className="text-zinc-500 font-medium text-right">Amount</TableHead>
                                    <TableHead className="w-12.5"></TableHead>
                                </TableRow>
                            </TableHeader>

                            <TableBody>
                                {/* Empty State Logic */}
                                {filteredRecent.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={5} className="h-32 text-center text-zinc-500">
                                            No transactions found matching "{searchTerm}"
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    filteredRecent.map((tx) => (
                                        <TableRow key={tx._id} className="border-zinc-100 group">

                                            {/* Description & Category */}
                                            <TableCell className="py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className={`p-2 rounded-lg ${tx.type === 'expense' ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-600'}`}>
                                                        {tx.type === 'expense' ? <ArrowDownRight className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                                                    </div>
                                                    <div>
                                                        <p className="font-medium text-zinc-900">{tx.label || tx.title}</p>
                                                        <Badge variant="secondary" className="mt-1 bg-zinc-100 text-zinc-600 hover:bg-zinc-100 font-normal text-xs">
                                                            {tx.category}
                                                        </Badge>
                                                    </div>
                                                </div>
                                            </TableCell>

                                            {/* Wallet */}
                                            <TableCell className="py-4 hidden md:table-cell text-zinc-600">
                                                {wallets.find(w => String(w._id) === String(tx.wallet))?.cardName || "Unknown Wallet"}
                                            </TableCell>

                                            {/* Date */}
                                            <TableCell className="py-4 hidden sm:table-cell text-zinc-600">
                                                {new Date(tx.date).toLocaleDateString('en-US', {
                                                    month: 'short',
                                                    day: 'numeric',
                                                    year: 'numeric'
                                                })}
                                            </TableCell>

                                            {/* Amount */}
                                            <TableCell className="py-4 text-right font-semibold">
                                                <span className={tx.type === 'expense' ? 'text-zinc-900' : 'text-emerald-600'}>
                                                    {tx.type === 'expense' ? '-' : '+'}${Number(tx.amount || 0).toFixed(2)}
                                                </span>
                                            </TableCell>

                                            {/* Action Menu */}
                                            <TableCell className="py-4 text-right">
                                                <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-400 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <MoreHorizontal className="w-4 h-4" />
                                                </Button>
                                            </TableCell>

                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </div>

                    {/* THE NEW PAGINATION BUTTON */}
                    {hasMore && filteredRecent.length > 0 && (
                        <div className="flex justify-center pt-6 pb-4 border-t border-zinc-100 mt-auto">
                            <Button
                                variant="outline"
                                onClick={loadMoreTransactions}
                                disabled={isLoading}
                                className="rounded-xl px-8 text-zinc-600 hover:text-zinc-900"
                            >
                                {isLoading ? "Loading..." : "Load More Transactions"}
                            </Button>
                        </div>
                    )}
                </TabsContent>

                {/* TAB 2: Scheduled Payments (Real Data) */}
                <TabsContent value="scheduled" className="bg-white rounded-2xl border border-zinc-200 shadow-sm p-1 md:p-2 overflow-hidden">
                    <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow className="hover:bg-transparent">
                                    <TableHead className="w-62.5 md:w-75">Subscription / Bill</TableHead>
                                    <TableHead className="hidden md:table-cell">Wallet</TableHead>
                                    <TableHead className="hidden md:table-cell">Frequency</TableHead>
                                    <TableHead className="hidden sm:table-cell">Next Due</TableHead>
                                    <TableHead className="hidden lg:table-cell">Status</TableHead>
                                    <TableHead className="text-right">Amount</TableHead>
                                    <TableHead className="text-right"></TableHead>
                                </TableRow>
                            </TableHeader>

                            <TableBody>
                                {filteredSubscriptions.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={5} className="h-32 text-center text-zinc-500">
                                            No scheduled payments found matching "{searchTerm}"
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    filteredSubscriptions.map((sub) => {
                                        return (
                                            <TableRow key={sub._id} className="border-zinc-100 group">

                                                {/* Name & Icon */}
                                                <TableCell className="font-medium flex items-center gap-3 py-4">
                                                    <div className="px-2 py-2.5 rounded-lg bg-zinc-100 text-zinc-600">
                                                        <CalendarClock className="w-4 h-4" />
                                                    </div>
                                                    <div className='flex flex-col gap-0.5'>
                                                        <span className="truncate font-semibold max-w-37.5 md:max-w-none text-zinc-900">
                                                            {sub.name}
                                                        </span>

                                                        <Badge variant="secondary" className={`text-[10px] font-medium uppercase tracking-wider px-2 py-0.5 ${sub.dueIn <= 3 ? 'bg-red-100 text-red-700' : 'bg-zinc-200/50 text-zinc-600'}`}>
                                                            {sub.dueIn <= 1 ? 'Due Soon' : `In ${sub.dueIn} days`}
                                                        </Badge>

                                                    </div>


                                                </TableCell>


                                                {/* Wallet */}
                                                <TableCell className="py-4 hidden md:table-cell text-zinc-600">
                                                    {wallets.find(w => String(w._id) === String(sub.wallet))?.cardName || "Unknown Wallet"}
                                                </TableCell>

                                                {/* Frequency */}
                                                <TableCell className="text-zinc-500 text-sm hidden md:table-cell capitalize">
                                                    {sub.frequency}
                                                </TableCell>

                                                {/* Next Due Date */}
                                                <TableCell className="text-zinc-500 hidden sm:table-cell">
                                                    {new Date(sub.nextDueDate).toLocaleDateString('en-US', {
                                                        month: 'short',
                                                        day: 'numeric',
                                                        year: 'numeric'
                                                    })}
                                                </TableCell>

                                                {/* Status Badge (Dynamic Colors) */}
                                                <TableCell className="hidden lg:table-cell">
                                                    <Badge
                                                        variant="secondary"
                                                        className={`font-normal capitalize ${sub.status === 'active'
                                                            ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                                                            : 'bg-amber-50 text-amber-700 hover:bg-amber-100'
                                                            }`}
                                                    >
                                                        {sub.status}
                                                    </Badge>
                                                </TableCell>

                                                {/* Amount */}
                                                <TableCell className="text-right font-bold text-zinc-900">
                                                    -${(sub.amount || 0).toFixed(2)}
                                                </TableCell>
                                                {/* Action Menu (Three dots) */}
                                                <TableCell className="py-4 text-right">
                                                    <RowActions
                                                        item={sub}
                                                        onDelete={handleDelete}
                                                        UpdateComponent={EditSubscriptionModal}
                                                        editLabel="Edit Subcription"
                                                    />
                                                </TableCell>

                                            </TableRow>
                                        );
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
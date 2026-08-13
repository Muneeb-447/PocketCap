"use client"

import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { ArrowUpRight, ShoppingBag, Utensils, MonitorPlay, CalendarClock, Music, Home, Wifi, Search } from "lucide-react";
import { DashboardFilterBar } from '@/components/comp/Filter';
import { TransactionFilterBar } from '@/components/transactions/TransactionFilter';

// --- DUMMY DATA ---
const recentTransactions = [
    { id: "TRX-001", name: "Freelance Client (Web Dev)", date: "Aug 08, 2026", amount: 1250.00, type: "income", status: "Completed", icon: ArrowUpRight },
    { id: "TRX-002", name: "Whole Foods Market", date: "Aug 06, 2026", amount: 84.50, type: "expense", status: "Completed", icon: ShoppingBag },
    { id: "TRX-003", name: "Uber Eats", date: "Aug 05, 2026", amount: 32.10, type: "expense", status: "Completed", icon: Utensils },
    { id: "TRX-004", name: "Netflix Subscription", date: "Aug 02, 2026", amount: 15.99, type: "expense", status: "Completed", icon: MonitorPlay },
    { id: "TRX-005", name: "Salary Deposit", date: "Aug 01, 2026", amount: 4200.00, type: "income", status: "Completed", icon: ArrowUpRight },
];

const scheduledPayments = [
    { id: "SCH-001", name: "Spotify Premium", date: "Aug 11, 2026", amount: 10.99, type: "expense", status: "Pending", icon: Music },
    { id: "SCH-002", name: "Hostel Rent", date: "Aug 15, 2026", amount: 150.00, type: "expense", status: "Pending", icon: Home },
    { id: "SCH-003", name: "Internet Bill", date: "Aug 21, 2026", amount: 45.00, type: "expense", status: "Pending", icon: Wifi },
];

export default function TransactionsPage() {
    const [searchTerm, setSearchTerm] = useState("");

    // Dynamically filter the data based on the search bar
    const filteredRecent = recentTransactions.filter(trx =>
        trx.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const filteredScheduled = scheduledPayments.filter(pay =>
        pay.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="flex flex-col px-5 py-7 gap-8">


<TransactionFilterBar/>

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
                <TabsContent value="recent" className="bg-white rounded-2xl border border-zinc-200 shadow-sm p-1 md:p-2 overflow-hidden">
                    <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow className="hover:bg-transparent">
                                    <TableHead className="w-62.5 md:w-75">Transaction</TableHead>
                                    <TableHead className="hidden md:table-cell">ID</TableHead>
                                    <TableHead className="hidden sm:table-cell">Date</TableHead>
                                    <TableHead className="table-cell">Status</TableHead>
                                    <TableHead className="text-right">Amount</TableHead>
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
                                    filteredRecent.map((trx) => {
                                        const Icon = trx.icon;
                                        const isIncome = (trx.type === "income");
                                        return (
                                            <TableRow key={trx.id} className="border-zinc-100">
                                                <TableCell className="font-medium flex items-center gap-3">
                                                    <div className={`px-2 py-2.5 rounded-lg ${isIncome ? 'bg-emerald-50 text-emerald-600' : 'bg-zinc-100 text-zinc-600'}`}>
                                                        <Icon className="w-4 h-4" />
                                                    </div>
                                                    <span className="truncate max-w-37.5 md:max-w-none">{trx.name}</span>
                                                </TableCell>

                                                <TableCell className="text-zinc-500 text-sm font-mono hidden md:table-cell">{trx.id}</TableCell>

                                                <TableCell className="text-zinc-500 hidden sm:table-cell">{trx.date}</TableCell>

                                                <TableCell className="hidden lg:table-cell">
                                                    <Badge variant="secondary" className="bg-emerald-50 text-emerald-700 hover:bg-emerald-100 font-normal">
                                                        {trx.status}
                                                    </Badge>
                                                </TableCell>

                                                <TableCell className={`text-right font-bold ${isIncome ? "text-emerald-600" : "text-zinc-900"}`}>
                                                    {isIncome ? "+" : "-"}${trx.amount.toFixed(2)}
                                                </TableCell>

                                            </TableRow>
                                        );
                                    })
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </TabsContent>

                {/* TAB 2: Scheduled Payments */}
                <TabsContent value="scheduled" className="bg-white rounded-2xl border border-zinc-200 shadow-sm p-1 md:p-2 overflow-hidden">
                    <div className="overflow-x-auto">
                        <Table>

                            <TableHeader>
                                <TableRow className="hover:bg-transparent">
                                    <TableHead className="w-62.5 md:w-75">Subscription / Bill</TableHead>
                                    <TableHead className="hidden md:table-cell">ID</TableHead>
                                    <TableHead className="hidden sm:table-cell">Scheduled Date</TableHead>
                                    <TableHead className="hidden lg:table-cell">Status</TableHead>
                                    <TableHead className="text-right">Amount</TableHead>
                                </TableRow>
                            </TableHeader>
                            
                            <TableBody>
                                {filteredScheduled.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={5} className="h-32 text-center text-zinc-500">
                                            No scheduled payments found matching "{searchTerm}"
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    filteredScheduled.map((pay) => {
                                        const Icon = pay.icon;
                                        return (
                                            <TableRow key={pay.id} className={"border-zinc-100"}>
                                                <TableCell className="font-medium flex items-center gap-3">
                                                    <div className="px-2 py-2.5 rounded-lg bg-zinc-100 text-zinc-600">
                                                        <Icon className="w-4 h-4" />
                                                    </div>
                                                    <span className="truncate max-w-37.5 md:max-w-none">{pay.name}</span>
                                                </TableCell>

                                                <TableCell className="text-zinc-500 text-sm font-mono hidden md:table-cell">{pay.id}</TableCell>

                                                <TableCell className="text-zinc-500 hidden sm:table-cell">{pay.date}</TableCell>

                                                <TableCell className="hidden lg:table-cell">
                                                    <Badge variant="secondary" className="bg-amber-50 text-amber-700 hover:bg-amber-100 font-normal">
                                                        {pay.status}
                                                    </Badge>
                                                </TableCell>

                                                <TableCell className="text-right font-bold text-zinc-900">
                                                    -${pay.amount.toFixed(2)}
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
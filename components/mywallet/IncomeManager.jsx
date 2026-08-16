"use client"
import React from 'react'
import useFinanceStore from "@/store/useFinanceStore";
import DataLoader from "@/components/DataLoader";
import { ArrowDownRight, ArrowUpRight, MoreHorizontal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Pencil , Trash2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuGroup, // <-- 1. ADD THIS IMPORT
} from "@/components/ui/dropdown-menu";

import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { AddIncomeModal } from './AddIncomeModel';
import { Button } from '../ui/button';

const IncomeManager = () => {

  const incomeSources = useFinanceStore((state) => state.incomeSources);

    return (
        <div className="w-full mt-8 bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm">

            {/* Header Area */}
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-zinc-900">Income Sources</h3>
                {/* Moved your Modal trigger to the header! */}
                <AddIncomeModal />
            </div>

            <div className="overflow-x-auto">
                <Table>
                    <TableHeader>
                        <TableRow className="border-zinc-100 hover:bg-transparent">
                            <TableHead className="text-zinc-500 font-medium">Source</TableHead>

                            <TableHead className="text-zinc-500 font-medium text-right">Amount</TableHead>
                            <TableHead className="w-12.5"></TableHead>
                        </TableRow>
                    </TableHeader>

                    <TableBody>
                        {(incomeSources || []).length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={3} className="text-center text-zinc-500 py-8">
                                    No income sources added yet.
                                </TableCell>
                            </TableRow>
                        ) : (
                            (incomeSources || []).map((source) => (
                                <TableRow key={source._id} className="border-zinc-100 group">

                                    {/* Icon, Name & Type Badge */}
                                    <TableCell className="py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600">
                                                <ArrowUpRight className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <p className="font-medium text-zinc-900">{source.name || "Income"}</p>

                                            </div>
                                        </div>
                                    </TableCell>



                                    <TableCell className="py-4 text-right font-semibold text-emerald-600">
                                        +${(source.amount || 0).toFixed(2)}
                                    </TableCell>

                                    {/* Action Menu (Three dots) */}
                                    <TableCell className="py-4 text-right">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger >
                                                <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-400 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <MoreHorizontal className="w-4 h-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end" className="w-40 rounded-xl shadow-lg border-zinc-200">
                                               <DropdownMenuGroup>

                                                <DropdownMenuLabel className="text-xs text-zinc-500 font-normal">Actions</DropdownMenuLabel>
                                                <DropdownMenuSeparator />

                                                {/* Edit Button */}
                                                <DropdownMenuItem className="cursor-pointer flex items-center gap-2 text-zinc-700">
                                                    <Pencil className="w-4 h-4" />
                                                    <span>Edit Source</span>
                                                </DropdownMenuItem>

                                                {/* Delete Button (Styled Red for danger) */}
                                                <DropdownMenuItem
                                                    onClick={() => console.log("Delete clicked for", source._id)}
                                                    className="cursor-pointer flex items-center gap-2 text-red-600 focus:text-red-700 focus:bg-red-50"
                                                    >
                                                    <Trash2 className="w-4 h-4" />
                                                    <span>Delete</span>
                                                </DropdownMenuItem>
                                                    </DropdownMenuGroup>

                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>

                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}

export default IncomeManager

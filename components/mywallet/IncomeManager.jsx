"use client"
import React, { useState } from 'react'
import useFinanceStore from "@/store/useFinanceStore";
import DataLoader from "@/components/DataLoader";
import { formatSmartCurrency } from "@/hooks/formatSmartCurrency";
import { ArrowDownRight, ArrowUpRight, MoreHorizontal } from "lucide-react";
import RowActions from './RowActions';
import EditIncomeModal  from './EditIncomeModal';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";
import { AddIncomeModal } from './AddIncomeModel';
import { CURRENCY_SYMBOLS } from '../setting/options';
const IncomeManager = () => {
const user = useFinanceStore((state) => state.user);
  const symbol = CURRENCY_SYMBOLS[user?.currency] || "$";
    const incomeSources = useFinanceStore((state) => state.incomeSources);
    const deleteIncomeSource = useFinanceStore((state) => state.deleteIncomeSource);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState("");

    const handleDelete = async (id) => {
        setIsSubmitting(true)
        setError("")
        if (!window.confirm("Are you sure you want to delete this income source?")) {
            return;
        }
        try {
            const res = await fetch(`/api/income/${id}`, {
                method: "DELETE"
            });

            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.message || "Failed to delete");
            }

            deleteIncomeSource(id);


        } catch (err) {
            setError(err.message || "An error occurred")
        } finally {
            setIsSubmitting(false)
        }
    }


    return (
        <div className="w-full mt-8 bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm">

            {/* Header Area */}
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-zinc-900">Income Sources</h3>
                {/* Moved your Modal trigger to the header! */}
                <AddIncomeModal />
            </div>

            <div className="overflow-x-auto ">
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
                            (incomeSources || []).map((item) => (
                                <TableRow key={item._id} className="border-zinc-100 group">

                                    {/* Icon, Name & Type Badge */}
                                    <TableCell className="py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600">
                                                <ArrowUpRight className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <p className="font-medium text-zinc-900">{item.name || "Income"}</p>

                                            </div>
                                        </div>
                                    </TableCell>

                                    <TableCell className="py-4 text-right font-semibold text-emerald-600">
                                        + {formatSmartCurrency(item.amount || 0, symbol)}
                                    </TableCell>

                                    {/* Action Menu (Three dots) */}
                                    <TableCell className="py-4 text-right">
                                        <RowActions
                                            item={item}
                                            onDelete={handleDelete}
                                            UpdateComponent={EditIncomeModal}
                                            editLabel="Edit Income"
                                        />
                                    </TableCell>

                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>
        </div >
    )
}

export default IncomeManager

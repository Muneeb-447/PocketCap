"use client"
import React, { useState } from 'react'
import useFinanceStore from "@/store/useFinanceStore";
import DataLoader from "@/components/DataLoader";
import { ArrowDownRight, ArrowUpRight, MoreHorizontal } from "lucide-react";
import RowActions from './DropDown';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";
import { AddIncomeModal } from './AddIncomeModel';
import { EditIncomeModal } from './UpdateIncomeModal';
import { Button } from '../ui/button';
const IncomeManager = () => {

    const incomeSources = useFinanceStore((state) => state.incomeSources);
    const deleteIncomeSource = useFinanceStore((state) => state.deleteIncomeSource);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [editingSource, setEditingSource] = useState(null);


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
                                        <RowActions source={source} handleDelete={handleDelete} />
                                    </TableCell>

                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
                {editingSource && (
                    <EditIncomeModal
                        source={editingSource}
                        onClose={() => setEditingSource(null)}
                    />
                )}
            </div>
        </div >
    )
}

export default IncomeManager

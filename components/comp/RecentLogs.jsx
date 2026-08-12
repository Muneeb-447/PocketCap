import React from "react";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ArrowDownRight, ArrowUpRight, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";

// 1. Mock Data (Later, this comes from your MongoDB 'Transactions' collection)
const recentLogs = [
  {
    id: "tx-1",
    date: "Aug 12, 2026",
    description: "Hostel Mess Dinner",
    category: "Food",
    wallet: "Main Checking",
    amount: 15.50,
    type: "expense",
  },
  {
    id: "tx-2",
    date: "Aug 10, 2026",
    description: "Freelance Web Project",
    category: "Income",
    wallet: "Main Checking",
    amount: 450.00,
    type: "income",
  },
  {
    id: "tx-3",
    date: "Aug 09, 2026",
    description: "AWS Server Hosting",
    category: "Software",
    wallet: "Credit Card",
    amount: 12.00,
    type: "expense",
  },
  {
    id: "tx-4",
    date: "Aug 08, 2026",
    description: "Transfer to Savings",
    category: "Transfer",
    wallet: "Emergency Fund",
    amount: 100.00,
    type: "income", // Treated as an inflow to this specific wallet
  }
];

export function RecentLogs() {
  return (
    <div className="w-full mt-2 bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm">
      
      {/* Header Area */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-zinc-900">Recent Transactions</h3>
        <Button variant="outline" className="text-sm rounded-xl">View All</Button>
      </div>

      {/* 2. The Shadcn Table */}
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-zinc-100 hover:bg-transparent">
              <TableHead className="text-zinc-500 font-medium">Transaction</TableHead>
              <TableHead className="text-zinc-500 font-medium hidden md:table-cell">Wallet</TableHead>
              <TableHead className="text-zinc-500 font-medium hidden sm:table-cell">Date</TableHead>
              <TableHead className="text-zinc-500 font-medium text-right">Amount</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          
          <TableBody>
            {recentLogs.map((tx) => (
              <TableRow key={tx.id} className="border-zinc-100 group">
                
                {/* Description & Category */}
                <TableCell className="py-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${tx.type === 'expense' ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-600'}`}>
                      {tx.type === 'expense' ? <ArrowDownRight className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                    </div>
                    <div>
                      <p className="font-medium text-zinc-900">{tx.description}</p>
                      <Badge variant="secondary" className="mt-1 bg-zinc-100 text-zinc-600 hover:bg-zinc-100 font-normal text-xs">
                        {tx.category}
                      </Badge>
                    </div>
                  </div>
                </TableCell>

                {/* Wallet (Hidden on tiny mobile screens) */}
                <TableCell className="py-4 hidden md:table-cell text-zinc-600">
                  {tx.wallet}
                </TableCell>

                {/* Date (Hidden on tiny mobile screens) */}
                <TableCell className="py-4 hidden sm:table-cell text-zinc-600">
                  {tx.date}
                </TableCell>

                {/* Amount (Conditional Color Formatting) */}
                <TableCell className="py-4 text-right font-semibold">
                  <span className={tx.type === 'expense' ? 'text-zinc-900' : 'text-emerald-600'}>
                    {tx.type === 'expense' ? '-' : '+'}${tx.amount.toFixed(2)}
                  </span>
                </TableCell>

                {/* Action Menu (Three dots) */}
                <TableCell className="py-4 text-right">
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    <MoreHorizontal className="w-4 h-4" />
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
import React from "react";
import { Card } from "@/components/ui/card";
import { Wallet, CreditCard, Landmark } from "lucide-react";
import { cn } from "@/lib/utils";
import { AddExpenseModal } from "@/components/comp/AddExpense";
import { AddIncomeModal } from "@/components/comp/AddIncomeModel";
import { TransferModal } from "@/components/comp/TransferModel";
import { RecentLogs } from "@/components/comp/RecentLogs";
// 1. Mock Data (Later, this comes from your MongoDB 'Wallets' collection)
const wallets = [
  {
    id: 1,
    name: "Main Checking",
    balance: "$4,250.00",
    type: "Bank",
    color: "bg-gradient-to-br from-zinc-900 to-zinc-700", // Sleek dark card
    icon: Landmark,
  },
  {
    id: 2,
    name: "Emergency Fund",
    balance: "$12,000.00",
    type: "Savings",
    color: "bg-gradient-to-br from-emerald-600 to-emerald-400", // Emerald green
    icon: Wallet,
  },
  {
    id: 3,
    name: "Credit Card",
    balance: "$840.50",
    type: "Credit",
    color: "bg-gradient-to-br from-blue-600 to-blue-400", // Sapphire blue
    icon: CreditCard,
  }
];

export default function WalletDashboard() {
  return (
    <div className="w-full max-w-5xl mx-auto py-8">
      <h2 className="text-2xl font-semibold text-zinc-900 mb-6">My Wallets</h2>

      {/* 2. The Horizontal Scroll Container */}
      <div className="flex gap-4 overflow-x-auto pb-6 snap-x hide-scrollbar">
        
        {wallets.map((wallet) => {
          const Icon = wallet.icon;
          return (
            // 3. The Physical Card Styling
            <Card
              key={wallet.id}
              className={cn(
                "min-w-[320px] h-48 rounded-2xl border-0 shadow-md text-white flex flex-col justify-between p-6 snap-center shrink-0 transition-transform hover:-translate-y-1",
                wallet.color
              )}
            >
              {/* Top Row: Icon and Type */}
              <div className="flex justify-between items-start">
                <div className="p-2 bg-white/20 rounded-xl backdrop-blur-md">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <span className="text-sm font-medium tracking-wider opacity-80 uppercase">
                  {wallet.type}
                </span>
              </div>

              {/* Bottom Row: Name and Balance */}
              <div>
                <p className="text-sm opacity-80 mb-1">{wallet.name}</p>
                <h3 className="text-3xl font-bold tracking-tight">{wallet.balance}</h3>
              </div>
            </Card>
          );
        })}


      </div>

     {/* Quick Actions Row */}
<div className="flex flex-wrap gap-4 mt-8 mb-12">
  <AddExpenseModal />
  <AddIncomeModal />
  <TransferModal />
</div>

<RecentLogs />
    </div>
  );
}
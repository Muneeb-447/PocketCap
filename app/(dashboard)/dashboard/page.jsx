import React from 'react';
import { Wallet, TrendingUp, PiggyBank } from 'lucide-react';

export default function DashboardPage() {
    return (
        // The Master Canvas Wrapper
        <div className="flex flex-col gap-8">
            
            {/* Page Header (Optional, but looks premium) */}
            <div>
                <h1 className="text-2xl font-bold text-zinc-900">Dashboard Overview</h1>
                <p className="text-sm text-zinc-500 mt-1">Track your finances and recent activity.</p>
            </div>

            {/* ROW 1: The KPI Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Card 1: Total Balance (Dark Theme) */}
                <div className="bg-zinc-900 text-white rounded-2xl p-6 shadow-sm border border-zinc-800">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-sm font-medium text-zinc-400">Total Balance</h2>
                        <div className="p-2 bg-zinc-800 rounded-lg">
                            <Wallet className="w-5 h-5 text-emerald-400" />
                        </div>
                    </div>
                    <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-bold">$12,450.00</span>
                    </div>
                    <div className="mt-4 text-sm text-emerald-400 flex items-center gap-1">
                        <TrendingUp className="w-4 h-4" />
                        <span>+2.5% from last month</span>
                    </div>
                </div>

                {/* Card 2: Total Spending (Light Theme) */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-zinc-200">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-sm font-medium text-zinc-500">Total Spending</h2>
                        <div className="p-2 bg-red-50 rounded-lg">
                            <TrendingUp className="w-5 h-5 text-red-500 rotate-180" />
                        </div>
                    </div>
                    <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-bold text-zinc-900">$3,210.50</span>
                    </div>
                    <div className="mt-4 text-sm text-zinc-500">
                        <span>Across 14 transactions</span>
                    </div>
                </div>

                {/* Card 3: Total Saved (Light Theme) */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-zinc-200">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-sm font-medium text-zinc-500">Total Saved</h2>
                        <div className="p-2 bg-emerald-50 rounded-lg">
                            <PiggyBank className="w-5 h-5 text-emerald-600" />
                        </div>
                    </div>
                    <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-bold text-zinc-900">$850.00</span>
                    </div>
                    <div className="mt-4 text-sm text-zinc-500">
                        <span>Towards 2 active goals</span>
                    </div>
                </div>

            </div>
            
            {/* Rows 2 & 3 will go down here later! */}

        </div>
    );
}
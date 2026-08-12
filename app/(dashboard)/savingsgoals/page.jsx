"use client";
import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Laptop, Plane, Home, Plus, TrendingUp, AlertCircle } from "lucide-react";
import AddGoalModal from "@/components/savings/AddGoalModel";
import CashFlowChart from "@/components/savings/CashFlowChart";

// 1. Mock Data (Later fetched from your MongoDB 'Goals' collection)
const initialGoals = [
  {
    id: "g1",
    name: "MacBook Pro",
    targetAmount: 2400,
    currentAmount: 1800,
    icon: Laptop,
    dueDate: "Oct 15, 2026",
    status: "on-track",
  },
  {
    id: "g2",
    name: "Bali Vacation",
    targetAmount: 3500,
    currentAmount: 850,
    icon: Plane,
    dueDate: "Dec 01, 2026",
    status: "behind",
  },
  {
    id: "g3",
    name: "House Deposit",
    targetAmount: 20000,
    currentAmount: 4500,
    icon: Home,
    dueDate: "Jan 01, 2028",
    status: "on-track",
  }
];

export default function SavingsDashboard() {
  const [goals, setGoals] = useState(initialGoals);

  return (
    <div className="w-full max-w-5xl mx-auto py-8">
      
      {/* Header Row with our AddGoalModal */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-semibold text-zinc-900">Savings Goals</h2>
          <p className="text-sm text-zinc-500 mt-1">Track your progress toward your financial targets.</p>
        </div>
        <AddGoalModal />
      </div>

      {/* 2. The Goal Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {goals.map((goal) => {
          const Icon = goal.icon;
          // The Math Engine: Calculate percentage and remaining amount
          const progressPercentage = Math.min(Math.round((goal.currentAmount / goal.targetAmount) * 100), 100);
          const amountRemaining = goal.targetAmount - goal.currentAmount;

          return (
            <Card key={goal.id} className="border-zinc-200 shadow-sm rounded-2xl overflow-hidden hover:shadow-md transition-shadow group">
              <CardContent className="p-6">
                
                {/* Top Row: Icon and Status Badge */}
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-emerald-50 rounded-xl">
                    <Icon className="w-6 h-6 text-emerald-600" />
                  </div>
                  <Badge 
                    variant="secondary" 
                    className={`text-[10px] uppercase tracking-wider font-semibold ${
                      goal.status === 'on-track' 
                        ? 'bg-emerald-100 text-emerald-700' 
                        : 'bg-amber-100 text-amber-700'
                    }`}
                  >
                    {goal.status === 'on-track' ? (
                      <span className="flex items-center gap-1"><TrendingUp className="w-3 h-3"/> On Track</span>
                    ) : (
                      <span className="flex items-center gap-1"><AlertCircle className="w-3 h-3"/> Behind</span>
                    )}
                  </Badge>
                </div>

                {/* Middle Row: Name and Math */}
                <div className="mb-4">
                  <h3 className="text-lg font-bold text-zinc-900">{goal.name}</h3>
                  <div className="flex items-end justify-between mt-2">
                    <div>
                      <span className="text-2xl font-bold text-zinc-900">${goal.currentAmount.toLocaleString()}</span>
                      <span className="text-sm text-zinc-500 font-medium"> / ${goal.targetAmount.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                {/* The Shadcn Progress Bar */}
                <div className="space-y-2 mb-6">
                  <div className="flex justify-between text-xs font-semibold text-zinc-600">
                    <span>{progressPercentage}% Completed</span>
                    <span>${amountRemaining.toLocaleString()} to go</span>
                  </div>
                  {/* Tailwind trick to override default Shadcn color to Emerald */}
                  <Progress 
                    value={progressPercentage} 
                    className="h-2.5 bg-zinc-100 [&>div]:bg-emerald-500" 
                  />
                </div>

                {/* Bottom Row: The Action Button */}
                <Button className="w-full bg-zinc-50 hover:bg-zinc-100 text-zinc-900 border border-zinc-200 shadow-sm rounded-xl py-5 transition-all group-hover:border-emerald-200 group-hover:bg-emerald-50 group-hover:text-emerald-700">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Funds
                </Button>

              </CardContent>
            </Card>
          );
        })}
        
      </div>
      <CashFlowChart />
    </div>
  );
}
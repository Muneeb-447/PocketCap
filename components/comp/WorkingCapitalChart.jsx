"use client"
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";


const WorkingCapitalChart = () => {

    const chartData = [
  { month: "Jan", money: 2400 },
  { month: "Feb", money: 3200 },
  { month: "Mar", money: 2800 },
  { month: "Apr", money: 4600 },
  { month: "May", money: 5200 },
  { month: "Jun", money: 6100 },
];

const chartConfig = {
  money: {
    label: "Working Capital",
    color: "#059669", // This is the hex code for Tailwind's emerald-600!
  },
};

  return (
    <div className="flex flex-col gap-4 w-full h-full p-6 bg-white rounded-2xl border border-zinc-200 shadow-sm">
        <div>
            <h3 className="text-lg font-bold text-zinc-900">Working Capital</h3>
            <p className="text-sm text-zinc-500">Your liquid assets over the last 6 months</p>
        </div>
        
        <div className="flex-1 min-h-75">
            {/* 1. The Shadcn Wrapper */}
            <ChartContainer config={chartConfig} className="w-full h-full">
                
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
                  
                  {/* The SVG Gradient Definition for the Emerald fade effect */}
                  <defs>
                    <linearGradient id="fillMoney" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="10%" stopColor="var(--color-money)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="var(--color-money)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  
                  {/* Subtle horizontal grid lines */}
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e4e4e7" />
                  
                  {/* The X and Y Axes */}
                  <XAxis 
                    dataKey="month" 
                    tickLine={false} 
                    axisLine={false} 
                    tickMargin={2} 
                    stroke="#a1a1aa" 
                    fontSize={12} 
                  />
                  <YAxis 
                    tickLine={false} 
                    axisLine={false} 
                    tickMargin={12} 
                    stroke="#a1a1aa" 
                    fontSize={12} 
                    tickFormatter={(value) => `$${value}`}
                  />
                  
                  {/* The Hover Tooltip */}
                  <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                  
                  {/* The actual line and gradient fill mapping to 'money' */}
                  <Area 
                    type="monotone" 
                    dataKey="money" 
                    stroke="var(--color-money)" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#fillMoney)" 
                  />
                  
                </AreaChart>
              </ResponsiveContainer>
               
                  
               
            </ChartContainer>
        </div>
    </div>
  );
}

export default WorkingCapitalChart

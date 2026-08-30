import React from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { CalendarClock, Music, Home, MonitorPlay, Wifi } from "lucide-react";
import { formatSmartCurrency } from '@/hooks/formatSmartCurrency';

// 1. Upgraded to 4 data points to fill the space better
const upcoming = [
  {
    id: 1,
    name: "Spotify Premium",
    date: "Tomorrow",
    amount: 10.99,
    icon: Music,
    color: "bg-emerald-100 text-emerald-600",
  },
  {
    id: 2,
    name: "Hostel Rent",
    date: "Aug 15, 2026",
    amount: 150.00,
    icon: Home,
    color: "bg-blue-100 text-blue-600",
  },
  {
    id: 3,
    name: "Netflix Subscription",
    date: "Aug 18, 2026",
    amount: 15.99,
    icon: MonitorPlay,
    color: "bg-red-100 text-red-600",
  },
  {
    id: 4,
    name: "Internet Bill",
    date: "Aug 21, 2026",
    amount: 45.00,
    icon: Wifi,
    color: "bg-zinc-100 text-zinc-600",
  }
];

export default function UpcomingTransfers() {
  return (
    <Card className="flex flex-col h-full border-zinc-200 shadow-sm rounded-2xl">
      
      {/* 2. Upgraded Header: Added flex-row layout and the View All button */}
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <CardTitle className="text-lg font-bold text-zinc-900 flex items-center gap-2">
          <CalendarClock className="w-5 h-5 text-zinc-400" />
          Upcoming
        </CardTitle>
        <Button variant="ghost" className="text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50">
          <Link href="/dashboard/upcoming">View All</Link>
        </Button>
      </CardHeader>
      
      <CardContent className="flex flex-col gap-4">
        {upcoming.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.id} className="flex items-center justify-between p-3 rounded-xl border border-zinc-100 bg-zinc-50/50">
              
              <div className="flex items-center gap-3">
                <Avatar className="h-9 w-9 flex items-center justify-center">
                  <AvatarFallback className={item.color}>
                    <Icon className="h-4 w-4" />
                  </AvatarFallback>
                </Avatar>
                
                <div>
                  <p className="text-sm font-semibold text-zinc-900">{item.name}</p>
                  <p className="text-xs text-zinc-500">{item.date}</p>
                </div>
              </div>

              <div className="text-sm font-bold text-zinc-900">
               
                {formatSmartCurrency(item.amount, symbol)}
              </div>
              
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
"use client";
import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogFooter
} from "@/components/ui/dialog";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { CalendarClock, CheckCircle2, CreditCard, Plus } from "lucide-react";

// Mock Data
const initialBills = [
  { id: "bill-1", name: "Apartment Rent", amount: 1200.00, daysUntilDue: 3, wallet: "Main Checking" },
  { id: "bill-2", name: "Netflix Premium", amount: 15.99, daysUntilDue: 6, wallet: "Credit Card" },
];

export default function UpcomingBills() {
  const [bills, setBills] = useState(initialBills);

  const handleMarkAsPaid = (billId) => {
    setBills(bills.filter(bill => bill.id !== billId));
  };

  return (
    <Card className="w-full max-w-xl border-zinc-200 shadow-sm rounded-2xl">
      <CardHeader className="pb-4 border-b border-zinc-100 flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-bold flex items-center gap-2 text-zinc-900">
          <CalendarClock className="w-5 h-5 text-blue-500" />
          Upcoming Bills
        </CardTitle>
        
        {/* THE NEW ADD BUTTON & MODAL */}
        <Dialog>
          <DialogTrigger asChild>
            <Button size="sm" className="bg-zinc-900 hover:bg-zinc-800 text-white rounded-xl h-8 px-3 flex items-center gap-1 shadow-sm">
              <Plus className="w-4 h-4" />
              <span className="text-xs font-medium">New</span>
            </Button>
          </DialogTrigger>
          
          <DialogContent className="sm:max-w-[425px] rounded-2xl border-zinc-200 shadow-xl">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold flex items-center gap-2">
                <CalendarClock className="w-5 h-5 text-blue-500" />
                Add Subscription / Bill
              </DialogTitle>
            </DialogHeader>

            <div className="grid gap-5 py-4">
              <div className="grid gap-2">
                <Label className="text-zinc-700 font-medium">Bill Name</Label>
                <Input placeholder="e.g., Spotify, Electricity" className="py-5 border-zinc-200 rounded-xl" />
              </div>

              <div className="grid gap-2">
                <Label className="text-zinc-700 font-medium">Amount</Label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 font-medium">$</span>
                  <Input type="number" placeholder="0.00" className="pl-8 py-5 border-zinc-200 rounded-xl" />
                </div>
              </div>

              {/* The Subscription Engine: Recurrence */}
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label className="text-zinc-700 font-medium">Repeats</Label>
                  <Select defaultValue="monthly">
                    <SelectTrigger className="w-full py-5 rounded-xl border-zinc-200">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl shadow-md">
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="yearly">Yearly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid gap-2">
                  <Label className="text-zinc-700 font-medium">Next Due Date</Label>
                  {/* Using standard HTML date picker for simplicity */}
                  <Input type="date" className="py-5 border-zinc-200 rounded-xl text-zinc-600 block w-full" />
                </div>
              </div>
            </div>

            <DialogFooter>
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-6 text-base font-medium">
                Save Bill
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardHeader>
      
      {/* ... The rest of the CardContent mapping over the bills stays exactly the same ... */}
      <CardContent className="pt-4 grid gap-4">
        {bills.map((bill) => (
          <div key={bill.id} className="flex items-center justify-between p-4 rounded-xl border border-zinc-100 bg-zinc-50/50 transition-all hover:bg-zinc-50 hover:border-zinc-200 group">
            {/* Left Side: Details & Urgency */}
            <div className="flex gap-4 items-center">
              <div className="bg-white p-2.5 rounded-lg border border-zinc-200 shadow-sm">
                <CreditCard className="w-4 h-4 text-zinc-400" />
              </div>
              <div>
                <p className="font-semibold text-zinc-900 text-sm">{bill.name}</p>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant="secondary" className={`text-[10px] font-medium uppercase tracking-wider px-2 py-0.5 ${bill.daysUntilDue <= 3 ? 'bg-red-100 text-red-700' : 'bg-zinc-200/50 text-zinc-600'}`}>
                    {bill.daysUntilDue <= 3 ? 'Due Soon' : `In ${bill.daysUntilDue} days`}
                  </Badge>
                  <span className="text-xs text-zinc-500 font-medium">via {bill.wallet}</span>
                </div>
              </div>
            </div>

            {/* Right Side: Amount & Action */}
            <div className="flex items-center gap-4">
              <span className="font-bold text-zinc-900">${bill.amount.toFixed(2)}</span>
              <Button onClick={() => handleMarkAsPaid(bill.id)} variant="ghost" size="icon" className="text-emerald-600 opacity-0 group-hover:opacity-100 hover:bg-emerald-50 hover:text-emerald-700 transition-all rounded-full h-8 w-8">
                <CheckCircle2 className="w-5 h-5" />
              </Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
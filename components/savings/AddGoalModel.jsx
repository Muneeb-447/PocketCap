"use client";
import React, { useState } from "react";
import { format } from "date-fns";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogFooter
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { 
  Popover, 
  PopoverContent, 
  PopoverTrigger 
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { Target, Calendar as CalendarIcon, Plus, Plane, Laptop, Home, Car } from "lucide-react";

export default function AddGoalModal() {
  const [goalName, setGoalName] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState();
  const [icon, setIcon] = useState("");

  return (
    <Dialog>
      {/* 1. The Trigger Button - Now Emerald */}
      <DialogTrigger asChild>
        <Button className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl flex items-center gap-2 px-6 py-6 shadow-sm transition-all hover:shadow-md">
          <Plus className="w-5 h-5" />
          <span className="font-medium text-base">New Goal</span>
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[425px] rounded-2xl border-zinc-200 shadow-xl">
        <DialogHeader>
          {/* Target Icon - Now Emerald */}
          <DialogTitle className="text-xl font-bold flex items-center gap-2">
            <Target className="w-5 h-5 text-emerald-600" />
            Create Savings Goal
          </DialogTitle>
        </DialogHeader>

        <div className="grid gap-5 py-4">
          
          <div className="grid gap-2">
            <Label htmlFor="goal-name" className="text-zinc-700 font-medium">
              What are you saving for?
            </Label>
            {/* Focus Ring - Now Emerald */}
            <Input
              id="goal-name"
              placeholder="e.g., MacBook Pro, Bali Vacation"
              value={goalName}
              onChange={(e) => setGoalName(e.target.value)}
              className="py-5 border-zinc-200 focus-visible:ring-emerald-600 focus-visible:ring-2 rounded-xl"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label className="text-zinc-700 font-medium">Target Amount</Label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 font-medium">$</span>
                <Input
                  type="number"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="pl-8 py-5 border-zinc-200 focus-visible:ring-emerald-600 rounded-xl [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none font-semibold"
                />
              </div>
            </div>

            <div className="grid gap-2">
              <Label className="text-zinc-700 font-medium">Category Icon</Label>
              <Select value={icon} onValueChange={setIcon}>
                {/* Focus Ring - Now Emerald */}
                <SelectTrigger className="w-full py-5 rounded-xl border-zinc-200 focus:ring-emerald-600">
                  <SelectValue placeholder="Select icon" />
                </SelectTrigger>
                <SelectContent className="rounded-xl border-zinc-200 shadow-md">
                  <SelectItem value="laptop">💻 Tech / Gadgets</SelectItem>
                  <SelectItem value="plane">✈️ Travel</SelectItem>
                  <SelectItem value="home">🏠 Real Estate</SelectItem>
                  <SelectItem value="car">🚗 Vehicle</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid gap-2">
            <Label className="text-zinc-700 font-medium">Target Date</Label>
            <Popover>
              <PopoverTrigger asChild>
                {/* Focus Ring - Now Emerald */}
                <Button
                  variant={"outline"}
                  className={cn(
                    "w-full py-5 rounded-xl border-zinc-200 justify-start text-left font-normal focus-visible:ring-emerald-600",
                    !date && "text-zinc-500"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, "PPP") : <span>Pick a deadline</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0 rounded-xl border-zinc-100 shadow-lg" align="start">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  initialFocus
                  className="rounded-xl"
                />
              </PopoverContent>
            </Popover>
          </div>

        </div>

        <DialogFooter>
          <Button className="w-full bg-zinc-900 hover:bg-zinc-800 text-white rounded-xl py-6 text-base font-medium">
            Start Saving
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
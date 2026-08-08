import React from 'react';
import Link from 'next/link';
import { Search, Bell, Menu, LayoutDashboard, ArrowRightLeft, Target, Settings } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";


export function Navbar() {
    // We bring the nav items in here so the mobile sheet can render them
    const navItems = [
        { name: 'Overview', href: '/dashboard', icon: LayoutDashboard, current: true },
        { name: 'Transactions', href: '/dashboard/transactions', icon: ArrowRightLeft, current: false },
        { name: 'Savings Goals', href: '/dashboard/goals', icon: Target, current: false },
        { name: 'Settings', href: '/dashboard/settings', icon: Settings, current: false },
    ];

    return (
        <nav className=' flex h-16 w-full text-zinc-900 items-center justify-between border-b border-zinc-200 bg-white px-6'>

            {/* Left Part  */}
            <div className="flex items-center gap-4">
                {/* Mobile Hamburger Button */}
                <Sheet>
                    {/* FUNCTIONAL: Do not change this render prop structure */}
                    <SheetTrigger render={<Button variant="ghost" size="icon" className="md:hidden" />}>
                        <Menu className="h-5 w-5" />
                    </SheetTrigger>
                    <SheetContent side="left" >
                        <SheetHeader className="mb-6 text-left">
                            <SheetTitle className="text-emerald-600 font-bold text-xl">FinTrack</SheetTitle>
                        </SheetHeader>

                        {/* Mobile Links */}
                        <div className="flex flex-col gap-4">
                            {navItems.map((item) => {
                                const Icon = item.icon;
                                return (
                                    // UI Change: text-slate-600 -> text-zinc-600
                                    <Button key={item.name} variant="ghost" className="justify-start gap-3 text-zinc-600" >
                                        <Link href={item.href} className='flex items-center gap-3'>
                                            {/* UI Change: text-slate-400 -> text-zinc-400 */}
                                            <Icon className="h-5 w-5 text-zinc-400" />
                                            {item.label}
                                        </Link>
                                    </Button>
                                )
                            })}
                        </div>
                    </SheetContent>
                </Sheet>

                <div className="font-bold text-xl text-emerald-600 tracking-tight ">FinTrack</div>
            </div>


            <div className="relative w-full max-w-md">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                <Input
                    type="text"
                    placeholder="Search transactions..."
                    className="pl-9 bg-zinc-50 border-zinc-200 focus-visible:ring-offset-0 focus-visible:ring-2 outline-none focus-visible:ring-emerald-600 rounded-xl h-10"
                />
            </div>

            <div className='flex gap-5 items-center justify-center'>
                    
                    <div>

                <button   className="relative  text-zinc-500 hover:text-zinc-900 transition-colors ">
                <Bell className='h-5 w-5' />
                <span className='absolute -top-0.5 -right-0.5 w-2 h-2 bg-red-500 rounded-full border border-white'></span>
                </button>
                    </div>
           
                <Avatar className="h-10 w-10 border border-zinc-200">
      
      {/* 1. It tries to load this first */}
     <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" /> 
      
      <AvatarFallback className="bg-emerald-100 text-emerald-700 font-bold">
        MR
      </AvatarFallback> 
      
    </Avatar>
            </div>

        </nav>
    );
}
export default Navbar
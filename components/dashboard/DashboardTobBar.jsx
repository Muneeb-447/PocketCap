"use client"
import React, { useState } from 'react';
import Link from 'next/link';
import { Search, Bell, Menu } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { usePathname } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import SidebarNavigation from '../comp/SidebarNavigation';



export function Navbar() {

    // The Title Dictionary: Just map your exact hrefs to the titles!
    const pageTitles = {
        '/dashboard': 'Overview',
        '/transaction': 'Transactions',
        '/goals': 'Savings Goals',     // Update these to match whatever your hrefs are!
        '/settings': 'Settings',
        '/mywallet': 'My Wallet',
    };

    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();
    const currentPage = pageTitles[pathname] || 'Overview'
    return (
        <nav className=' flex h-16 w-full text-zinc-900 items-center justify-between border-b border-zinc-200 bg-white px-6'>

            {/* Left Part  */}

            <div className="md:hidden flex items-center gap-4">
                {/* Mobile Hamburger Button */}
                <Sheet open={isOpen} onOpenChange={setIsOpen}>
                    {/* FUNCTIONAL: Do not change this render prop structure */}
                    <SheetTrigger render={<Button variant="ghost" size="icon" className="md:hidden" />}>
                        <Menu className="h-5 w-5" />
                    </SheetTrigger>
                    <SheetContent side="left" >
                        <SheetHeader className="mb-6 text-left">
                            <SheetTitle className="text-emerald-600 font-bold text-xl">FinTrack</SheetTitle>
                        </SheetHeader>
        {/* Links for navigation */}
                        <SidebarNavigation onItemClick={() => setIsOpen(false)} />

                    </SheetContent>
                </Sheet>


                <div className="px-2 ">
                <Link href="/" className="inline-block  text-xl font-bold text-emerald-600 tracking-tight ">
                    FinTrack
                </Link>

            </div>
            </div>

<div className="text-2xl font-semibold tracking-tight text-zinc-800">
    {currentPage}
</div>

            <div className="relative w-full max-w-md">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                <Input
                    type="text"
                    placeholder="Search transactions..."
                    className="pl-9 bg-zinc-50 border-zinc-300 focus-visible:ring-offset-0 focus-visible:ring-2 outline-none focus-visible:ring-emerald-600 rounded-xl h-10"
                />
            </div>

            <div className='flex gap-5 items-center justify-center'>

                <div>

                    <button className="relative  text-zinc-500 hover:text-zinc-900 transition-colors ">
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
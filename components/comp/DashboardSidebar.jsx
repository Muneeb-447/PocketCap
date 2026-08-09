"use client"

import React, { useState } from 'react'
import { usePathname } from 'next/navigation'; // 1. Import the URL hook

import Link from 'next/link';
import {
    LayoutDashboard,
    ArrowRightLeft,
    Target,
    Settings,
    Bell,
    Search,
    Menu,
    LogOut
} from "lucide-react";
import { Button } from '../ui/button';
import { Wallet } from "lucide-react";
const DashboardSidebar = () => {

const pathname = usePathname(); // 2. Grab the current URL
    const sideItems = [
        { name: 'Overview', href: '/dashboard', icon: LayoutDashboard },
        { name: 'Transactions', href: '/dashboard/#', icon: ArrowRightLeft},
        { name: 'Savings Goals', href: '/dashboard/#', icon: Target},
        { name: 'Settings', href: '/dashboard/#', icon: Settings },
        { name: 'My Wallet', href: '/dashboard/#', icon: Wallet},
    ];

    // const handleSideClick = (name) => {
    //     setSideItems(sideItems.map((i) => i.name === name ? { ...i, current: true } : { ...i, current: false }));
    // };

    return (
        <aside className=' hidden md:flex md:flex-col flex-1 max-w-64 p-4 bg-zinc-50 w-full border-r border-zinc-300'>
            

            <div className='py-6'>
                <div className="flex flex-col  ">
                    {sideItems.map((item) => {
                        const Icon = item.icon;
                const isActive = pathname === item.href;

                        return (
                            
                            <Button key={item.name} variant="ghost" className={`justify-start  text-zinc-600  group py-6 px-4 rounded-lg ${isActive? "bg-emerald-400 hover:bg-emerald-400 text-zinc-900" : "hover:bg-zinc-200"}`}
                             >

                                <Link href={item.href} className='flex items-center gap-3 group-hover:text-zinc-800 '>
                                   
                                    <Icon className={`h-5 w-5  group-hover:text-zinc-800 ${(!isActive)&& "text-zinc-400"} `} strokeWidth={2.5}/>
                                    {item.name}

                                </Link>

                            </Button>
                        )
                    })}
                </div>
            </div>


        </aside>
    )
}

export default DashboardSidebar

"use client"
import React from 'react'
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

const SidebarNavigation = ({onItemClick}) => {

    const pathname = usePathname(); // 2. Grab the current URL
        const sideItems = [
            { name: 'Overview', href: '/dashboard', icon: LayoutDashboard },
            { name: 'Transactions', href: '/transaction', icon: ArrowRightLeft},
            { name: 'Savings Goals', href: '/savingsgoals', icon: Target},
            { name: 'Settings', href: '/settings', icon: Settings },
            { name: 'My Wallet', href: '/mywallet', icon: Wallet},
        ];

        
    
  return (
    <div className=''>
                <div className="flex flex-col  ">
                    {sideItems.map((item) => {
                        const Icon = item.icon;
                const isActive = pathname === item.href;

                        return (
                            
                            <Button key={item.name} variant="ghost" className={`justify-start  text-zinc-600  group h-11 w-full px-0 rounded-lg ${isActive? "bg-emerald-400 hover:bg-emerald-400 text-zinc-900" : "hover:bg-zinc-200"}`}
                         >

                                <Link href={item.href} className='flex h-11 w-full px-3  items-center gap-3 group-hover:text-zinc-800 '
                                onClick={onItemClick}>
                                   
                                    <Icon className={`h-5 w-5  group-hover:text-zinc-800 ${(!isActive)&& "text-zinc-400"} `} strokeWidth={2.5}/>
                                    {item.name}

                                </Link>

                            </Button>
                        )
                    })}
                </div>
            </div>
  )
}

export default SidebarNavigation

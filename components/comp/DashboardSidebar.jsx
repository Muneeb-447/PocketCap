"use client"

import React, { useState } from 'react'
import { usePathname } from 'next/navigation'; // 1. Import the URL hook
import SidebarNavigation from './SidebarNavigation';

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
        { name: 'Transactions', href: '/dashboard/#', icon: ArrowRightLeft },
        { name: 'Savings Goals', href: '/dashboard/#', icon: Target },
        { name: 'Settings', href: '/dashboard/#', icon: Settings },
        { name: 'My Wallet', href: '/dashboard/#', icon: Wallet },
    ];



    return (
        <aside className=' hidden md:flex md:flex-col flex-1 max-w-64 p-4 bg-zinc-50 w-full border-r border-zinc-300'>

            <div className="font-bold px-4 pt-2 pb-6 text-xl text-emerald-600 tracking-tight">
                FinTrack
            </div>

            <div>

                <SidebarNavigation />
            </div>



        </aside>
    )
}

export default DashboardSidebar

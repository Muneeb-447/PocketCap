"use client";

import React, { useState } from 'react';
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
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function DashboardLayout({ children }) {
    // We will use this later for the mobile menu drawer
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Sidebar Navigation Links
    const navItems = [
        { name: 'Overview', href: '/dashboard', icon: LayoutDashboard, current: true },
        { name: 'Transactions', href: '/dashboard/transactions', icon: ArrowRightLeft, current: false },
        { name: 'Savings Goals', href: '/dashboard/goals', icon: Target, current: false },
        { name: 'Settings', href: '/dashboard/settings', icon: Settings, current: false },
    ];

    return (
        // The App Shell Wrapper: Prevents the whole page from bouncing/scrolling
        <div className="flex flex-1 bg-zinc-50 overflow-hidden text-zinc-900">
            
         </div >
    );
}
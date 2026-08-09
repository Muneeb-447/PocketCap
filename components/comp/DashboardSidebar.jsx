import React from 'react'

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

const DashboardSidebar = () => {
    const navItems = [
        { name: 'Overview', href: '/dashboard', icon: LayoutDashboard, current: true },
        { name: 'Transactions', href: '/dashboard/transactions', icon: ArrowRightLeft, current: false },
        { name: 'Savings Goals', href: '/dashboard/goals', icon: Target, current: false },
        { name: 'Settings', href: '/dashboard/settings', icon: Settings, current: false },
    ];
  return (
    <div className='flex-1 max-w-64 w-full border-r border-zinc-600'>
      iiii
    </div>
  )
}

export default DashboardSidebar

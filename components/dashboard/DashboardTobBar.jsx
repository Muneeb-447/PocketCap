"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import {
    Bell,
    Menu,
    Settings,
    Wallet,
    LogOut
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
    Sheet,
    SheetContent,
    SheetTrigger,
    SheetHeader,
    SheetTitle
} from "@/components/ui/sheet";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import SidebarNavigation from "../comp/SidebarNavigation";
import DataLoader from "../DataLoader";
import useFinanceStore from "@/store/useFinanceStore";

function getInitials(name = "") {
    if (!name || typeof name !== "string") return "U";
    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) {
        return parts[0].substring(0, 2).toUpperCase();
    }
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function Navbar() {
    const { data: session, status } = useSession();
    const [isOpen, setIsOpen] = useState(false);
    const user = useFinanceStore(state => state.user)
    const pathname = usePathname();

    console.log(session)

    // Dynamic Route Title Matching
    const getPageTitle = (path) => {
        if (path.startsWith("/transaction")) return "Transactions";
        if (path.startsWith("/savingsgoals")) return "Savings Goals";
        if (path.startsWith("/settings")) return "Settings";
        if (path.startsWith("/mywallet")) return "My Wallet";
        if (path.startsWith("/dashboard")) return "Overview";
        return "Overview";
    };
// user.firstName ||
    const currentPage = getPageTitle(pathname);
    const userName = session?.user?.name || user?.firstName ||  "User";
    const userEmail = session?.user?.email || "";
    const userImage = session?.user?.image || "";
    const userInitials = getInitials(userName);
    console.log(user?.firstName)

    const handleSignOut = async () => {
        await signOut({ redirectTo: "/login", callbackUrl: "/login" });
    };

    return (
        <nav className="flex h-15 w-full text-zinc-900 items-center justify-between border-b border-zinc-200 bg-white px-3 sm:px-6 sticky top-0 z-30">
            <DataLoader />
            {/* Left Section: Mobile Drawer & Page Title */}
            <div className="flex items-center gap-2 sm:gap-4">
                <div className="md:hidden flex items-center gap-1 sm:gap-2">
                    <Sheet open={isOpen} onOpenChange={setIsOpen}>
                        <SheetTrigger className="h-9 w-9 inline-flex items-center justify-center rounded-md text-zinc-700 hover:text-zinc-900 hover:bg-zinc-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600">
                            <Menu className="h-5 w-5" />
                        </SheetTrigger>

                        <SheetContent side="left" className="w-72 p-5">
                            <SheetHeader className=" text-left">
                                <SheetTitle className="text-emerald-600 px-0 font-bold text-xl">PocketCap</SheetTitle>
                            </SheetHeader>
                            <SidebarNavigation onItemClick={() => setIsOpen(false)} />
                        </SheetContent>
                        
                    </Sheet>

                    <Link href="/dashboard" className="inline-block text-lg sm:text-xl font-bold text-emerald-600 tracking-tight pl-1">
                        PocketCap
                    </Link>
                </div>

                <div className="hidden md:block text-xl lg:text-2xl font-semibold tracking-tight text-zinc-800">
                    {currentPage}
                </div>
            </div>

            {/* Right Section: Notifications & User Profile */}
            <div className="flex gap-3 sm:gap-5 items-center justify-center shrink-0">
                <div>
                    <button
                        type="button"
                        aria-label="Notifications"
                        className="relative p-1.5 sm:p-2 text-zinc-500 hover:text-zinc-900 transition-colors rounded-lg hover:bg-zinc-100"
                    >
                        <Bell className="h-5 w-5" />
                        <span className="absolute top-1 right-1 sm:top-1.5 sm:right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white" />
                    </button>
                </div>

                {/* User Profile Dropdown or Session Loading Skeleton */}
                {status === "loading" ? (
                    <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-zinc-200 animate-pulse border border-zinc-200" />
                ) : (
                    <DropdownMenu>
                        <DropdownMenuTrigger className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 transition-transform active:scale-95 cursor-pointer">
                            <Avatar className="h-8 w-8 sm:h-10 sm:w-10 border border-zinc-200">
                                {userImage && (
                                    <AvatarImage
                                        src={userImage}
                                        alt={userName}
                                        referrerPolicy="no-referrer"
                                    />
                                )}
                                <AvatarFallback className="bg-emerald-100 text-emerald-700 font-bold text-xs sm:text-sm">
                                    {userInitials}
                                </AvatarFallback>
                            </Avatar>
                        </DropdownMenuTrigger>

                        <DropdownMenuContent className="w-56 rounded-xl p-1.5 shadow-lg border-zinc-200" align="end" forceMount>

                            <DropdownMenuGroup>
                                <DropdownMenuLabel className="font-normal px-2 py-1.5">
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-semibold text-zinc-900 leading-none truncate">
                                            {userName}
                                        </p>
                                        <p className="text-xs py-1 text-zinc-500 leading-none truncate">
                                            {userEmail}
                                        </p>
                                    </div>
                                </DropdownMenuLabel>
                            </DropdownMenuGroup>

                            <DropdownMenuSeparator className="bg-zinc-100 my-1" />

                            {/* Quick Navigation Links */}
                            <DropdownMenuGroup className="flex flex-col">
                                <DropdownMenuItem className="rounded-lg p-2 cursor-pointer text-zinc-700 focus:bg-emerald-400  transition-colors">
                                    <Link href="/mywallet" className="flex items-center gap-2 w-full">
                                        <Wallet className="w-4 h-4" />
                                        <span>My Wallet</span>
                                    </Link>
                                </DropdownMenuItem>

                                <DropdownMenuItem className="rounded-lg p-2 cursor-pointer text-zinc-700 focus:bg-emerald-400  transition-colors">
                                    <Link href="/settings" className="flex items-center gap-2 w-full">
                                        <Settings className="w-4 h-4" />
                                        <span>Settings</span>
                                    </Link>
                                </DropdownMenuItem>
                            </DropdownMenuGroup>

                            <DropdownMenuSeparator className="bg-zinc-100 my-1" />

                            {/* Sign Out Action */}
                            <DropdownMenuItem
                                onClick={handleSignOut}
                                className="rounded-lg cursor-pointer text-rose-600 hover:text-rose-700 focus:bg-rose-50 focus:text-rose-700 flex items-center gap-2"
                            >
                                <LogOut className="w-4 h-4 text-rose-500" />
                                <span>Log out</span>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                )}
            </div>
        </nav>
    );
}

export default Navbar;
import React from 'react'
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import Link from "next/link";
import { Sparkles, CreditCard, ShieldCheck, BookOpen } from "lucide-react";
import { Menu, Search } from "lucide-react"

const Navbar = () => {
    const navItems = [
        { label: "Features", href: "#features", icon: Sparkles },
        { label: "Pricing", href: "#pricing", icon: CreditCard },
        { label: "Security", href: "#security", icon: ShieldCheck },
        { label: "Blog", href: "#blog", icon: BookOpen },
    ];
    return (
        <nav className='flex h-14 w-full text-black  items-center justify-between border-b bg-white px-6'>

            {/* Left Part  */}
            <div className="flex items-center gap-4">
                {/* Mobile Hamburger Button */}
                <Sheet>
                    <SheetTrigger asChild>
                        <Button variant="ghost" size="icon" className="md:hidden">
                            <Menu className="h-5 w-5" />
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="left">
                        I am a sidebar
                    </SheetContent>
                </Sheet>

                <div className="font-bold text-xl text-blue-600">FinTrack</div>
            </div>

            {/* Right Part  */}

            <div className='flex items-center justify-center gap-10'>
                {/* Navigation Icons  */}
                <div className='flex gap-5'>
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        return (
                            <Link key={item.label} href={item.href}>
                                <Button
                                    variant="ghost"
                                    size="default"
                                    className="group  flex items-center gap-2 cursor-pointer text-slate-900 hover:text-blue-600 hover:bg-transparent"
                                >
                                    <Icon className="h-4 w-4 text-slate-500 transition-colors group-hover:text-blue-600" />
                                    <span>{item.label}</span>
                                </Button>
                            </Link>
                        );
                    })}
                </div>
                {/* Buttons to Join In  */}
                <div className='flex gap-5'>
                    <Button
                        variant="outline"
                        size="base"
                        className=" py-2 px-3.5 rounded-none border-gray-300 font-semibold hover:bg-transparent cursor-pointer hover:border-black ">

                        Sign Up
                    </Button>

                    <Button
                        variant="default"
                        size="base"
                        className=" py-2 px-6 rounded-none bg-blue-400 hover:bg-blue-500 font-semibold cursor-pointer">

                        Get Started Free
                    </Button>
                </div>
            </div>

            


        </nav>
    )
}

export default Navbar

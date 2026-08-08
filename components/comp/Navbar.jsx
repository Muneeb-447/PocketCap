import React from 'react'
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger , SheetHeader , SheetTitle } from "@/components/ui/sheet"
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
                    <SheetTrigger render={<Button variant="ghost" size="icon" className="md:hidden" />}>
                        {/* <Button variant="ghost" size="icon" className="md:hidden"> */}
                            <Menu className="h-5 w-5" />
                        {/* </Button> */}
                    </SheetTrigger>
                    <SheetContent side="left" >
                        {/* Added Header for accessibility compliance */}
                        <SheetHeader className="mb-6 text-left">
                            <SheetTitle className="text-emerald-600 font-bold text-xl">FinTrack</SheetTitle>
                        </SheetHeader>
                        
                        {/* Mobile Links */}
                        <div className="flex flex-col gap-4">
                             {navItems.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <Button key={item.label} variant="ghost" className="justify-start gap-3 text-slate-600" asChild>
                                        <Link href={item.href} className='flex items-center justify-center gap-1'>
                                            <Icon className="h-5 w-5 text-slate-400" />
                                            {item.label}
                                        </Link>
                                    </Button>
                                )
                             })}
                        </div>
                    </SheetContent>
                </Sheet>

                <div className="font-bold text-xl text-emerald-600">FinTrack</div>
            </div>

            {/* Right Part  */}

            <div className='flex items-center justify-center gap-10'>
                {/* Navigation Icons  */}
                <div className=' gap-5 hidden  md:flex'>
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        return (
                                <Button 
                                key={item.label}
                                variant="ghost"
                                size="default"
                                className="group flex items-center gap-2 text-slate-600 hover:text-emerald-600 hover:bg-transparent"
                                
                            >
                                <Link href={item.href} className='flex items-center justify-center gap-1'>
                                    <Icon className="h-4 w-4 text-slate-400 transition-colors group-hover:text-emerald-600" />
                                    <span>{item.label}</span>
                                </Link>
                            </Button>
                        );
                    })}
                </div>
                {/* Buttons to Join In  */}
                <div className='flex gap-5'>
                    <Button
                        variant="outline"
                        size="lg"
                        className="  rounded-none border-gray-300 font-semibold hover:bg-transparent cursor-pointer hover:border-black ">

                        Sign Up
                    </Button>

                    <Button
                        variant="default"
                        size="lg"
                        className="  rounded-none bg-emerald-400 hover:bg-emerald-500 font-semibold cursor-pointer">

                        Get Started Free
                    </Button>
                </div>
            </div>

            


        </nav>
    )
}

export default Navbar

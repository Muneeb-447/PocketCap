import React from 'react'
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import Link from "next/link";
import { Sparkles, CreditCard, ShieldCheck, BookOpen, Menu, Search } from "lucide-react";

const Navbar = () => {
    const navItems = [
        { label: "Features", href: "#features", icon: Sparkles },
        { label: "Pricing", href: "#pricing", icon: CreditCard },
        { label: "Security", href: "#security", icon: ShieldCheck },
        { label: "Blog", href: "#blog", icon: BookOpen },
    ];
    return (
        // Changed border-b color to zinc-200 for a cleaner line
        <nav className='sticky top-0 z-50 flex h-16 w-full text-zinc-900 items-center justify-between border-b border-zinc-200 bg-white/80 backdrop-blur-md px-6'>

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
                                    <Button key={item.label} variant="ghost" className="justify-start gap-3 text-zinc-600" >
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

            {/* Right Part  */}
            <div className='flex items-center justify-center gap-10'>
                {/* Navigation Icons  */}
                <div className='gap-5 hidden md:flex'>
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        return (
                                <Button 
                                key={item.label}
                                variant="ghost"
                                size="default"
                                // UI Change: Replaced slate with zinc, added smooth transition
                                className="group flex items-center gap-2 text-zinc-600 hover:text-emerald-600 hover:bg-emerald-50/50 transition-colors"
                                
                            >
                                <Link href={item.href} className='flex items-center justify-center gap-1.5'>
                                    <Icon className="h-4 w-4 text-zinc-400 transition-colors group-hover:text-emerald-600" />
                                    <span className="font-medium">{item.label}</span>
                                </Link>
                            </Button>
                        );
                    })}
                </div>
                
                {/* Buttons to Join In  */}
                <div className='flex gap-4'>
                    <Button
                        variant="outline"
                        size="lg" // Changed from lg to sm/default so it fits better in a 14h navbar
                        // UI Change: Branded hover state instead of harsh black
                        className="rounded-none border-zinc-300 font-semibold text-zinc-700 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-600 transition-colors "
                    >
                        <Link href="/login">Log In</Link>
                    </Button>

                    <Button
                        variant="default"
                        size="lg" // Matches the Sign Up button size
                        // UI Change: Deepened the emerald to 600 for better contrast/accessibility
                        className="rounded-none bg-emerald-600 hover:bg-emerald-700 text-white font-semibold transition-colors shadow-sm shadow-emerald-600/20"
                    >
                        <Link href="/signup">Get Started Free</Link>

                        
                    </Button>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
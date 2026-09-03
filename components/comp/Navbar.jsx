import React from "react";
import Link from "next/link";
import { Sparkles, CreditCard, ShieldCheck, BookOpen } from "lucide-react";
import { MessageCircleQuestion } from "lucide-react";

const Navbar = () => {
    const navItems = [
        { label: "Features", href: "/#features", icon: Sparkles },
        { label: "How It Works", href: "/#how-it-works", icon: BookOpen },
        { label: "Pricing", href: "/#pricing", icon: CreditCard },
        { label: "FAQ's", href: "/#faq", icon: MessageCircleQuestion },
    ];
    

    return (
        <header className="sticky top-0 z-50 flex h-16 w-full items-center  mx-auto  border-b border-zinc-200 bg-white/80 backdrop-blur-md px-4 md:px-6 xl:px-8 2xl:px-10 text-zinc-900">
            <div className="max-w-7xl w-full mx-auto flex justify-between">

                <Link
                    href="/"
                    className="font-bold text-xl text-emerald-600 tracking-tight shrink-0"
                >
                    PocketCap
                </Link>

                {/* 2. Desktop Navigation (Hidden on mobile) */}
                <nav className="hidden md:flex items-center gap-1">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        return (
                            <Link
                                key={item.label}
                                href={item.href}
                                className="group flex items-center gap-2 px-3 py-2 text-sm font-medium text-zinc-600 hover:text-emerald-600 hover:bg-emerald-50/50 rounded-lg transition-colors"
                            >
                                <Icon className="h-4 w-4 text-zinc-400 transition-colors group-hover:text-emerald-600" />
                                <span>{item.label}</span>
                            </Link>
                        );
                    })}
                </nav>

                {/* 3. Action Buttons (Responsive & fully direct Links) */}
                <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                    <Link
                        href="/login"
                        className="inline-flex items-center justify-center text-sm font-medium text-zinc-700 hover:text-emerald-600 hover:bg-emerald-50/50 px-3.5 py-2 rounded-lg transition-colors"
                    >
                        Log In
                    </Link>

                    <Link
                        href="/signup"
                        className="px-3 sm:px-4 py-2 text-sm font-medium rounded-lg bg-emerald-600 text-white"
                    >
                        Get Started
                    </Link>
                </div>
            </div>

        </header>
    );
};

export default Navbar;
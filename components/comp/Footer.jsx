import React from 'react';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { FaTwitter, FaGithub, FaLinkedin } from "react-icons/fa";

export const Footer = () => {
    const footerLinks = {
        product: [
            { name: "Features", href: "#features" },
            { name: "Pricing", href: "#pricing" },
            { name: "Security", href: "#security" },
        ],
        company: [
            { name: "About Us", href: "#about" },
            { name: "Contact", href: "#contact" },
        ],
        legal: [
            { name: "Privacy Policy", href: "#privacy" },
            { name: "Terms of Service", href: "#terms" },
            { name: "Cookie Policy", href: "#cookies" },
        ]
    };

    return (
        // Changed to zinc-50 for a solid, anchored foundation
        <footer className="bg-zinc-100  border-zinc-200 pt-20 pb-8">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">

                {/* Top Section: Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">

                    {/* Brand & Newsletter */}
                    <div className="lg:col-span-2">

                        <div className="font-bold text-2xl text-emerald-600 mb-4 tracking-tight">FinTrack</div>
                        <p className="text-zinc-600 mb-6 max-w-sm leading-relaxed">
                            Take control of your financial future with smart budgeting, AI categorization, and actionable insights.
                        </p>

                        {/* Newsletter Input Group */}
                        <div className="flex items-center max-w-md">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                // Fixed the focus ring bug and changed border to zinc
                                className="flex-1 h-11 px-4 text-sm border border-r-0 border-zinc-300 rounded-l-md focus:outline-none focus:ring-1 focus:ring-emerald-600 focus:border-emerald-600 transition-all bg-white"
                                required
                            />
                            <Button
                                // Snapped to h-11 to perfectly match the input
                                className="h-11 rounded-l-none rounded-r-md bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6 shadow-sm shadow-emerald-900/10"
                            >
                                Subscribe
                            </Button>
                        </div>

                    </div>

                    {/* Links Columns */}
                    <div>
                        <h4 className="font-bold text-zinc-900 mb-6 ">Product</h4>
                        <ul className="space-y-4">
                            {footerLinks.product.map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="text-sm text-zinc-600 hover:text-emerald-600 transition-colors">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-zinc-900 mb-6 ">Company</h4>
                        <ul className="space-y-4">
                            {footerLinks.company.map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="text-sm text-zinc-600 hover:text-emerald-600 transition-colors">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-zinc-900 mb-6 ">Legal</h4>
                        <ul className="space-y-4">
                            {footerLinks.legal.map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="text-sm text-zinc-600 hover:text-emerald-600 transition-colors">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom Section: Copyright & Socials */}
                <div className="pt-8 border-t border-zinc-200 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-zinc-500 font-medium">
                        © {new Date().getFullYear()} FinTrack Inc. All rights reserved.
                    </p>

                    {/* Social Icons */}
                    <div className="flex items-center justify-center gap-5">
                        <Link href="#" className="text-zinc-400 hover:text-emerald-600 transition-colors" aria-label="Twitter">
                            <FaTwitter className="w-5 h-5" />
                        </Link>

                        {/* GitHub usually looks best hovering to a stark dark color */}
                        <Link href="#" className="text-zinc-400 hover:text-zinc-900 transition-colors" aria-label="GitHub">
                            <FaGithub className="w-5 h-5" />
                        </Link>

                        <Link href="#" className="text-zinc-400 hover:text-emerald-700 transition-colors" aria-label="LinkedIn">
                            <FaLinkedin className="w-5 h-5" />
                        </Link>
                    </div>
                </div>

            </div>
        </footer>
    );
};
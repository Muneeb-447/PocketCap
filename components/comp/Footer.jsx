import React from 'react';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { FaTwitter, FaGithub, FaLinkedin } from "react-icons/fa";

export const Footer = () => {
    // Grouping links in an object keeps the JSX clean and easy to manage
    const footerLinks = {
        product: [
            { name: "Features", href: "#features" },
            { name: "Pricing", href: "#pricing" },
            { name: "Security", href: "#security" },
            { name: "Changelog", href: "#changelog" },
        ],
        company: [
            { name: "About Us", href: "#about" },
            { name: "Careers", href: "#careers" },
            { name: "Blog", href: "#blog" },
            { name: "Contact", href: "#contact" },
        ],
        legal: [
            { name: "Privacy Policy", href: "#privacy" },
            { name: "Terms of Service", href: "#terms" },
            { name: "Cookie Policy", href: "#cookies" },
        ]
    };

    return (
        <footer className="bg-white border-t border-slate-200 pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">

                {/* Top Section: Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">

                    {/* Brand & Newsletter (Spans 2 columns on large screens) */}
                    <div className="lg:col-span-2">
                        <div className="font-bold text-2xl text-blue-600 mb-4">FinTrack</div>
                        <p className="text-slate-600 mb-6 max-w-sm leading-relaxed">
                            Take control of your financial future with smart budgeting, AI categorization, and actionable insights.
                        </p>

                        {/* Newsletter Input Group */}
                        <div className="flex items-center max-w-md">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 h-11 px-4 text-sm border border-r-0 border-slate-300 rounded-l-md focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-all"
                                required
                            />
                            <Button
                                className="h-11 rounded-l-none rounded-r-md bg-blue-600 hover:bg-blue-500 font-semibold px-6"
                            >
                                Subscribe
                            </Button>
                        </div>
                    </div>

                    {/* Links Columns */}
                    <div>
                        <h4 className="font-bold text-slate-900 mb-6">Product</h4>
                        <ul className="space-y-4">
                            {footerLinks.product.map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="text-sm text-slate-600 hover:text-blue-600 transition-colors">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-slate-900 mb-6">Company</h4>
                        <ul className="space-y-4">
                            {footerLinks.company.map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="text-sm text-slate-600 hover:text-blue-600 transition-colors">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-slate-900 mb-6">Legal</h4>
                        <ul className="space-y-4">
                            {footerLinks.legal.map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="text-sm text-slate-600 hover:text-blue-600 transition-colors">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom Section: Copyright & Socials */}
                <div className="pt-5 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-slate-500">
                        {/* Dynamically grabs the current year so you never have to update it */}
                        © {new Date().getFullYear()} FinTrack Inc. All rights reserved.
                    </p>

                    {/* Social Icons */}
                    {/* Social Icons */}
                    <div className="flex items-center gap-5">

                        <Link href="#" className="text-slate-400 hover:text-blue-600 transition-colors" aria-label="Twitter">
                            <FaTwitter className="w-5 h-5" />
                        </Link>

                        <Link href="#" className="text-slate-400 hover:text-slate-900 transition-colors" aria-label="GitHub">
                            <FaGithub className="w-5 h-5" />
                        </Link>
                        
                        <Link href="#" className="text-slate-400 hover:text-blue-700 transition-colors" aria-label="LinkedIn">
                            <FaLinkedin className="w-5 h-5" />
                        </Link>

                    </div>
                </div>

            </div>
        </footer>
    );
};
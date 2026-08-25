import React from 'react';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { FaTwitter, FaGithub, FaLinkedin } from "react-icons/fa";
import Image from 'next/image';

export const Footer = () => {
    const footerLinks = {
        product: [
            { name: "Features", href: "/#features" },
            { name: "Pricing", href: "/#pricing" },
            { name: "FAQ", href: "/#faq" },
        ],
        legal: [
            { name: "Privacy Policy", href: "/#privacy" },
            { name: "Terms of Service", href: "/#terms" },
            { name: "Cookie Policy", href: "/#cookies" },
        ]
    };

    return (
        <footer className="bg-zinc-100 border-t border-zinc-200 pt-8 sm:pt-12 lg:pt-15 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Top Section: Responsive Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 lg:gap-12 mb-10 sm:mb-13">

                    {/* Brand & Newsletter (Takes more space on md/lg) */}
                    <div className="md:col-span-6 lg:col-span-6">
                        <div className="font-bold text-xl sm:text-2xl text-emerald-600 mb-3 sm:mb-4 tracking-tight">
                            PocketCap
                        </div>
                        <p className="text-sm sm:text-base text-zinc-600 mb-5 sm:mb-6 max-w-md leading-relaxed">
                            Take control of your cash flow with dynamic pocket caps, smart month filters, and instant bill splitting.
                        </p>

                        {/* Newsletter Input Group */}
                        <div className="flex items-center max-w-md">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 min-w-0 h-10 sm:h-11 px-3.5 sm:px-4 text-xs sm:text-sm border border-r-0 border-zinc-300 rounded-l-xl focus:outline-none focus:ring-1 focus:ring-emerald-600 focus:border-emerald-600 transition-all bg-white text-zinc-900 placeholder:text-zinc-400"
                                required
                            />
                            <Button
                                className="h-10 sm:h-11 rounded-l-none rounded-r-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm px-4 sm:px-6 shadow-sm shadow-emerald-900/10 shrink-0"
                            >
                                Subscribe
                            </Button>
                        </div>
                    </div>

                    {/* Links Columns (Product & Legal) */}
                    <div className="md:col-span-3 lg:col-span-3">
                        <h4 className="font-bold text-sm sm:text-base text-zinc-900 mb-4 sm:mb-6">
                            Product
                        </h4>
                        <ul className="space-y-3 sm:space-y-4">
                            {footerLinks.product.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-xs sm:text-sm text-zinc-600 hover:text-emerald-600 transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="md:col-span-3 lg:col-span-3">
                        <h4 className="font-bold text-sm sm:text-base text-zinc-900 mb-4 sm:mb-6">
                            Legal
                        </h4>
                        <ul className="space-y-3 sm:space-y-4">
                            {footerLinks.legal.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-xs sm:text-sm text-zinc-600 hover:text-emerald-600 transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>

                {/* Bottom Section: Copyright & Socials */}
                <div className="pt-6 sm:pt-8 border-t border-zinc-200 flex flex-col-reverse sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
                    <p className="text-xs sm:text-sm text-zinc-500 font-medium">
                        © {new Date().getFullYear()} PocketCap. All rights reserved.
                    </p>

                    {/* Social Icons */}
                    <div className="flex items-center justify-center gap-5">
                        <Link
                            href="https://x.com/muneebcodes"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-zinc-400 hover:text-zinc-900 transition-colors"
                            aria-label="X (formerly Twitter)"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                className="w-4 h-4 sm:w-5 sm:h-5"
                            >
                                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                            </svg>
                        </Link>
                        <Link target="_blank"
                            rel="noopener noreferrer" href="https://github.com/Muneeb-447" className="text-zinc-400 hover:text-zinc-900 transition-colors" aria-label="GitHub">
                            <FaGithub className="w-4 h-4 sm:w-5 sm:h-5" />
                        </Link>
                        <Link target="_blank"
                            rel="noopener noreferrer" href="#Linkidin" className="text-zinc-400 hover:text-blue-500 transition-colors" aria-label="LinkedIn">
                            <FaLinkedin className="w-4 h-4 sm:w-5 sm:h-5" />
                        </Link>
                    </div>
                </div>

            </div>
        </footer>
    );
};

export default Footer;
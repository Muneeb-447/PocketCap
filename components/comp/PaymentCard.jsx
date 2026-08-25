import React from 'react'
import { Button } from "@/components/ui/button"
import { CurvyCheck } from '../ui/CustomSvg'
import Link from 'next/link'

const PaymentCard = () => {
    // Current Free / Core Features tailored to PocketCap
    const freeFeatures = [
        "Unlimited expense & income logging",
        "Dynamic monthly budget caps",
        "Month & category filters",
        "Shared room & utility bill tracking",
        "Real-time overspend alerts"
    ];

    // Upcoming Pro Features (Roadmap / Coming Soon)
    const proFeatures = [
        "Receipt image scan & auto-parse",
        "Export reports to PDF & Excel",
        "Multi-roommate auto debt settlement",
        "Recurring bill auto-schedulers",
        "Custom category color themes",
        "AI Smart Financial Insights & Savings Suggestions"
    ];

    return (
        <div id="pricing" className="py-16 sm:py-24 lg:py-28 bg-white border-zinc-200 scroll-mt-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Section Header */}
                <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
                    <h4 className="text-xs sm:text-sm font-semibold text-emerald-600 uppercase tracking-wide mb-2">
                        Pricing
                    </h4>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-zinc-900 tracking-tight">
                        Simple, honest pricing
                    </h2>
                    <p className="mt-3 text-base sm:text-lg text-zinc-600">
                        Everything you need is free. Advanced automation coming soon.
                    </p>
                </div>

                {/* Pricing Cards Container */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6  sm:px-20 md:px-0 sm:gap-8 lg:gap-10 max-w-4xl mx-auto items-stretch">

                    {/* FREE TIER CARD */}
                    <div className="w-full flex flex-col p-6 sm:p-8 lg:p-9 shadow-sm border border-zinc-200 bg-zinc-50/80 rounded-2xl sm:rounded-3xl">
                        <span className="text-zinc-500 font-bold uppercase tracking-wider text-[11px] sm:text-xs md:text-sm">
                            Community Edition
                        </span>

                        <div className="flex items-baseline gap-1.5 sm:gap-2 mt-2.5 sm:mt-4 mb-1.5 sm:mb-2">
                            <span className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-zinc-900 tabular-nums">Rs 0</span>
                            <span className="text-zinc-500 text-xs sm:text-sm font-medium">/ free forever</span>
                        </div>

                        <div className="pb-5 sm:pb-6 border-b border-zinc-200">
                            <p className="text-xs sm:text-sm md:text-base text-zinc-600 mb-4 sm:mb-6 leading-relaxed">
                                Complete budget tracking and shared expense management for everyone.
                            </p>

                            <Button
                                asChild
                                variant="outline"
                                size="lg"
                                className="w-full h-10 sm:h-11 md:h-12 rounded-xl bg-white font-bold text-xs sm:text-sm md:text-base border border-zinc-300 text-zinc-800 hover:border-emerald-600 hover:text-emerald-700 hover:bg-emerald-50/50 transition-colors shadow-xs"
                            >
                                <Link href="/signup">
                                    Get Started Free
                                </Link>
                            </Button>
                        </div>
                        
                        <ul className="flex-1 space-y-2.5 sm:space-y-3.5 mt-4 sm:mt-6">
                            {freeFeatures.map((feature, index) => (
                                <li key={index} className="flex items-start gap-2.5 sm:gap-3 text-zinc-700">
                                    <CurvyCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5 shrink-0 text-emerald-600 mt-0.5" />
                                    <span className="text-xs sm:text-sm md:text-sm font-medium leading-snug sm:leading-tight">{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* PRO TIER CARD */}
                    <div className="w-full flex flex-col p-6 sm:p-8 lg:p-9 shadow-xl shadow-zinc-900/10 border border-zinc-900 bg-zinc-900 text-white relative rounded-2xl sm:rounded-3xl">

                        {/* Coming Soon Badge */}
                        <div className="absolute top-0 right-6 sm:right-8 -translate-y-1/2 bg-emerald-600 text-white px-2.5 sm:px-3.5 py-0.5 sm:py-1 text-[10px] sm:text-xs font-bold uppercase tracking-wider rounded-full shadow-md">
                            Coming Soon
                        </div>

                        <span className="text-emerald-400 font-bold uppercase tracking-wider text-[11px] sm:text-xs md:text-sm">
                            PocketCap Pro
                        </span>

                        <div className="flex items-baseline gap-1.5 sm:gap-2 mt-2.5 sm:mt-4 mb-1.5 sm:mb-2">
                            <span className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tabular-nums">TBD</span>
                            <span className="text-zinc-400 text-xs sm:text-sm font-medium">/ one-time</span>
                        </div>

                        <div className="pb-5 sm:pb-6 border-b border-zinc-800">
                            <p className="text-xs sm:text-sm md:text-base text-zinc-300 mb-4 sm:mb-6 leading-relaxed">
                                Advanced receipt OCR scanning and multi-roommate settlement tools.
                            </p>

                            <Button
                                variant="default"
                                size="lg"
                                disabled
                                className="w-full h-10 sm:h-11 md:h-12 rounded-xl bg-zinc-800 text-zinc-400 font-semibold text-xs sm:text-sm md:text-base cursor-not-allowed border border-zinc-700/60"
                            >
                                In Development
                            </Button>
                        </div>

                        <ul className="flex-1 space-y-2.5 sm:space-y-3.5 mt-4 sm:mt-6">
                            {proFeatures.map((feature, index) => (
                                <li key={index} className="flex items-start gap-2.5 sm:gap-3 text-zinc-300">
                                    <CurvyCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5 shrink-0 text-emerald-400 mt-0.5" />
                                    <span className="text-xs sm:text-sm md:text-sm font-medium leading-snug sm:leading-tight">{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default PaymentCard
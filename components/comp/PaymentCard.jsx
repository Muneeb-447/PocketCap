import React from 'react'
import { Button } from "@/components/ui/button"
import { CurvyCheck } from '../ui/CustomSvg'

const PaymentCard = () => {
    const freeFeatures = [
        "Connect up to 2 bank accounts",
        "Basic expense categorization",
        "Standard financial dashboard",
        "Community support"
    ];

    const proFeatures = [
        "Unlimited bank connections",
        "Smart AI categorization engine",
        "Custom savings goals & tracking",
        "Export data to CSV / Excel",
        "Priority 24/7 support"
    ];

    return (
        // Alternating background to white to separate from the zinc-50 Testimonials
        <div className="py-24 bg-white  border-zinc-200">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">

                {/* Section Header */}
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h4 className="text-sm font-semibold text-emerald-600 uppercase tracking-wide mb-2">
                        Pricing
                    </h4>
                    <h2 className="text-3xl font-extrabold text-zinc-900 sm:text-4xl tracking-tight">
                        Simple, honest pricing
                    </h2>
                    <p className="mt-4 text-lg text-zinc-600">
                        No hidden fees. No upsells. Cancel any month.
                    </p>
                </div>

                {/* Pricing Cards Container */}
                <div className='flex flex-col md:flex-row gap-14 max-w-5xl mx-auto '>

                    {/* FREE TIER CARD */}
                    <div className='w-full flex flex-col p-8 md:p-10 shadow-sm border border-zinc-200 bg-zinc-50 rounded-3xl'>
                        <span className='text-zinc-500 font-semibold uppercase tracking-wider text-sm'>Free</span>

                        <div className='flex items-baseline gap-2 mt-4 mb-2'>
                            <span className='text-5xl font-extrabold text-zinc-900'>$0</span>
                            <span className='text-zinc-500 font-medium'>/ forever</span>
                        </div>

                        <div className='pb-7 border-b border-zinc-200'>
                            <p className='text-zinc-600 mb-7'>
                                For individuals getting started with budgeting.
                            </p>

                            <Button
                                variant="outline"
                                size="lg"
                                // Branded hover state, softened button corners
                                className="w-full h-12 rounded-xl bg-transparent font-bold border-2 border-zinc-300 text-zinc-700 hover:border-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 transition-colors"
                            >
                                Start for free
                            </Button>
                        </div>
                        
                        <ul className='flex-1 space-y-4 mt-6'>
                            {freeFeatures.map((feature, index) => (
                                <li key={index} className='flex items-start gap-3 text-zinc-700'>
                                    <CurvyCheck className="w-5 h-5 shrink-0 text-zinc-400" />
                                    <span className='text-sm font-medium'>{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* PRO TIER CARD (Highlighted) */}
                    {/* Added md:scale-105 for pop, and a subtle emerald shadow */}
                    <div className='w-full flex flex-col p-8 md:p-10 shadow-2xl shadow-emerald-900/20 border-2 border-zinc-900 bg-zinc-900 text-white relative rounded-3xl md:scale-105 z-10'>
                        
                        {/* Most Popular Badge */}
                        <div className="absolute top-0 right-8 -translate-y-1/2 bg-emerald-600 text-white px-4 py-1 text-xs font-bold uppercase tracking-wide rounded-full">
                            Most Popular
                        </div>

                        <span className='text-emerald-400 font-semibold uppercase tracking-wider text-sm'>Pro</span>

                        <div className='flex items-baseline gap-2 mt-4 mb-2'>
                            <span className='text-5xl font-extrabold'>$1.99</span>
                            <span className='text-zinc-400 font-medium'>/ forever</span>
                        </div>
                            
                        <div className='pb-7 border-b border-zinc-800'>
                            <p className='text-zinc-300 mb-7'>
                                For serious personal finance management.
                            </p>
                            
                            <Button
                                variant="default"
                                size="lg"
                                // Softened button corners to match the card
                                className="w-full h-12 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition-colors shadow-lg shadow-emerald-900/50"
                            >
                                Upgrade to Pro
                            </Button>
                        </div>

                        <ul className='flex-1 space-y-4 mt-6'>
                            {proFeatures.map((feature, index) => (
                                <li key={index} className='flex items-start gap-3 text-zinc-200'>
                                    <CurvyCheck className="w-5 h-5 shrink-0 text-emerald-400" />
                                    <span className='text-sm font-medium'>{feature}</span>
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
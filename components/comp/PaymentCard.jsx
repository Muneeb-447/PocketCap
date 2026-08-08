import React from 'react'
import { Button } from "@/components/ui/button"
import { CurvyCheck } from '../ui/CustomSvg'

const PaymentCard = () => {
    // Keeping data out of the JSX makes it infinitely easier to read and update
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
        <div className="py-24 bg-slate-50 border-y border-slate-200">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">

                {/* Section Header */}
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h4 className="text-sm font-semibold text-emerald-600 uppercase tracking-wide mb-2">
                        Pricing
                    </h4>
                    <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl tracking-tight">
                        Simple, honest pricing
                    </h2>
                    <p className="mt-4 text-lg text-slate-600">
                        No hidden fees. No upsells. Cancel any month.
                    </p>
                </div>

                {/* Pricing Cards Container: flex-col on mobile, flex-row on desktop */}
                <div className='flex flex-col md:flex-row gap-20 max-w-5xl mx-auto items-stretch'>

                    {/* FREE TIER CARD */}
                    <div className='w-full flex flex-col p-8 md:p-10 shadow-sm border border-slate-200 bg-white'>
                        <span className='text-slate-500 font-semibold uppercase tracking-wider text-sm'>Free</span>


                        <div className='flex items-baseline gap-2 mt-4 mb-2'>
                            <span className='text-5xl font-extrabold text-slate-900'>$0</span>
                            <span className='text-slate-500 font-medium'>/ forever</span>
                        </div>

                        <div className='pb-7 border-b border-slate-300'>
                            <p className='text-slate-600 mb-7  '>
                                For individuals getting started with budgeting.
                            </p>

                            <Button
                                variant="outline"
                                size="lg"
                                className="w-full h-12 rounded-none bg-transparent font-bold border-2 border-slate-300 hover:border-slate-900 hover:bg-slate-50 transition-colors"
                            >
                                Start for free
                            </Button>
                        </div>
                        <ul className='flex-1 space-y-4 mt-6'>
                            {freeFeatures.map((feature, index) => (
                                <li key={index} className='flex items-start gap-3 text-slate-700'>
                                    {/* shrink-0 ensures the icon never squishes if the text wraps */}
                                    <CurvyCheck className="w-4.5 h-4.5  shrink-0 text-emerald-600" />
                                    <span className='text-sm'>{feature}</span>
                                </li>
                            ))}
                        </ul>

                    </div>

                    {/* PRO TIER CARD (Highlighted) */}
                    <div className='w-full flex flex-col p-8 md:p-10 shadow-2xl border-2 border-slate-900 bg-slate-900 text-white relative'>
                        {/* Optional "Most Popular" Badge */}
                        <div className="absolute top-0 right-8 -translate-y-1/2 bg-emerald-600 text-white px-3 py-1 text-xs font-bold uppercase tracking-wide">
                            Most Popular
                        </div>

                        <span className='text-emerald-400 font-semibold uppercase tracking-wider text-sm'>Pro</span>


                            <div className='flex items-baseline gap-2 mt-4 mb-2'>
                                <span className='text-5xl font-extrabold'>$1.99</span>
                                <span className='text-slate-400 font-medium'>/ forever</span>
                            </div>
                            
                        <div className='pb-7 border-b  border-slate-700'>
                            <p className='text-slate-300 mb-7 '>
                                For serious personal finance management.
                            </p>
                            <Button
                                variant="default"
                                size="lg"
                                className="w-full h-12 rounded-none bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition-colors"
                            >
                                Upgrade to Pro
                            </Button>

                        </div>

                        <ul className='flex-1 space-y-4 mt-6'>
                            {proFeatures.map((feature, index) => (
                                <li key={index} className='flex items-start gap-3 text-slate-200'>
                                    <CurvyCheck className="w-4.5 h-4.5 shrink-0 text-emerald-400" />
                                    <span className='text-sm'>{feature}</span>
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

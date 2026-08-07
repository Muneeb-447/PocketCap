import React from 'react'
import { Button } from "@/components/ui/button"

const PaymentCard = () => {
    return (
        <div className="py-24 bg-slate-50 border-y border-slate-200 max-w-7xl mx-auto px-6 lg:px-8">

            {/* Section Header */}
            <div className="text-center max-w-2xl mx-auto mb-16">
                <h4 className="text-sm font-semibold text-blue-600 uppercase tracking-wide mb-2">pricing</h4>

                <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl tracking-tight">
                    Simple, honest pricing
                </h2>
                <p className="mt-4 text-lg text-slate-600">
                    No hidden fees. No upsells. Cancel any month.
                </p>
            </div>

            <div className='flex gap-25 px-25'>

                <div className='w-2/3 flex flex-col shadow-xl border border-slate-300 bg-gray-100'>
                    <span className='text-gray-600'>Free</span>

                    <div className='flex items-end gap-2'>
                        <span className='text-2xl'>$0</span>
                        <span className='text-sm'>/ forever</span>
                    </div>
                    <p>For individuals getting started</p>

                    <Button 
                        variant="outline"
                        size="lg"
                        className="h-12 px-7 rounded-none border-blue-400 bg-transparent text-md font-medium text-blue-500 hover:border-blue-600  mt-10 hover:bg-blue-500 hover:text-white"
                    >
                        See the dashboard live 
                    </Button>
                </div>



                <div className='w-2/3 shadow-xl border border-slate-300 bg-gray-300'>

                </div>

            </div>
        </div>
    )
}

export default PaymentCard

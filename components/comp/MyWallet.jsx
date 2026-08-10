import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Wifi } from "lucide-react";

export default function MyWallet() {
    return (
        <Card className="flex flex-col h-full  rounded-2xl">

            {/* Header Area */}
            <CardHeader className="flex flex-row items-center justify-between ">
                <CardTitle className="text-lg font-bold text-zinc-900">My Wallet</CardTitle>
                <Button variant="ghost" size="icon" className="text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 rounded-full">
                    <Plus className="h-5 w-5" />
                </Button>
            </CardHeader>

            <CardContent className="flex p-0 flex-col gap-6">

                {/* The Physical Card UI */}
                <div className="relative w-full aspect-[1.7/1] bg-linear-to-tr from-zinc-900 to-zinc-700 rounded-2xl p-6  text-white shadow-md flex flex-col justify-between overflow-hidden">

                    {/* Ambient Background Glow Effect */}
                    <div className="absolute -right-10 -top-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>

                    {/* Card Top: Logo and Contactless Icon */}
                    <div className="flex gap-2 items-center relative z-10">


                        <span className="font-bold text-lg tracking-widest text-emerald-400">FinTrack</span>
                        <span className='text-zinc-500 text-lg'>|</span>
                        <span className=' text-zinc-500 uppercase'>HBL</span>
                    </div>


                    {/* Card Middle: Balance */}
                    <div className="flex items-center justify-between relative z-10">
                        <img className='h-10 w-10' src="/chip.png" alt="" />
                        <Wifi className="rotate-90 w-7 h-7 text-zinc-500 opacity-80" />

                    </div>

                    {/* Card Bottom: Details */}
                    <div className=" relative z-10 font-mono text-sm text-zinc-300 tracking-widest">
                        <span className='text-lg'>5495 2467 8173 8294</span>
                    </div>
                </div>

                {/* Quick Actions Row */}
                <div className="grid grid-cols-2 gap-3 mt-2">
                    <Button variant="outline" className="w-full border-zinc-200 text-zinc-700 hover:bg-zinc-50 rounded-xl">
                        Send Money
                    </Button>
                    <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl">
                        Top Up
                    </Button>
                </div>

            </CardContent>
        </Card>
    );
}
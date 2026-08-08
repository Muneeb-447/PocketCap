import React from 'react';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input"; // Importing your library component
import { FaGoogle, FaGithub } from "react-icons/fa";

export default function SignUpPage() {
    return (
        <div className="flex-1 flex items-center justify-center bg-zinc-100 py-12 px-4 sm:px-6 lg:px-8">
            
            {/* The Auth Card */}
            <div className="w-full max-w-md space-y-8 bg-white p-8 sm:p-10 rounded-3xl shadow-xl shadow-zinc-200/50 border border-zinc-200">
                
                {/* Header */}
                <div className="text-center">
                    <Link href="/" className="inline-block text-2xl font-bold text-emerald-600 tracking-tight mb-6">
                        FinTrack
                    </Link>
                    <h2 className="text-3xl font-extrabold text-zinc-900 tracking-tight">
                        Create your account
                    </h2>
                    <p className="mt-3 text-sm text-zinc-600">
                        Join thousands of students managing their money smarter.
                    </p>
                </div>

                <div className="mt-8 space-y-6">
                    {/* OAuth Providers */}
                    <div className="grid grid-cols-2 gap-4">
                        <Button 
                            variant="outline" 
                            className="w-full h-11 rounded-xl border-zinc-300 text-zinc-700 hover:bg-zinc-50 hover:text-zinc-900 hover:border-zinc-400 transition-all cursor-pointer"
                        >
                            <FaGoogle className="w-4 h-4 mr-2 text-red-500" />
                            Google
                        </Button>
                        <Button 
                            variant="outline" 
                            className="w-full h-11 rounded-xl border-zinc-300 text-zinc-700 hover:bg-zinc-50 hover:text-zinc-900 hover:border-zinc-400 transition-all  cursor-pointer"
                        >
                            <FaGithub className="w-4 h-4 mr-2" />
                            GitHub
                        </Button>
                    </div>

                    {/* Divider */}
                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-zinc-200" />
                        </div>
                        
                        <div className="z-10 relative flex justify-center text-sm">
                            <span className="px-3 bg-white text-zinc-500">
                                Or continue with email
                            </span>
                        </div>
                    </div>

                    {/* Standard Email Form utilizing Library Input */}
                    <form className="space-y-5" action="#" method="POST">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-zinc-700 mb-1.5">
                                Full Name
                            </label>
                            {/* Replaced HTML input with Library <Input /> */}
                            <Input
                                id="name"
                                name="name"
                                type="text"
                                required
                                placeholder="John Doe"
                                // Overriding library defaults to match your theme
                                className="h-11 px-4 border-zinc-300 rounded-xl focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-0 bg-white text-zinc-900"
                            />
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-zinc-700 mb-1.5">
                                Email address
                            </label>
                            <Input
                                id="email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                placeholder="john@example.com"
                                className="h-11 px-4 border-zinc-300 rounded-xl focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-0 bg-white text-zinc-900"
                            />
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-zinc-700 mb-1.5">
                                Password
                            </label>
                            <Input
                                id="password"
                                name="password"
                                type="password"
                                autoComplete="new-password"
                                required
                                placeholder="••••••••"
                                className="h-11 px-4 border-zinc-300 rounded-xl focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-0 bg-white text-zinc-900"
                            />
                        </div>

                        <Button 
                            type="submit"
                            className="w-full h-12 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition-colors shadow-sm shadow-emerald-900/10 mt-6"
                        >
                            Sign up
                        </Button>
                    </form>
                </div>

                {/* Footer Link */}
                <div className="text-center mt-6">
                    <p className="text-sm text-zinc-600 ">
                       <span className='pr-1'>Already have an account?</span> 
                        <Link href="/login" className="font-semibold text-emerald-600 hover:text-emerald-500 transition-colors">
                            Log in
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
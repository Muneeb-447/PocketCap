"use client"

import React, { useState } from 'react';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FaGoogle, FaGithub } from "react-icons/fa";
import { Loader2 } from "lucide-react";
import { signIn } from "next-auth/react"; // The NextAuth magic function
import { useRouter } from "next/navigation";
import { Label } from "@/components/ui/label";
import { Lock, KeyRound, Eye, EyeOff } from "lucide-react";
import { useSearchParams } from "next/navigation";

export default function LoginPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const isJustVerified = (searchParams.get("verified") === "true");

    // ... down in your JSX, right above the form:


    const [form, setForm] = useState({ email: "", password: "" })

    const [error, setError] = useState("")
    const [isLoading, setIsLoading] = useState(false)

    const [showpassword, setShowpassword] = useState(false)

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setIsLoading(true)
        setError("")
        try {

            const result = await signIn("credentials", {
                email: form.email,
                password: form.password,
                redirect: false // Critical: keeps us on the page to show errors if they fail
            })
            if (result?.error) {
                // Note: In NextAuth v5, this will almost always be "CredentialsSignin" 
                // for any failed login, so we use a generic catch-all message.
                setError("Invalid email or password. Please try again.");
            }
            else {
                // Success! Send them into the app and refresh the layout
                router.push("/dashboard");
                router.refresh();
            }

        } catch (error) {
            setError("An unexpected error occurred. Please try again.")
        } finally {
            setIsLoading(false)
        }

    }

    return (
        <div className="flex-1 flex items-center justify-center bg-zinc-100 py-12 px-4 sm:px-6 lg:px-8">

            {/* The Auth Card */}
            <div className="w-full max-w-md space-y-8 bg-white p-8 sm:p-10 rounded-3xl shadow-xl shadow-zinc-200/50 border border-zinc-200">

                {/* Header */}
                <div className="text-center">
                    <Link href="/" className="inline-block  text-2xl font-bold text-emerald-600 tracking-tight mb-6">
                        FinTrack
                    </Link>
                    <h2 className="text-3xl font-extrabold text-zinc-900 tracking-tight">
                        Welcome back
                    </h2>
                    <p className="mt-3 text-sm text-zinc-600">
                        Enter your details to access your dashboard.
                    </p>
                </div>

                {/* Display errors cleanly at the top */}
                {error ? (
                    <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-6 border border-red-100 text-sm text-center">
                        {error}
                    </div>
                ) :
                    isJustVerified && (
                        <div className="bg-emerald-50 text-emerald-700 p-4 rounded-xl border border-emerald-200 mb-6 text-sm font-medium text-center">
                            🎉 Email verified successfully! Please log in to access your dashboard.
                        </div>
                    )}

                <div className="mt-8 space-y-6">
                    {/* OAuth Providers */}
                    <div className="grid grid-cols-2 gap-4">
                        <Button
                            onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
                            variant="outline"
                            type='button'
                            className="w-full h-11 rounded-xl border-zinc-300 text-zinc-700 hover:bg-zinc-50 hover:text-zinc-900 hover:border-zinc-400 transition-all cursor-pointer"
                        >
                            <FaGoogle className="w-4 h-4 mr-2 text-red-500" />
                            Google
                        </Button>
                        <Button
                            onClick={() => signIn("github", { callbackUrl: "/dashboard" })}
                            variant="outline"
                            type='button'
                            className="w-full h-11 rounded-xl border-zinc-300 text-zinc-700 hover:bg-zinc-50 hover:text-zinc-900 hover:border-zinc-400 transition-all cursor-pointer"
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
                        <div className="relative z-10 flex justify-center text-sm">
                            <span className="px-3 bg-white text-zinc-500">
                                Or log in with email
                            </span>
                        </div>
                    </div>

                    {/* Standard Email Form */}
                    <form className="space-y-5" onSubmit={handleSubmit}>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-zinc-700  mb-1.5">
                                Email address
                            </label>
                            <Input
                                id="email"
                                name="email"
                                type="email"
                                value={form.email}
                                onChange={handleChange}
                                autoComplete="email"
                                required
                                placeholder="john@example.com"
                                className="h-11 px-4 border-zinc-300 rounded-xl focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-0 bg-white text-zinc-900"
                            />
                        </div>

                        <div>
                            {/* Flex container to place the label and the Forgot Password link on the same line */}


                            <div className="flex items-center justify-between mb-1.5">

                                <Label htmlFor="password" className="text-zinc-700 font-medium">Password</Label>

                                <div className="text-sm">
                                    <Link href="/forgot-password" className="font-medium text-emerald-600 hover:text-emerald-500 transition-colors">
                                        Forgot password?
                                    </Link>
                                </div>
                            </div>

                            <div className='relative'>

                                <Input
                                    id="password"
                                    name="password"
                                    type={showpassword ? "text" : "password"}
                                    value={form.password}
                                    onChange={handleChange}
                                    autoComplete="current-password"
                                    required
                                    placeholder="••••••••"
                                    className="h-11 px-4 border-zinc-300 rounded-xl focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-0 bg-white text-zinc-900"
                                />

                                <button type='button' className={"absolute right-4.5 top-1/2 -translate-y-1/2 hover:text-zinc-700 cursor-pointer text-zinc-500"}
                                    onClick={() => setShowpassword(prev => !prev)}>
                                    {showpassword ?
                                        <Eye className=' h-4.5 w-4.5 ' /> :
                                        <EyeOff className=' h-4.5 w-4.5 ' />
                                    }
                                </button>
                            </div>
                        </div>

                        <Button
                            type="submit"
                            className="w-full h-12 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition-colors shadow-sm shadow-emerald-900/10 mt-6"
                        >
                            {isLoading ? (
                                <span className="flex items-center gap-2">
                                    <Loader2 className="w-4 h-4 animate-spin" /> Verifying...
                                </span>
                            ) : (
                                "Log In"
                            )}
                        </Button>
                    </form>
                </div>

                {/* Footer Link pointing back to Sign Up */}
                <div className="text-center mt-6">
                    <p className="text-sm text-zinc-600">
                        <span className='pr-1'>Don't have an account?</span>
                        <Link href="/signup" className="font-semibold text-emerald-600 hover:text-emerald-500 transition-colors">
                            Sign up
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
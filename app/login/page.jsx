"use client"

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FaGoogle, FaGithub } from "react-icons/fa";
import { Loader2 } from "lucide-react";
import { signIn } from "next-auth/react"; // The NextAuth magic function
import { useRouter, useSearchParams } from "next/navigation";
import { Label } from "@/components/ui/label";
import { Lock, KeyRound, Eye, EyeOff } from "lucide-react";
import { Suspense } from 'react';

function LoginForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const isJustVerified = (searchParams.get("verified") === "true");

    const [form, setForm] = useState({ email: "", password: "" });
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [socialLoading, setSocialLoading] = useState(null); // 'google' | 'github' | null
    const [showpassword, setShowpassword] = useState(false);

    // Reset button states if user returns via browser back/forward cache (bfcache)
    useEffect(() => {
        const handlePageShow = (event) => {
            if (event.persisted) {
                setSocialLoading(null);
                setIsLoading(false);
            }
        };

        window.addEventListener("pageshow", handlePageShow);
        return () => {
            window.removeEventListener("pageshow", handlePageShow);
        };
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleOAuthSignIn = async (provider) => {
        try {
            setSocialLoading(provider);
            await signIn(provider, { callbackUrl: "/dashboard" });
        } catch (err) {
            console.error(err);
            setSocialLoading(null);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");
        try {
            const result = await signIn("credentials", {
                email: form.email.trim().toLowerCase(),
                password: form.password,
                redirect: false // Critical: keeps us on the page to show errors if they fail
            });
            if (result?.error) {
                // Note: In NextAuth v5, this will almost always be "CredentialsSignin" 
                // for any failed login, so we use a generic catch-all message.
                setError("Invalid email or password. Please try again.");
            } else {
                // Success! Send them into the app and refresh the layout
                router.push("/dashboard");
                router.refresh();
            }
        } catch (error) {
            setError("An unexpected error occurred. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-[calc(100vh-4rem)] flex-1 flex items-center justify-center bg-zinc-100 py-8 sm:py-12 px-4 sm:px-6 lg:px-8">

            {/* The Auth Card */}
            <div className="w-full max-w-sm sm:max-w-md space-y-6 sm:space-y-8 bg-white p-6 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl shadow-xl shadow-zinc-200/50 border border-zinc-200">

                {/* Header */}
                <div className="text-center">
                    <Link href="/" className="inline-block text-xl sm:text-2xl font-bold text-emerald-600 tracking-tight mb-4 sm:mb-6">
                        PocketCap
                    </Link>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 tracking-tight">
                        Welcome back
                    </h2>
                    <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-zinc-600">
                        Enter your details to access your dashboard.
                    </p>
                </div>

                {/* Display errors cleanly at the top */}
                {error ? (
                    <div className="bg-red-50 text-red-600 p-2.5 sm:p-3 rounded-lg border border-red-100 text-xs sm:text-sm text-center">
                        {error}
                    </div>
                ) : (
                    isJustVerified && (
                        <div className="bg-emerald-50 text-emerald-700 p-3 sm:p-4 rounded-xl border border-emerald-200 text-xs sm:text-sm font-medium text-center">
                            🎉 Email verified successfully! Please log in to access your dashboard.
                        </div>
                    )
                )}

                <div className="mt-6 sm:mt-8 space-y-5 sm:space-y-6">
                    {/* OAuth Providers */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                        <Button
                            type="button"
                            disabled={isLoading || Boolean(socialLoading)}
                            onClick={() => handleOAuthSignIn("google")}
                            variant="outline"
                            className="w-full h-10 sm:h-11 rounded-xl border-zinc-300 text-xs sm:text-sm text-zinc-700 hover:bg-zinc-50 hover:text-zinc-900 hover:border-zinc-400 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {socialLoading === "google" ? (
                                <Loader2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-2 animate-spin text-red-500 shrink-0" />
                            ) : (
                                <FaGoogle className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-2 text-red-500 shrink-0" />
                            )}
                            <span>{socialLoading === "google" ? "Connecting..." : "Google"}</span>
                        </Button>
                        <Button
                            type="button"
                            disabled={isLoading || Boolean(socialLoading)}
                            onClick={() => handleOAuthSignIn("github")}
                            variant="outline"
                            className="w-full h-10 sm:h-11 rounded-xl border-zinc-300 text-xs sm:text-sm text-zinc-700 hover:bg-zinc-50 hover:text-zinc-900 hover:border-zinc-400 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {socialLoading === "github" ? (
                                <Loader2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-2 animate-spin text-zinc-600 shrink-0" />
                            ) : (
                                <FaGithub className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-2 shrink-0" />
                            )}
                            <span>{socialLoading === "github" ? "Connecting..." : "GitHub"}</span>
                        </Button>
                    </div>

                    {/* Divider */}
                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-zinc-200" />
                        </div>
                        <div className="relative z-10 flex justify-center text-xs sm:text-sm">
                            <span className="px-3 bg-white text-zinc-500">
                                Or log in with email
                            </span>
                        </div>
                    </div>

                    {/* Standard Email Form */}
                    <form className="space-y-4 sm:space-y-5" onSubmit={handleSubmit}>
                        <div>
                            <label htmlFor="email" className="block text-xs sm:text-sm font-medium text-zinc-700 mb-1 sm:mb-1.5">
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
                                className="h-10 sm:h-11 px-3 sm:px-4 text-xs sm:text-sm border-zinc-300 rounded-xl focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-0 bg-white text-zinc-900"
                            />
                        </div>

                        <div>
                            <div className="flex items-center justify-between mb-1 sm:mb-1.5">
                                <Label htmlFor="password" className="text-xs sm:text-sm text-zinc-700 font-medium">Password</Label>
                                <div className="text-xs sm:text-sm">
                                    <Link href="/forgot-password" className="font-medium text-emerald-600 hover:text-emerald-500 transition-colors">
                                        Forgot password?
                                    </Link>
                                </div>
                            </div>

                            <div className="relative">
                                <Input
                                    id="password"
                                    name="password"
                                    type={showpassword ? "text" : "password"}
                                    value={form.password}
                                    onChange={handleChange}
                                    autoComplete="current-password"
                                    required
                                    placeholder="••••••••"
                                    className="h-10 sm:h-11 pl-3 pr-10 sm:pl-4 sm:pr-11 text-xs sm:text-sm border-zinc-300 rounded-xl focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-0 bg-white text-zinc-900"
                                />
                                <button
                                    type="button"
                                    className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 hover:text-zinc-700 cursor-pointer text-zinc-500 p-1"
                                    onClick={() => setShowpassword(prev => !prev)}
                                    aria-label={showpassword ? "Hide password" : "Show password"}
                                >
                                    {showpassword ? (
                                        <Eye className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
                                    ) : (
                                        <EyeOff className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
                                    )}
                                </button>
                            </div>
                        </div>

                        <Button
                            type="submit"
                            disabled={isLoading || Boolean(socialLoading)}
                            className="w-full h-10 sm:h-12 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm md:text-base transition-colors shadow-sm shadow-emerald-900/10 mt-3 sm:mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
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
                <div className="text-center mt-5 sm:mt-6">
                    <p className="text-xs sm:text-sm text-zinc-600">
                        <span className="pr-1">Don't have an account?</span>
                        <Link href="/signup" className="font-semibold text-emerald-600 hover:text-emerald-500 transition-colors">
                            Sign up
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className=" bg-zinc-100" />}>
      <LoginForm />
    </Suspense>
  );
}
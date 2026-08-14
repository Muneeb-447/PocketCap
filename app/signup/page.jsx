"use client"
import { useRouter } from "next/navigation";
import React, { useState } from 'react';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input"; // Importing your library component
import { FaGoogle, FaGithub } from "react-icons/fa";
import { Loader2 } from "lucide-react";
import { signIn } from "next-auth/react"; // The NextAuth magic function


export default function SignUpPage() {
    const router = useRouter();

    const [form, setForm] = useState({ email: "", password: "" })

    const [error, setError] = useState("")
    const [isLoading, setIsLoading] = useState(false)

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }



    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");

        try {
            // Step 1: Hit your backend to create the user in MongoDB
            const res = await fetch("/api/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    email: form.email,
                    password: form.password,
                }),
            });

            const data = await res.json();

            // If the backend says "Email already exists" or throws a 400 error, catch it here
            if (!res.ok) {
                throw new Error(data.message || "Registration failed");
            }

            // Redirect them to the verification screen, passing the email in the URL
            router.push(`/verify?email=${encodeURIComponent(form.email)}`);

            // Step 2: Auto-Login! 
            // Since the account was just created successfully, we log them in instantly.
            // const loginResult = await signIn("credentials", {
            //     email: form.email,
            //     password: form.password,
            //     redirect: false, // Keep them on the page to catch any weird errors
            // });

            // if (loginResult?.error) {
            //     // Just in case the auto-login fails, redirect them to the manual login page
            //     router.push("/login");
            // } else {
            //     // Complete Success! Send them to the dashboard as a fully authenticated user
            //     router.push("/dashboard");
            //     router.refresh();
            // }

        } catch (err) {
            setError(err.message); // This will display "An account with this email already exists."
        } finally {
            setIsLoading(false);
        }
    };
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

                {/* Display errors cleanly at the top */}
                {error && (
                    <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-6 border border-red-100 text-sm text-center">
                        {error}
                    </div>
                )}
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
                    <form className="space-y-5" onSubmit={handleSubmit} >


                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-zinc-700 mb-1.5">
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
                            <label htmlFor="password" className="block text-sm font-medium text-zinc-700 mb-1.5">
                                Password
                            </label>
                            <Input
                                id="password"
                                name="password"
                                type="password"
                                value={form.password}
                                onChange={handleChange}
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
                            {isLoading ? (
                                <span className="flex items-center gap-2">
                                    <Loader2 className="w-4 h-4 animate-spin" /> Verifying...
                                </span>
                            ) : (
                                "Sign Up"
                            )}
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
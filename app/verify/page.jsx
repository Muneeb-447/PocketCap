"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2 } from "lucide-react";

function VerifyForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "";

  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    if (code.length !== 6) {
      setError("Please enter a valid 6-digit code.");
      setIsLoading(false);
      return;
    }

    try {
      // Step 1: Verify the OTP against MongoDB
      const res = await fetch("/api/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Verification failed");
      }

      // Step 2: Account is verified! Redirect to login or auto-login prompt
      router.push("/login?verified=true");
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md space-y-8 bg-white p-8 sm:p-10 rounded-3xl shadow-xl shadow-zinc-200/50 border border-zinc-200">
      {/* Header */}
      <div className="text-center">
        <Link
          href="/"
          className="inline-block text-2xl font-bold text-emerald-600 tracking-tight mb-6"
        >
          FinTrack
        </Link>
        <h2 className="text-3xl font-extrabold text-zinc-900 tracking-tight">
          Check your email
        </h2>
        <p className="mt-3 text-sm text-zinc-600">
          We sent a 6-digit verification code to{" "}
          <span className="font-semibold text-zinc-900">
            {email || "your email"}
          </span>
          .
        </p>
      </div>

      {/* Error display */}
      {error && (
        <div className="bg-red-50 text-red-600 p-3 rounded-lg border border-red-100 text-sm text-center">
          {error}
        </div>
      )}

      <form className="space-y-6" onSubmit={handleSubmit}>
        <div>
          <label
            htmlFor="code"
            className="block text-sm font-medium text-zinc-700 mb-2 text-center"
          >
            Enter Verification Code
          </label>
          <Input
            id="code"
            name="code"
            type="text"
            maxLength={6}
            required
            placeholder="123456"
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
            className="h-12 text-center text-2xl tracking-[0.5em] font-mono border-zinc-300 rounded-xl focus-visible:ring-2 focus-visible:ring-emerald-600 bg-white text-zinc-900"
          />
        </div>

        <Button
          type="submit"
          disabled={isLoading}
          className="w-full h-12 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition-colors shadow-sm mt-4"
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin" /> Verifying...
            </span>
          ) : (
            "Verify Account"
          )}
        </Button>
      </form>

      <div className="text-center mt-6">
        <p className="text-sm text-zinc-600">
          Didn't receive the code?{" "}
          <Link
            href="/signup"
            className="font-semibold text-emerald-600 hover:text-emerald-500 transition-colors"
          >
            Try signing up again
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function VerifyPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-100 py-12 px-4 sm:px-6 lg:px-8">
      <Suspense fallback={<Loader2 className="w-8 h-8 animate-spin text-emerald-600" />}>
        <VerifyForm />
      </Suspense>
    </div>
  );
}
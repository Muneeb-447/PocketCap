"use client";

import { useState, Suspense, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2 } from "lucide-react";

function VerifyForm() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState("");

  useEffect(() => {
    // Read the email stored during signup
    const storedEmail = sessionStorage.getItem("verify_email");

    if (!storedEmail) {
      // No signup in progress, kick back to signup
      router.replace("/signup");
      return;
    }

    setEmail(storedEmail);
    setIsLoading(false);
  }, [router]);

  if (isLoading) {
    return null; // Or a lightweight loading spinner
  }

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
        body: JSON.stringify({email : email.trim().toLowerCase(), code }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Verification failed");
      }

      sessionStorage.removeItem("verify_email");

      // Step 2: Account is verified! Redirect to login or auto-login prompt
      router.push("/login?verified=true");
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-sm sm:max-w-md space-y-6 sm:space-y-8 bg-white p-6 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl shadow-xl shadow-zinc-200/50 border border-zinc-200">
      {/* Header */}
      <div className="text-center">
        <Link
          href="/"
          className="inline-block text-xl sm:text-2xl font-bold text-emerald-600 tracking-tight mb-4 sm:mb-6"
        >
          PocketCap
        </Link>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 tracking-tight">
          Check your email
        </h2>
        <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-zinc-600 leading-relaxed">
          We sent a 6-digit verification code to{" "}
          <span className="font-semibold text-zinc-900 break-all">
            {email || "your email"}
          </span>
          .
        </p>
      </div>

      {/* Error display */}
      {error && (
        <div className="bg-red-50 text-red-600 p-2.5 sm:p-3 rounded-lg border border-red-100 text-xs sm:text-sm text-center">
          {error}
        </div>
      )}

      <form className="space-y-4 sm:space-y-6" onSubmit={handleSubmit}>
        <div>
          <label
            htmlFor="code"
            className="block text-xs sm:text-sm font-medium text-zinc-700 mb-1.5 sm:mb-2 text-center"
          >
            Enter Verification Code
          </label>
          <Input
            id="code"
            name="code"
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={6}
            required
            placeholder="123456"
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
            className="h-11 sm:h-12 text-center text-[16px]  md:text-[18px] tracking-[0.35em] sm:tracking-[0.5em] font-mono border-zinc-300 rounded-xl focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-0 bg-white text-zinc-900"
          />
        </div>

        <Button
          type="submit"
          disabled={isLoading}
          className="w-full h-10 sm:h-12 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm md:text-base transition-colors shadow-sm shadow-emerald-900/10 mt-3 sm:mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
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

      <div className="text-center mt-5 sm:mt-6">
        <p className="text-xs sm:text-sm text-zinc-600">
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
    <div className="min-h-[calc(100vh-4rem)] flex-1 flex items-center justify-center bg-zinc-100 py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <Suspense fallback={<Loader2 className="w-8 h-8 animate-spin text-emerald-600" />}>
        <VerifyForm />
      </Suspense>
    </div>
  );
}
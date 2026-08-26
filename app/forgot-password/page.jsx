"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Mail,
  KeyRound,
  Lock,
  ArrowLeft,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
} from "lucide-react";

export default function ForgotPasswordPage() {
  const router = useRouter();

  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const passwordRegex = /^(?=.*[a-zA-Z])(?=.*\d)/;
  const isLongEnough = newPassword.length >= 8;
  const hasLetterAndNumber = /^(?=.*[a-zA-Z])(?=.*\d)/.test(newPassword);
  const isPasswordValid = isLongEnough && hasLetterAndNumber;

  // STEP 1: Send OTP
  const handleSendCode = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch("/api/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim().toLowerCase() }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to send reset code.");

      setSuccess("A 6-digit verification code has been sent to your email.");
      setStep(2);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  };

  // STEP 2: Verify OTP
  const handleVerifyCode = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (code.trim().length !== 6) {
      setError("Please enter the complete 6-digit code.");
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch("/api/verify-reset-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          code: code.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Invalid or expired code.");

      setStep(3);
    } catch (err) {
      setError(err.message || "Invalid code.");
    } finally {
      setIsLoading(false);
    }
  };

  // STEP 3: Reset Password
  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (newPassword.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    if (!isPasswordValid) {
      setError("Please choose a password with at least 8 characters, including a letter and a number.");
      return;
    }

    if (!passwordRegex.test(newPassword)) {
      setError("Password must contain at least one letter and one number.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch("/api/reset-password", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          code: code.trim(),
          newPassword: newPassword,
          confirmPassword: confirmPassword,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to reset password.");

      setSuccess("Password reset successfully! Redirecting to login...");
      setTimeout(() => {
        router.push("/login");
      }, 2000);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex-1 flex items-center justify-center bg-zinc-50 px-4 py-8 sm:py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-sm sm:max-w-md bg-white rounded-2xl sm:rounded-3xl border border-zinc-200 p-6 sm:p-8 md:p-10 shadow-xl shadow-zinc-200/50">
        {/* Step Indicator Header */}
        <div className="mb-5 sm:mb-6">
          <div className="flex items-center gap-1.5 sm:gap-2 mb-3 sm:mb-4">
            <span
              className={`h-1.5 sm:h-2 flex-1 rounded-full transition-colors ${step >= 1 ? "bg-emerald-600" : "bg-zinc-200"
                }`}
            />
            <span
              className={`h-1.5 sm:h-2 flex-1 rounded-full transition-colors ${step >= 2 ? "bg-emerald-600" : "bg-zinc-200"
                }`}
            />
            <span
              className={`h-1.5 sm:h-2 flex-1 rounded-full transition-colors ${step >= 3 ? "bg-emerald-600" : "bg-zinc-200"
                }`}
            />
          </div>

          <h1 className="text-xl sm:text-2xl font-bold text-zinc-900 tracking-tight">
            {step === 1 && "Forgot Password?"}
            {step === 2 && "Enter Verification Code"}
            {step === 3 && "Create New Password"}
          </h1>
          <p className="text-xs sm:text-sm text-zinc-500 mt-1 leading-relaxed">
            {step === 1 && "Enter your email to receive a 6-digit reset code."}
            {step === 2 && `Enter the 6-digit code sent to ${email}`}
            {step === 3 && "Choose a strong password with at least 8 characters."}
          </p>
        </div>

        {/* Alerts */}
        {error && (
          <div className="mb-4 sm:mb-6 flex items-center gap-2 p-2.5 sm:p-3 rounded-xl text-xs sm:text-sm bg-rose-50 text-rose-700 border border-rose-200">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="mb-4 sm:mb-6 flex items-center gap-2 p-2.5 sm:p-3 rounded-xl text-xs sm:text-sm bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{success}</span>
          </div>
        )}

        {/* STEP 1: Email */}
        {step === 1 && (
          <form onSubmit={handleSendCode} className="space-y-4 sm:space-y-5">
            <div className="space-y-1.5 sm:space-y-2">
              <Label htmlFor="email" className="text-xs sm:text-sm text-zinc-700 font-medium">
                Email Address
              </Label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 shrink-0" />
                <Input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 h-10 sm:h-11 text-xs sm:text-sm rounded-xl border-zinc-200 focus-visible:ring-emerald-600 bg-white text-zinc-900"
                  required
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm md:text-base rounded-xl h-10 sm:h-12 flex items-center justify-center gap-2 shadow-sm shadow-emerald-900/10 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
              Send Reset Code
            </Button>
          </form>
        )}

        {/* STEP 2: OTP */}
        {step === 2 && (
          <form onSubmit={handleVerifyCode} className="space-y-4 sm:space-y-5">
            <div className="space-y-1.5 sm:space-y-2">
              <Label htmlFor="code" className="text-xs sm:text-sm text-zinc-700 font-medium">
                6-Digit Code
              </Label>
              <div className="relative">
                <KeyRound className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 shrink-0" />
                <Input
                  id="code"
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={6}
                  placeholder="123456"
                  value={code}
                  onChange={(e) => {
                    setCode(e.target.value.replace(/\D/g, ""))
                    setError("");
                    setSuccess("");
                  }}
                  className="pl-10 h-10 sm:h-11 text-center tracking-widest text-base sm:text-lg font-medium rounded-xl border-zinc-200 focus-visible:ring-emerald-600 bg-white text-zinc-900 font-mono"
                  required
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm md:text-base rounded-xl h-10 sm:h-12 flex items-center justify-center gap-2 shadow-sm shadow-emerald-900/10 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
              Verify Code
            </Button>

            <button
              type="button"
              onClick={() => {
                setError("");
                setSuccess("");
                setCode("");
                setNewPassword("");
                setConfirmPassword("");
                setStep(1);
              }}
              className="w-full text-center text-xs text-zinc-500 hover:text-emerald-700 cursor-pointer pt-1"
            >
              Didn't receive a code? Try another email
            </button>
          </form>
        )}

        {/* STEP 3: Password */}
        {step === 3 && (
          <form onSubmit={handleResetPassword} className="space-y-4 sm:space-y-5">
            <div className="space-y-1.5 sm:space-y-2">
              <Label htmlFor="newPassword" className="text-xs sm:text-sm text-zinc-700 font-medium">
                New Password
              </Label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 shrink-0" />
                <Input
                  id="newPassword"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="pl-10 pr-10 h-10 sm:h-11 text-xs sm:text-sm rounded-xl border-zinc-200 focus-visible:ring-emerald-600 bg-white text-zinc-900"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 p-1"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <p
                className={`text-xs sm:text-sm font-medium transition-colors ${newPassword.length === 0
                  ? "text-zinc-500"
                  : isPasswordValid
                    ? "text-emerald-600"
                    : "text-amber-500"
                  }`}
              >
                {newPassword.length === 0 && "Must be at least 8 characters"}

                {newPassword.length > 0 && !isLongEnough && (
                  `Too short! Add ${8 - newPassword.length} more characters.`
                )}

                {newPassword.length > 0 && isLongEnough && !hasLetterAndNumber && (
                  "Must contain one letter and one number."
                )}

                {isPasswordValid && "✓ Password looks good!"}
              </p>
            </div>

            <div className="space-y-1.5 sm:space-y-2">
              <Label htmlFor="confirmPassword" className="text-xs sm:text-sm text-zinc-700 font-medium">
                Confirm Password
              </Label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 shrink-0" />
                <Input
                  id="confirmPassword"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="pl-10 h-10 sm:h-11 text-xs sm:text-sm rounded-xl border-zinc-200 focus-visible:ring-emerald-600 bg-white text-zinc-900"
                  required
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm md:text-base rounded-xl h-10 sm:h-12 flex items-center justify-center gap-2 shadow-sm shadow-emerald-900/10 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
              Reset Password
            </Button>
          </form>
        )}

        {/* Footer */}
        <div className="mt-5 sm:mt-6 pt-3.5 sm:pt-4 border-t border-zinc-100 text-center">
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-zinc-500 hover:text-zinc-900 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            Back to login
          </Link>
        </div>
      </div>
    </div>
  );
}
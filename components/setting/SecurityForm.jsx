"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff, Pencil, Loader2, ShieldCheck, Key } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { Feedback } from "../comp/Feedback";

export default function SecurityForm() {
  const [showpasswordCurrent, setShowpasswordCurrent] = useState(false);
  const [showpasswordNew, setShowpasswordNew] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", message: "" });

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (feedback.message) setFeedback({ type: "", message: "" });
  };

  const handleCancel = () => {
    setForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
    setFeedback({ type: "", message: "" });
    setShowpasswordCurrent(false);
    setShowpasswordNew(false);
    setIsEditing(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback({ type: "", message: "" });

    // 1. Check for empty fields
    if (
      !form.currentPassword.trim() ||
      !form.newPassword.trim() ||
      !form.confirmPassword.trim()
    ) {
      setFeedback({
        type: "error",
        message: "All password fields are required.",
      });
      return;
    }

    // 2. Prevent using identical current & new password
    if (form.currentPassword === form.newPassword) {
      setFeedback({
        type: "error",
        message: "New password cannot be the same as your current password.",
      });
      return;
    }

    // 3. Confirm password match
    if (form.newPassword !== form.confirmPassword) {
      setFeedback({
        type: "error",
        message: "New password and confirmation password do not match.",
      });
      return;
    }

    // 4. Password complexity check (min 8 chars, 1 letter, 1 number)
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;
    if (!passwordRegex.test(form.newPassword)) {
      setFeedback({
        type: "error",
        message:
          "Password must be at least 8 characters long and contain at least one letter and one number.",
      });
      return;
    }

    try {
      setIsLoading(true);

      const res = await fetch("/api/settings/change-password", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentPassword: form.currentPassword,
          newPassword: form.newPassword,
          confirmPassword: form.confirmPassword,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to update password");
      }

      setFeedback({
        type: "success",
        message: "Password updated successfully!",
      });
      setForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
      setShowpasswordCurrent(false);
      setShowpasswordNew(false);
      setIsEditing(false);
    } catch (err) {
      setFeedback({
        type: "error",
        message: err.message || "Something went wrong.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 max-w-3xl w-full">
      <div className="border-b border-zinc-100 pb-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base sm:text-lg font-bold text-zinc-900">
            Security Settings
          </h2>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              if (isEditing) {
                handleCancel();
              } else {
                setIsEditing(true);
                setFeedback({ type: "", message: "" });
              }
            }}
            className="w-fit border-none hover:bg-emerald-50 cursor-pointer flex items-center gap-2"
          >
            <Pencil className="h-4 w-4 text-emerald-700" />
            <span className="text-sm font-semibold text-emerald-700">
              {isEditing ? "Cancel" : "Edit"}
            </span>
          </Button>
        </div>

        <p className="text-xs sm:text-sm text-zinc-500 mt-1">
          Manage your password and secure your account.
        </p>
      </div>

      {/* 1. Password Section */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-5 sm:gap-6">
        <div className="flex items-center gap-2">
          <Key className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-emerald-600 shrink-0" />
          <h3 className="text-sm sm:text-base font-semibold text-zinc-900">
            Change Password
          </h3>
        </div>

        {/* Current Password Field */}
        <div className="grid gap-2 sm:gap-3">
          <Label
            htmlFor="current_password"
            className="text-zinc-700 font-medium text-sm"
          >
            Current Password
          </Label>

          <div className="relative">
            <Input
              id="current_password"
              disabled={!isEditing}
              value={form.currentPassword}
              onChange={(e) => handleChange("currentPassword", e.target.value)}
              placeholder="••••••••"
              type={showpasswordCurrent ? "text" : "password"}
              className="border-zinc-200 focus-visible:ring-emerald-600 h-10 sm:h-11 focus-visible:ring-2 rounded-xl pr-11 disabled:opacity-60 disabled:bg-zinc-50"
            />
            <button
              type="button"
              disabled={!isEditing}
              onClick={() => setShowpasswordCurrent((prev) => !prev)}
              className={cn(
                "absolute right-3.5 sm:right-4.5 top-1/2 -translate-y-1/2 text-zinc-500 transition-colors",
                isEditing
                  ? "hover:text-zinc-700 cursor-pointer"
                  : "opacity-40 cursor-not-allowed hover:text-zinc-500 pointer-events-none"
              )}
            >
              {showpasswordCurrent ? (
                <Eye className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
              ) : (
                <EyeOff className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
              )}
            </button>
          </div>
        </div>

        {/* New & Confirm Password Grid */}
        <div className="grid grid-cols-1 2xs:grid-cols-2 gap-4 sm:gap-6">
          {/* New Password */}
          <div className="grid gap-2 sm:gap-3">
            <Label
              htmlFor="new_password"
              className="text-zinc-700 font-medium text-sm"
            >
              New Password
            </Label>

            <div className="relative">
              <Input
                id="new_password"
                disabled={!isEditing}
                value={form.newPassword}
                onChange={(e) => handleChange("newPassword", e.target.value)}
                placeholder="••••••••"
                type={showpasswordNew ? "text" : "password"}
                className="border-zinc-200 focus-visible:ring-emerald-600 h-10 sm:h-11 focus-visible:ring-2 rounded-xl pr-11 disabled:opacity-60 disabled:bg-zinc-50"
              />
              <button
                type="button"
                disabled={!isEditing}
                onClick={() => setShowpasswordNew((prev) => !prev)}
                className={cn(
                  "absolute right-3.5 sm:right-4.5 top-1/2 -translate-y-1/2 text-zinc-500 transition-colors",
                  isEditing
                    ? "hover:text-zinc-700 cursor-pointer"
                    : "opacity-40 cursor-not-allowed hover:text-zinc-500 pointer-events-none"
                )}
              >
                {showpasswordNew ? (
                  <Eye className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
                ) : (
                  <EyeOff className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
                )}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div className="grid gap-2 sm:gap-3">
            <Label
              htmlFor="confirm_password"
              className="text-zinc-700 font-medium text-sm"
            >
              Confirm New Password
            </Label>

            <Input
              id="confirm_password"
              disabled={!isEditing}
              value={form.confirmPassword}
              onChange={(e) => handleChange("confirmPassword", e.target.value)}
              placeholder="••••••••"
              type={showpasswordNew ? "text" : "password"}
              className="border-zinc-200 focus-visible:ring-emerald-600 h-10 sm:h-11 focus-visible:ring-2 rounded-xl pr-11 disabled:opacity-60 disabled:bg-zinc-50"
            />
          </div>
        </div>

        <p className="text-xs text-zinc-400">
          Min. 8 characters with at least a letter & number.
        </p>

        {/* Feedback Message */}
        {feedback.message && <Feedback feedback={feedback} />}

        {/* Save Actions */}
        <div className="flex flex-col 2xs:flex-row items-stretch 2xs:items-center gap-2 sm:gap-4 mt-2 sm:mt-4 pt-4 border-t border-zinc-100">
          <Button
            disabled={!isEditing || isLoading}
            type="submit"
            size="lg"
            className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl h-10 px-6 flex items-center justify-center gap-2 cursor-pointer"
          >
            {isLoading && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
            Update Password
          </Button>
          <Button
            disabled={isLoading || !isEditing}
            type="button"
            variant="outline"
            onClick={handleCancel}
            className="h-10 px-5 rounded-xl border border-zinc-200/80 bg-white hover:bg-zinc-50 text-zinc-700 hover:text-zinc-900 font-medium text-sm transition-all shadow-xs disabled:opacity-50 cursor-pointer"
          >
            Cancel
          </Button>
        </div>
      </form>

      <div className="h-px bg-zinc-100 w-full my-1 sm:my-2" />

      {/* 2. Two-Factor Authentication Section */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2 mb-1">
          <ShieldCheck className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-emerald-600 shrink-0" />
          <h3 className="text-sm sm:text-base font-semibold text-zinc-900">
            Two-Factor Authentication (2FA)
          </h3>
        </div>

        {/* Auth App Toggle */}
        <div className="flex items-center justify-between p-3.5 sm:p-4 border border-zinc-200 rounded-2xl bg-zinc-50/50 hover:bg-zinc-50 transition-colors gap-3">
          <div className="flex flex-col gap-1 pr-2 sm:pr-6">
            <Label
              htmlFor="2fa-app"
              className="text-zinc-900 font-bold text-xs sm:text-sm cursor-pointer"
            >
              Authenticator App
            </Label>
            <p className="text-xs sm:text-sm text-zinc-500">
              Secure your account with TOTP using apps like Google Authenticator or Authy.
            </p>
          </div>

          <Switch id="2fa-app" disabled className="shrink-0" />
        </div>

        {/* SMS Toggle */}
        <div className="flex items-center justify-between p-3.5 sm:p-4 border border-zinc-200 rounded-2xl bg-zinc-50/50 hover:bg-zinc-50 transition-colors gap-3">
          <div className="flex flex-col gap-1 pr-2 sm:pr-6">
            <Label
              htmlFor="2fa-sms"
              className="text-zinc-900 font-bold text-xs sm:text-sm cursor-pointer"
            >
              SMS Recovery
            </Label>
            <p className="text-xs sm:text-sm text-zinc-500">
              Receive a backup code via SMS if you lose access to your authenticator app.
            </p>
          </div>

          <Switch id="2fa-sms" disabled className="shrink-0" />
        </div>
      </div>
    </div>
  );
}
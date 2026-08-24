import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Lock, KeyRound, Eye, EyeOff, Pencil, Loader2 } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { ShieldCheck, Key } from "lucide-react";
import { cn } from '@/lib/utils';
import { FormError } from '../comp/ErrorMessage';



export default function SecurityForm() {

  const [showpasswordCurrent, setShowpasswordCurrent] = useState(false)
  const [showpasswordNew, setShowpasswordNew] = useState(false)
  const [isEditing, setIsEditing] = useState(false)

  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (error) setError("");
    if (success) setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    console.log(form.confirmPassword , form.newPassword , form.currentPassword)
    // Client-side quick checks
    if (!form.currentPassword || !form.newPassword || !form.confirmPassword) {
      setError("All password fields are required.");
      return;
    }


    if (form.newPassword !== form.confirmPassword) {
      setError("New password and confirmation password do not match.");
      return;
    }

    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;
    if (!passwordRegex.test(form.newPassword)) {
      setError("Password must be at least 8 characters long and contain at least one letter and one number.");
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

      setSuccess("Password updated successfully!");
      setForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
      setIsEditing(false);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  };


  return (
    <div className="flex flex-col gap-8 max-w-2xl">

      <div className='border-b border-zinc-100 pb-4 '>

        <div className=" flex items-center justify-between">
          <h2 className="text-lg font-bold text-zinc-900">Security Settings</h2>
          <Button onClick={() => { setIsEditing((prev) => !prev) }}
            variant='outline' className='w-fit border-none hover:bg-emerald-50 cursor-pointer flex items-center gap-2'>

            <Pencil className='h-4 w-4 text-emerald-700' />
            <span className='text-sm font-semibold text-emerald-700'>Edit</span>
          </Button>

        </div>

        <p className="text-sm text-zinc-500 mt-1">Manage your password and secure your account.</p>
      </div>

      {/* 1. Password Section */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">

        <div className="flex items-center gap-2 mb-2">
          <Key className="w-5 h-5 text-emerald-600" />
          <h3 className="text-base font-semibold text-zinc-900">Change Password</h3>
        </div>

        <div className="grid gap-3">

          <Label htmlFor="current_password" className="text-zinc-700 font-medium">Current Password</Label>

          <div className='relative '>
            <Input
              id="current_password"
              disabled={!isEditing}
              value={form.currentPassword}
              onChange={(e) => handleChange("currentPassword", e.target.value)}
              placeholder="••••••••"
              
              type={showpasswordCurrent ? "text" : "password"}
              className="border-zinc-200 focus-visible:ring-emerald-600 h-10 focus-visible:ring-2 rounded-xl pr-11"
            />
            <button
              type="button"
              disabled={!isEditing}
              onClick={() => setShowpasswordCurrent((prev) => !prev)}
              className={cn(
                "absolute right-4.5 top-1/2 -translate-y-1/2 text-zinc-500 transition-colors",
                isEditing
                  ? "hover:text-zinc-700 cursor-pointer"
                  : "opacity-40 cursor-not-allowed hover:text-zinc-500 pointer-events-none"
              )}
            >
              {showpasswordCurrent ? (
                <Eye className="h-4.5 w-4.5" />
              ) : (
                <EyeOff className="h-4.5 w-4.5" />
              )}
            </button>
          </div>

        </div>

        <div className="grid gap-3">
          <Label htmlFor="new_password" className="text-zinc-700 font-medium">New Password</Label>

          <div className='relative'>

            <Input
              id="new_password"
              disabled={!isEditing}
              value={form.newPassword}
              onChange={(e) => handleChange("newPassword", e.target.value)}
              placeholder="••••••••"
              type={showpasswordNew ? "text" : "password"}
              className="border-zinc-200 focus-visible:ring-emerald-600 h-10 focus-visible:ring-2 rounded-xl pr-11"
            />
            <button
              type="button"
              disabled={!isEditing}
              onClick={() => setShowpasswordNew((prev) => !prev)}
              className={cn(
                "absolute right-4.5 top-1/2 -translate-y-1/2 text-zinc-500 transition-colors",
                isEditing
                  ? "hover:text-zinc-700 cursor-pointer"
                  : "opacity-40 cursor-not-allowed hover:text-zinc-500 pointer-events-none"
              )}
            >
              {showpasswordNew ? (
                <Eye className="h-4.5 w-4.5" />
              ) : (
                <EyeOff className="h-4.5 w-4.5" />
              )}
            </button>
          </div>
          <p className="text-xs  text-zinc-400">
            Min. 8 characters with at least a letter & number.
          </p>

        </div>

        <div className="grid gap-3">
          <Label htmlFor="confirm_password" className="text-zinc-700 font-medium">Confirm New Password</Label>

          <Input
            id="confirm_password"
            disabled={!isEditing}
            value={form.confirmPassword}
              onChange={(e) => handleChange("confirmPassword", e.target.value)}
            placeholder="••••••••"
            type={showpasswordNew ? "text" : "password"}
            className="border-zinc-200 focus-visible:ring-emerald-600 h-10 focus-visible:ring-2 rounded-xl pr-11"
          />

        </div>

        <FormError message={error} />

        {success && (
          <div className="p-3 text-sm text-emerald-700 bg-emerald-50 border border-emerald-200/80 rounded-xl">
            {success}
          </div>
        )}

        <div className="pt-2">
          <Button
            disabled={!isEditing || isLoading}
            type="submit"
            className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl h-10 px-6 flex items-center gap-2 cursor-pointer"
          >
            {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
            Update Password
          </Button>
        </div>
      </form>

      <div className="h-px bg-zinc-100 w-full my-2"></div>

      {/* 2. Two-Factor Authentication Section */}
      <div className="flex flex-col gap-4">

        <div className="flex items-center gap-2 mb-2">
          <ShieldCheck className="w-5 h-5 text-emerald-600" />
          <h3 className="text-base font-semibold text-zinc-900">Two-Factor Authentication (2FA)</h3>
        </div>

        {/* Auth App Toggle */}
        <div className="flex items-center justify-between p-4 border border-zinc-200 rounded-2xl bg-zinc-50/50 hover:bg-zinc-50 transition-colors">

          <div className="flex flex-col gap-1 pr-6">
            <Label htmlFor="2fa-app" className="text-zinc-900 font-bold text-sm cursor-pointer">Authenticator App</Label>
            <p className="text-sm text-zinc-500">
              Secure your account with TOTP using apps like Google Authenticator or Authy.
            </p>
          </div>

          {/* The Shadcn Switch */}
          <Switch id="2fa-app" disabled />
        </div>

        {/* SMS Toggle */}
        <div className="flex items-center justify-between p-4 border border-zinc-200 rounded-2xl bg-zinc-50/50 hover:bg-zinc-50 transition-colors">
          <div className="flex flex-col gap-1 pr-6">
            <Label htmlFor="2fa-sms" className="text-zinc-900 font-bold text-sm cursor-pointer">SMS Recovery</Label>
            <p className="text-sm text-zinc-500">
              Receive a backup code via SMS if you lose access to your authenticator app.
            </p>
          </div>
          {/* We can disable switches just like buttons! */}
          <Switch id="2fa-sms" disabled />
        </div>

      </div>
    </div>
  );
}
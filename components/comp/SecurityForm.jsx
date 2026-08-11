import React from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { ShieldCheck, Key } from "lucide-react";

export default function SecurityForm() {
  return (
    <div className="flex flex-col gap-8 max-w-2xl">
      
      <div className="border-b border-zinc-100 pb-4">
        <h2 className="text-lg font-bold text-zinc-900">Security Settings</h2>
        <p className="text-sm text-zinc-500 mt-1">Manage your password and secure your account.</p>
      </div>

      {/* 1. Password Section */}
      <form className="flex flex-col gap-5">
        
        <div className="flex items-center gap-2 mb-2">
          <Key className="w-5 h-5 text-emerald-600" />
          <h3 className="text-base font-semibold text-zinc-900">Change Password</h3>
        </div>

        <div className="grid gap-3">
          <Label htmlFor="current_password" className="text-zinc-700 font-medium">Current Password</Label>
          <Input 
            id="current_password" 
            type="password" 
            className="border-zinc-200 focus-visible:ring-emerald-600 py-5 focus-visible:ring-2 rounded-xl" 
          />
        </div>

        <div className="grid gap-3">
          <Label htmlFor="new_password" className="text-zinc-700 font-medium">New Password</Label>
          <Input 
            id="new_password" 
            type="password" 
            className="border-zinc-200 focus-visible:ring-emerald-600 py-5 focus-visible:ring-2 rounded-xl" 
          />
        </div>

        <div className="grid gap-3">
          <Label htmlFor="confirm_password" className="text-zinc-700 font-medium">Confirm New Password</Label>
          <Input 
            id="confirm_password" 
            type="password" 
            className="border-zinc-200 focus-visible:ring-emerald-600 py-5 focus-visible:ring-2 rounded-xl" 
          />
        </div>

        <div className="pt-2">
          <Button disabled className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl py-4.75 px-6">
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
          <Switch id="2fa-app" />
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
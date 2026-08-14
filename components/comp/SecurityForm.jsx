import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Lock, KeyRound, Eye, EyeOff } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { ShieldCheck, Key } from "lucide-react";



export default function SecurityForm() {

  const [showpasswordCurrent, setShowpasswordCurrent] = useState(false)
  const [showpasswordNew, setShowpasswordNew] = useState(false)
  const [showpasswordConfirm, setShowpasswordConfirm] = useState(false)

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

          <div className='relative '>
            <Input
              id="current_password"
              type= { showpasswordCurrent ? "text" : "password"}
              className="border-zinc-200 focus-visible:ring-emerald-600 h-10 focus-visible:ring-2 rounded-xl pr-11"
            />
            <button type='button' className={"absolute right-4.5 top-1/2 -translate-y-1/2 hover:text-zinc-700 cursor-pointer text-zinc-500"}
              onClick={() => setShowpasswordCurrent(prev => !prev)}>
              {showpasswordCurrent ?
                <Eye className=' h-4.5 w-4.5 ' /> :
                <EyeOff className=' h-4.5 w-4.5 ' />
              }
            </button>
          </div>

        </div>

        <div className="grid gap-3">
          <Label htmlFor="new_password" className="text-zinc-700 font-medium">New Password</Label>

          <div className='relative'>

            <Input
              id="new_password"
              type={ showpasswordNew ? "text" : "password"}
              className="border-zinc-200 focus-visible:ring-emerald-600 h-10 focus-visible:ring-2 rounded-xl pr-11"
            />
            <button type='button' className={"absolute right-4.5 top-1/2 -translate-y-1/2 hover:text-zinc-700 cursor-pointer text-zinc-500"}
              onClick={() => setShowpasswordNew(prev => !prev)}>
              {showpasswordNew ?
                <Eye className=' h-4.5 w-4.5 ' /> :
                <EyeOff className=' h-4.5 w-4.5 ' />
              }
            </button>

          </div>

        </div>

        <div className="grid gap-3">
          <Label htmlFor="confirm_password" className="text-zinc-700 font-medium">Confirm New Password</Label>

          <div className='relative'>

            <Input
              id="confirm_password"
              type={ showpasswordConfirm ? "text" : "password"}
              className="border-zinc-200 focus-visible:ring-emerald-600 h-10 focus-visible:ring-2 rounded-xl pr-11"
            />
            <button type='button' className={"absolute right-4.5 top-1/2 -translate-y-1/2 hover:text-zinc-700 cursor-pointer text-zinc-500"}
              onClick={() => setShowpasswordConfirm(prev => !prev)}>
              {showpasswordConfirm ?
                <Eye className=' h-4.5 w-4.5 ' /> :
                <EyeOff className=' h-4.5 w-4.5 ' />
              }
            </button>
          </div>
        </div>

        <div className="pt-2">
          <Button disabled className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl h-10 px-6">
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
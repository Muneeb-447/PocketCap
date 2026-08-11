"use client"
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Pencil } from "lucide-react";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Sun, Moon, Monitor } from "lucide-react";

export default function PreferencesForm() {
    // Track the active theme selection for our custom UI
    const [theme, setTheme] = useState("system");

    return (
        <div className="flex flex-col gap-6 max-w-3xl border-none">

            <div className="border-b border-zinc-100 pb-4 mb-2">

                <div className='flex items-center justify-between'>
                    <h2 className="text-lg font-bold text-zinc-900">App Preferences</h2>
                    <Button variant='outline' className='w-fit border-none hover:bg-emerald-50 cursor-pointer flex items-center gap-2'>

                        <Pencil className='h-4 w-4 text-emerald-700' />
                        <span className='text-sm font-semibold text-emerald-700'>Edit</span>
                    </Button>
                </div>
                
                <p className="text-sm text-zinc-500 mt-1">Customize your currency, timezone, and dashboard appearance.</p>

            </div>

            <form className="flex flex-col gap-8">

                {/* 1. Currency Dropdown */}
                <div className="grid gap-3">
                    <Label className="text-zinc-700 font-medium">Primary Currency</Label>
                    <Select defaultValue="USD">
                        <SelectTrigger className="w-full h-12 py-4.5 rounded-xl border-zinc-200 focus:ring-emerald-600">
                            <SelectValue placeholder="Select a currency" />
                        </SelectTrigger>
                        <SelectContent className="rounded-xl border-zinc-200">
                            <SelectItem value="USD" className="rounded-lg">USD - US Dollar ($)</SelectItem>
                            <SelectItem value="EUR" className="rounded-lg">EUR - Euro (€)</SelectItem>
                            <SelectItem value="GBP" className="rounded-lg">GBP - British Pound (£)</SelectItem>
                            <SelectItem value="PKR" className="rounded-lg">PKR - Pakistani Rupee (Rs)</SelectItem>
                        </SelectContent>
                    </Select>
                    <p className="text-xs text-zinc-500">This currency will be used across all your dashboard charts and tables.</p>
                </div>

                {/* 2. Timezone Dropdown */}
                <div className="grid gap-3">
                    <Label className="text-zinc-700 font-medium">Timezone</Label>
                    <Select defaultValue="PKT">
                        <SelectTrigger className="w-full h-12 py-4.5 rounded-xl border-zinc-200 focus:ring-emerald-600">
                            <SelectValue placeholder="Select a timezone" />
                        </SelectTrigger>
                        <SelectContent className="rounded-xl border-zinc-200">
                            <SelectItem value="UTC" className="rounded-lg">UTC (Coordinated Universal Time)</SelectItem>
                            <SelectItem value="EST" className="rounded-lg">Eastern Standard Time (EST)</SelectItem>
                            <SelectItem value="GMT" className="rounded-lg">Greenwich Mean Time (GMT)</SelectItem>
                            <SelectItem value="PKT" className="rounded-lg">Pakistan Standard Time (PKT)</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                {/* 3. Theme Selector (Custom Card Layout) */}
                <div className="grid gap-3">
                    <Label className="text-zinc-700 font-medium mb-1">Appearance</Label>
                    <div className="grid grid-cols-3 gap-4">

                        {/* Light Mode Card */}
                        <button
                            type="button"
                            onClick={() => setTheme("light")}
                            className={`flex flex-col items-center gap-3 p-4 rounded-xl border-2 transition-all ${theme === "light" ? "border-emerald-600 bg-emerald-50 text-emerald-700" : "border-zinc-200 hover:border-zinc-300 text-zinc-600"
                                }`}
                        >
                            <Sun className="w-6 h-6" />
                            <span className="text-sm font-semibold">Light</span>
                        </button>

                        {/* Dark Mode Card */}
                        <button
                            type="button"
                            onClick={() => setTheme("dark")}
                            className={`flex flex-col items-center gap-3 p-4 rounded-xl border-2 transition-all ${theme === "dark" ? "border-emerald-600 bg-emerald-50 text-emerald-700" : "border-zinc-200 hover:border-zinc-300 text-zinc-600"
                                }`}
                        >
                            <Moon className="w-6 h-6" />
                            <span className="text-sm font-semibold">Dark</span>
                        </button>

                        {/* System Mode Card */}
                        <button
                            type="button"
                            onClick={() => setTheme("system")}
                            className={`flex flex-col items-center gap-3 p-4 rounded-xl border-2 transition-all ${theme === "system" ? "border-emerald-600 bg-emerald-50 text-emerald-700" : "border-zinc-200 hover:border-zinc-300 text-zinc-600"
                                }`}
                        >
                            <Monitor className="w-6 h-6" />
                            <span className="text-sm font-semibold">System</span>
                        </button>

                    </div>
                </div>

                {/* Save Actions */}
                <div className="flex items-center gap-4 mt-2 pt-6 border-t border-zinc-200">
                    <Button disabled className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl px-6 py-4.75">
                        Save Preferences
                    </Button>
                </div>

            </form>
        </div>
    );
}
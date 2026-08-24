"use client"
import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar as CalendarIcon, UploadCloud, Pencil, Loader2 } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import 'react-phone-number-input/style.css';
import PhoneInput, { getCountryCallingCode } from 'react-phone-number-input';
import { Mail } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FormError } from '../comp/ErrorMessage';
import useFinanceStore from '@/store/useFinanceStore';


export default function ProfileForm() {

  const [form, setForm] = useState({ firstName: "", lastName: "", dob: null, mobileNumber: "" })
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const user = useFinanceStore((state) => state.user);
  const updateUser = useFinanceStore((state) => state.updateUser);
  const [isEditing, setIsEditing] = useState(false)

  useEffect(() => {
    if (user) {
      setForm({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        dob: user.dateOfBirth ? new Date(user.dateOfBirth) : null,
        mobileNumber: user.mobileNumber || "",
      });
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Validation checks
    if (!form.firstName.trim() || !form.lastName.trim()) {
      setError("First and last names are required.");
      return;
    }

    if (!form.dob) {
      setError("Please select your date of birth.");
      return;
    }

    if (!form.mobileNumber.trim()) {
      setError("Please enter a valid mobile number.");
      return;
    }

    try {
      setIsLoading(true);

      const res = await fetch("/api/settings/profile", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstName: form.firstName.trim(),
          lastName: form.lastName.trim(),
          dob: form.dob,
          mobileNumber: form.mobileNumber,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to update profile");
      }

      // Success handling (e.g., toast notification, redirect, or state update)
      updateUser(form);

    } catch (err) {
      console.error("Submission error:", err);
      setError(err.message || "Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  };

  // 1. Build the custom replacement
  const CustomCountrySelect = ({ value, onChange, options, iconComponent: Icon , disabled }) => {
    return (
      <Select value={value} onValueChange={onChange} disabled={!isEditing}>

        {/* The Trigger: Compact, just the flag and the built-in Shadcn arrow */}
        <SelectTrigger className="w-fit h-full border-none shadow-none focus:ring-0 disabled:opacity-100 disabled:bg-zinc-100 bg-transparent px-2 gap-1 text-sm font-medium ">
          {value && Icon ? (
            /* 🟢 FIX: Added this flex wrapper to put them side-by-side */
            <div className="flex items-center gap-1.5">

              {/* The active flag inside its original tiny hidden-overflow box */}
              <div className="w-5 h-3.5 overflow-hidden shrink-0">
                <Icon country={value} label={value} />
              </div>

              {/* 🟢 FIX: Moved the span OUTSIDE the flag's box! */}
              <span className="text-zinc-600 font-medium">
                +{getCountryCallingCode(value)}
              </span>

            </div>
          ) : (
            // A gray placeholder box if no country is selected yet
            <div className="w-5 h-3.5 bg-zinc-200  shrink-0" />
          )}
        </SelectTrigger>

        {/* The Menu: Full width, showing flags and country names */}
        <SelectContent className="rounded-xl border-zinc-200 shadow-md w-full max-h-110 p-1  max-w-76">
          {options.map((option) => (
            <SelectItem
              key={option.value || "XX"}
              value={option.value}
              className="rounded-lg cursor-pointer"
            >
              <div className="flex items-center gap-2">
                {/* Renders the flag for this specific row */}
                {option.value && Icon && (
                  <div className="w-4.5 h-3.25 overflow-hidden  shrink-0">
                    <Icon country={option.value} label={option.label} />
                  </div>
                )}
                {/* Renders text like: "Pakistan +92" */}
                <span className="text-zinc-600 font-medium">
                  {option.label}
                </span>
              </div>
            </SelectItem>
          ))}
        </SelectContent>

      </Select>
    );
  };
  return (
    <div className="flex flex-col gap-6 max-w-3xl">

      <div className='flex items-center justify-between border-b border-zinc-100 pb-4 '>
        <h2 className="text-lg font-bold text-zinc-900  ">Profile Information</h2>

        <Button type="button" variant="outline" onClick={() => setIsEditing((prev) => !prev)} className="w-fit border-none hover:bg-emerald-50 cursor-pointer flex items-center gap-2">

          <Pencil className='h-4 w-4 text-emerald-700' />
          <span className='text-sm font-semibold text-emerald-700'>Edit</span>
        </Button>
      </div>

      {/* 2. Personal Information Form */}
      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-6">

        {/* Name Field */}
        <div className="grid gap-3">
          <Label htmlFor="firstName" className="text-zinc-700 font-medium">First Name</Label>
          <Input
            id="firstName"
            disabled={!isEditing}
            value={form.firstName ?? ""}
            onChange={(e) => setForm((prev) => ({ ...prev, firstName: e.target.value }))}
            className="border-zinc-200 focus-visible:ring-emerald-600 py-5  focus-visible:ring-2 rounded-xl"
          />
        </div>

        {/*Last Name Field */}
        <div className="grid gap-3">
          <Label htmlFor="lastName" className="text-zinc-700 font-medium">Last Name</Label>
          <Input
            id="lastName"
            disabled={!isEditing}
            value={form.lastName ?? ""}
            onChange={(e) => setForm((prev) => ({ ...prev, lastName: e.target.value }))}
            className="border-zinc-200 focus-visible:ring-emerald-600 py-5  focus-visible:ring-2 rounded-xl"
          />
        </div>


        {/* Date of Birth Field */}
        <div className="grid gap-3">
          <Label className="text-zinc-700 font-medium">Date of Birth</Label>
          <Popover>

            <PopoverTrigger
              disabled={!isEditing}
              className={cn(
                "flex items-center w-full justify-start text-left font-normal py-2 text-sm px-4 border border-zinc-200 focus-visible:outline-none focus-visible:ring-emerald-600 focus-visible:ring-2 rounded-xl bg-white hover:bg-zinc-50 transition-colors",
                !form.dob && "text-zinc-500",
                !isEditing && "opacity-60 bg-zinc-100 cursor-not-allowed pointer-events-none "
              )}
            >
              <CalendarIcon className="mr-3 h-4 w-4 text-zinc-500" />
              {form.dob ? format(form.dob, "MMMM d, yyyy") : <span>Select a date</span>}
            </PopoverTrigger>

            <PopoverContent className="w-auto p-0 rounded-xl border-zinc-200 shadow-md" align="start">
              <Calendar
                mode="single"

                selected={form.dob ?? undefined}
                onSelect={(selectedDate) => {
                  setForm((prev) => ({ ...prev, dob: selectedDate }));
                }}
                disabled={(date) => date > new Date() || date < new Date("1900-01-01")}
                initialFocus
                className="p-3"
                captionLayout="dropdown"
                fromYear={1900}
                toYear={new Date().getFullYear()}
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* 3. The New International Phone Field */}
        <div className="grid gap-3 max-w-sm relative">
          <Label htmlFor="mobile" className="text-zinc-700 font-medium">
            Mobile Number
          </Label>

          {/* We use focus-within on this wrapper to give the whole box the Emerald ring when typing! */}
          <div className={cn(
            "flex items-center justify-center border border-zinc-200 rounded-xl px-1 bg-white text-sm transition-all",
            isEditing
              ? "focus-within:ring-2 focus-within:ring-emerald-600 focus-within:border-emerald-600"
              : "opacity-50 bg-zinc-50 "
          )}>
            <PhoneInput
              id="mobile"
              disabled={!isEditing}
              placeholder="300 1234567"
              defaultCountry="PK" // Auto-selects Pakistan flag by default!
              value={form.mobileNumber ?? ""}
              onChange={(value) => setForm((prev) => ({ ...prev, mobileNumber: value || "", }))}
              countrySelectComponent={CustomCountrySelect}
              // We strip the default borders off the input so our wrapper handles the styling
              className="w-full h-10  [&>input]:border-none [&>input]:px-1 [&>input]:focus:ring-0 [&>input]:bg-transparent [&>input]:h-full [&>input]:outline-none [&>input]:w-full disabled:cursor-not-allowed"
            />
          </div>

          <p className="text-xs absolute text-zinc-500 translate-y-1 top-1/1">
            We will send a verification code to this number.
          </p>

        </div>

        {/* Email Field */}
        <div className="grid gap-3 col-span-2">
          <Label htmlFor="email" className="text-zinc-700 font-medium">Email Address</Label>

          <div className='relative '>
            <Mail className='absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500' />
            <Input
              id="email"
              type="email"
              disabled={true}
              value={user?.email ?? ""}
              readOnly
              className="border-zinc-200 pl-11 focus-visible:ring-emerald-600 py-5  focus-visible:ring-2 rounded-xl"
            />
          </div>
        </div>

        <FormError message={error} />
        {/* Save Actions */}
        <div className="flex items-center gap-4 mt-4 pt-4  border-t border-zinc-100 col-span-2">
          <Button disabled={isLoading || !isEditing} type="submit" size='lg' className="bg-emerald-600 h-10 hover:bg-emerald-700 text-white rounded-xl px-6">
            {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
            Save Changes
          </Button>
          <Button disabled={isLoading || !isEditing}  type="button" size='lg' variant="ghost" className="text-zinc-500 hover:text-zinc-900 rounded-xl border-zinc-400 px-4">
            Cancel
          </Button>
        </div>

      </form>
    </div>
  );
}
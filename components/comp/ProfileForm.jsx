"use client"
import React, { useState, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar as CalendarIcon, UploadCloud, Pencil } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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

export default function ProfileForm() {

  const fileInputRef = useRef(null);
  const handleUploadClick = () => {
    fileInputRef.current?.click();

  }

  const handleFileChange = (event) => {
    const file = event.target.files[0]
    if (file) {
      console.log("File selected:", file.name);
      // Here is where you would upload it to your database/server!
    }
  }
  const [dob, setDob] = useState(new Date("2007-08-04"));
  const [phone, setPhone] = useState()

  // 1. Build the custom replacement
  const CustomCountrySelect = ({ value, onChange, options, iconComponent: Icon }) => {
    return (
      <Select value={value} onValueChange={onChange}>

        {/* The Trigger: Compact, just the flag and the built-in Shadcn arrow */}
        <SelectTrigger className="w-fit h-full border-none shadow-none focus:ring-0 bg-transparent px-2 gap-1 text-sm font-medium">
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
                  +{getCountryCallingCode(value)}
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

        <Button variant='outline' className='w-fit border-none hover:bg-emerald-50 cursor-pointer flex items-center gap-2'>

          <Pencil className='h-4 w-4 text-emerald-700' />
          <span className='text-sm font-semibold text-emerald-700'>Edit</span>
        </Button>
      </div>

      {/* 1. Avatar Upload Section */}
      <div className="flex items-center gap-6 my-5">

        <Avatar className="h-24 w-24 border-2 border-zinc-100">
          <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />

          <AvatarFallback className="bg-emerald-100 text-emerald-700 text-2xl font-bold">
            MR
          </AvatarFallback>
        </Avatar>

        <div className="flex flex-col gap-3">

          <div className="flex gap-3">

            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              className="hidden"
              accept="image/png, image/jpeg"
            />
            {/* 5. THE BEAUTIFUL BUTTON */}
            <Button
              type="button" // Important so it doesn't submit the main form!
              onClick={handleUploadClick}
              variant="outline"
              className="h-9 px-4 border-zinc-200 text-zinc-700 hover:bg-zinc-50 font-medium"
            >
              <UploadCloud className="w-4 h-4 mr-2 text-zinc-500" />
              Upload New
            </Button>

            <Button variant="ghost" className="h-9 px-4 text-red-600 hover:text-red-700 hover:bg-red-50 font-medium">
              Remove
            </Button>

          </div>

          <p className="text-xs text-zinc-500">
            Recommended size: 256x256px | Maximum size: 2MB.
          </p>

        </div>

      </div>

      <div className="h-px bg-zinc-100 w-full my-2"></div>

      {/* 2. Personal Information Form */}
      <form className="grid grid-cols-2 gap-6">

        {/* Name Field */}
        <div className="grid gap-3">
          <Label htmlFor="fullName" className="text-zinc-700 font-medium">First Name</Label>
          <Input
            id="fullName"
            defaultValue="Muneeb ur Rehman"
            className="border-zinc-200 focus-visible:ring-emerald-600 py-5  focus-visible:ring-2 rounded-xl"
          />
        </div>

        {/*Last Name Field */}
        <div className="grid gap-3">
          <Label htmlFor="fullName" className="text-zinc-700 font-medium">Last Name</Label>
          <Input
            id="fullName"
            defaultValue="Muneeb ur Rehman"
            className="border-zinc-200 focus-visible:ring-emerald-600 py-5  focus-visible:ring-2 rounded-xl"
          />
        </div>


        {/* Date of Birth Field */}
        <div className="grid gap-3">
          <Label className="text-zinc-700 font-medium">Date of Birth</Label>
          <Popover>


            <PopoverTrigger
              className={cn(
                "flex items-center w-full justify-start text-left font-normal py-2 text-sm px-4 border border-zinc-200 focus-visible:outline-none focus-visible:ring-emerald-600 focus-visible:ring-2 rounded-xl bg-white hover:bg-zinc-50 transition-colors",
                !dob && "text-zinc-500"
              )}
            >
              <CalendarIcon className="mr-3 h-4 w-4 text-zinc-500" />
              {dob ? format(dob, "MMMM d, yyyy") : <span>Select a date</span>}
            </PopoverTrigger>

            <PopoverContent className="w-auto p-0 rounded-xl border-zinc-200 shadow-md" align="start">
              <Calendar
                mode="single"
                selected={dob}
                onSelect={setDob}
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
          <div className="flex items-center justify-center border border-zinc-200 rounded-xl px-1 bg-white focus-within:ring-2 text-sm focus-within:ring-emerald-600 focus-within:border-emerald-600 transition-all">
            <PhoneInput
              id="mobile"
              placeholder="300 1234567"
              defaultCountry="PK" // Auto-selects Pakistan flag by default!
              value={phone}
              onChange={setPhone}
              countrySelectComponent={CustomCountrySelect}
              // We strip the default borders off the input so our wrapper handles the styling
              className="w-full h-10 [&>input]:border-none [&>input]:px-1 [&>input]:focus:ring-0 [&>input]:bg-transparent [&>input]:h-full [&>input]:outline-none [&>input]:w-full"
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
              defaultValue="muneeb@example.com"
              className="border-zinc-200 pl-11 focus-visible:ring-emerald-600 py-5  focus-visible:ring-2 rounded-xl"
            />
          </div>
        </div>

        {/* Save Actions */}
        <div className="flex items-center gap-4 mt-4 pt-4  border-t border-zinc-100 col-span-2">
          <Button size='lg' disabled={true} className="bg-emerald-600 h-10 hover:bg-emerald-700 text-white rounded-xl px-6">
            Save Changes
          </Button>
          <Button type="button" size='lg' disabled={true} variant="ghost" className="text-zinc-500 hover:text-zinc-900 rounded-xl border-zinc-400 px-4">
            Cancel
          </Button>
        </div>

      </form>
    </div>
  );
}
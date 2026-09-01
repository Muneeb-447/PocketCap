"use client";
import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar as CalendarIcon, Pencil, Loader2, Mail } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import "react-phone-number-input/style.css";
import PhoneInput, { getCountryCallingCode, isValidPhoneNumber } from "react-phone-number-input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import { Feedback } from "../comp/Feedback";
import useFinanceStore from "@/store/useFinanceStore";

export default function ProfileForm() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    dob: null,
    mobileNumber: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", message: "" });
  const user = useFinanceStore((state) => state.user);
  const updateUser = useFinanceStore((state) => state.updateUser);
  const [isEditing, setIsEditing] = useState(false);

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
    setFeedback({ type: "", message: "" });

    const trimmedFirst = form.firstName.trim();
    const trimmedLast = form.lastName.trim();

    // 1. Name checks
    if (!trimmedFirst || !trimmedLast) {
      setFeedback({
        type: "error",
        message: "First and last names are required.",
      });
      return;
    }

    // 2. Date of birth check
    if (!form.dob || !(form.dob instanceof Date) || isNaN(form.dob.getTime())) {
      setFeedback({
        type: "error",
        message: "Please select a valid date of birth.",
      });
      return;
    }

    // 3. Mobile number check
    if (!form.mobileNumber || !form.mobileNumber.trim()) {
      setFeedback({
        type: "error",
        message: "Please enter your mobile number.",
      });
      return;
    }

    if (form.mobileNumber && !isValidPhoneNumber(form.mobileNumber)) {
      setFeedback({
        type: "error",
        message: "Please enter a valid international mobile number.",
      });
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
          firstName: trimmedFirst,
          lastName: trimmedLast,
          dob: form.dob.toISOString(),
          dateOfBirth: form.dob.toISOString(),
          mobileNumber: form.mobileNumber,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to update profile");
      }

      updateUser({
        ...user, ...data.user,
      });

      setFeedback({
        type: "success",
        message: "Profile updated successfully.",
      });
      setIsEditing(false);
    } catch (err) {
      console.error("Submission error:", err);
      setFeedback({
        type: "error",
        message: err.message || "Something went wrong.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    if (user) {
      setForm({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        dob: user.dateOfBirth ? new Date(user.dateOfBirth) : null,
        mobileNumber: user.mobileNumber || "",
      });
    }
    setFeedback({ type: "", message: "" });
    setIsEditing(false);
  };

  // 1. Build the custom replacement
  const CustomCountrySelect = ({
    value,
    onChange,
    options,
    iconComponent: Icon,
  }) => {
    return (
      <Select value={value} onValueChange={onChange} disabled={!isEditing}>
        {/* The Trigger: Compact, just the flag and the built-in Shadcn arrow */}
        <SelectTrigger className="w-fit h-full border-none shadow-none focus:ring-0 disabled:opacity-100 disabled:bg-zinc-100 bg-transparent px-2 gap-1 text-sm font-medium">
          {value && Icon ? (
            <div className="flex items-center gap-1.5">
              <div className="w-5 h-3.5 overflow-hidden shrink-0">
                <Icon country={value} label={value} />
              </div>
              <span className="text-zinc-600 font-medium">
                +{getCountryCallingCode(value)}
              </span>
            </div>
          ) : (
            <div className="w-5 h-3.5 bg-zinc-200 shrink-0" />
          )}
        </SelectTrigger>

        {/* The Menu: Full width, showing flags and country names */}
        <SelectContent className="rounded-xl border-zinc-200 shadow-md w-full max-h-110 p-1 max-w-76">
          {options.map((option) => (
            <SelectItem
              key={option.value || "XX"}
              value={option.value}
              className="rounded-lg cursor-pointer"
            >
              <div className="flex items-center gap-2">
                {option.value && Icon && (
                  <div className="w-4.5 h-3.25 overflow-hidden shrink-0">
                    <Icon country={option.value} label={option.label} />
                  </div>
                )}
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
    <div className="flex flex-col gap-6 max-w-3xl w-full">
      <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
        <h2 className="text-base sm:text-lg font-bold text-zinc-900">
          Profile Information
        </h2>

        <Button
          type="button"
          variant="outline"  disabled={isEditing} 
          onClick={() => {
            setIsEditing((prev) => !prev);
            setFeedback({ type: "", message: "" });
          }}
          className="w-fit border-none hover:bg-emerald-50 cursor-pointer flex items-center gap-2"
        >
          <Pencil className="h-4 w-4 text-emerald-700" />
          <span className="text-sm font-semibold text-emerald-700">
            {isEditing ? "Editing" : "Edit"}
          </span>
        </Button>
      </div>

      {/* 2. Personal Information Form */}
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 2xs:grid-cols-2 gap-4 sm:gap-6"
      >
        {/* Name Field */}
        <div className="grid gap-2 sm:gap-3">
          <Label htmlFor="firstName" className="text-zinc-700 font-medium text-sm">
            First Name
          </Label>
          <Input
            id="firstName"
            disabled={!isEditing}
            value={form.firstName ?? ""}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, firstName: e.target.value }))
            }
            className="border-zinc-200 focus-visible:ring-emerald-600 py-5 focus-visible:ring-2 rounded-xl"
          />
        </div>

        {/* Last Name Field */}
        <div className="grid gap-2 sm:gap-3">
          <Label htmlFor="lastName" className="text-zinc-700 font-medium text-sm">
            Last Name
          </Label>
          <Input
            id="lastName"
            disabled={!isEditing}
            value={form.lastName ?? ""}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, lastName: e.target.value }))
            }
            className="border-zinc-200 focus-visible:ring-emerald-600 py-5 focus-visible:ring-2 rounded-xl"
          />
        </div>

        {/* Date of Birth Field */}
        <div className="grid gap-2 sm:gap-3">
          <Label className="text-zinc-700 font-medium text-sm">Date of Birth</Label>
          <Popover>
            <PopoverTrigger
              disabled={!isEditing}
              className={cn(
                "flex items-center w-full justify-start text-left font-normal py-2.5 text-sm px-4 border border-zinc-200 focus-visible:outline-none focus-visible:ring-emerald-600 focus-visible:ring-2 rounded-xl bg-white hover:bg-zinc-50 transition-colors h-10 sm:h-11",
                !form.dob && "text-zinc-500",
                !isEditing &&
                "opacity-60 bg-zinc-100 cursor-not-allowed pointer-events-none"
              )}
            >
              <CalendarIcon className="mr-3 h-4 w-4 text-zinc-500 shrink-0" />
              <span className="truncate">
                {form.dob ? (
                  format(form.dob, "MMMM d, yyyy")
                ) : (
                  <span>Select a date</span>
                )}
              </span>
            </PopoverTrigger>

            <PopoverContent
              className="w-auto p-0 rounded-xl border-zinc-200 shadow-md"
              align="start"
            >
              <Calendar
                mode="single"
                selected={form.dob ?? undefined}
                onSelect={(selectedDate) => {
                  setForm((prev) => ({ ...prev, dob: selectedDate }));
                }}
                disabled={(date) =>
                  date > new Date() || date < new Date("1900-01-01")
                }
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
        <div className="grid gap-2 sm:gap-3">
          <Label htmlFor="mobile" className="text-zinc-700 font-medium text-sm">
            Mobile Number
          </Label>

          <div
            className={cn(
              "flex items-center justify-center border border-zinc-200 rounded-xl px-1 bg-white text-sm transition-all h-10 sm:h-11",
              isEditing
                ? "focus-within:ring-2 focus-within:ring-emerald-600 focus-within:border-emerald-600"
                : "opacity-50 bg-zinc-50"
            )}
          >
            <PhoneInput
              id="mobile"
              disabled={!isEditing}
              placeholder="300 1234567"
              defaultCountry="PK"
              value={form.mobileNumber ?? ""}
              onChange={(value) =>
                setForm((prev) => ({ ...prev, mobileNumber: value || "" }))
              }
              countrySelectComponent={CustomCountrySelect}
              className="w-full h-full [&>input]:border-none [&>input]:px-1 [&>input]:focus:ring-0 [&>input]:bg-transparent [&>input]:h-full [&>input]:outline-none [&>input]:w-full disabled:cursor-not-allowed"
            />
          </div>

        </div>

        {/* Email Field */}
        <div className="grid gap-2 sm:gap-3 col-span-1 2xs:col-span-2">
          <Label htmlFor="email" className="text-zinc-700 font-medium text-sm">
            Email Address
          </Label>

          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500 pointer-events-none" />
            <Input
              id="email"
              type="email"
              disabled={true}
              value={user?.email ?? ""}
              readOnly
              className="border-zinc-200 pl-11 focus-visible:ring-emerald-600 py-5 focus-visible:ring-2 rounded-xl"
            />
          </div>
        </div>

        {/* Feedback Message */}
        {feedback.message && (
          <div className="col-span-1 sm:col-span-2">
            <Feedback feedback={feedback} />
          </div>
        )}

        {/* Save Actions */}
        <div className="flex flex-col 2xs:flex-row items-stretch 2xs:items-center gap-2 sm:gap-4 mt-2 sm:mt-4 pt-4 border-t border-zinc-100 col-span-1 2xs:col-span-2">
          <Button
            disabled={isLoading || !isEditing}
            type="submit"
            size="lg"
            className="bg-emerald-600 h-10 hover:bg-emerald-700 text-white rounded-xl px-6 cursor-pointer"
          >
            {isLoading && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
            Save Changes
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
    </div>
  );
}
import React from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { UploadCloud } from "lucide-react";

export default function ProfileForm() {
  return (
    <div className="flex flex-col gap-6 max-w-2xl">
      
      <div>
        <h2 className="text-lg font-bold text-zinc-900 border-b border-zinc-100 pb-4 mb-6">Profile Information</h2>
      </div>

      {/* 1. Avatar Upload Section */}
      <div className="flex items-center gap-6">
        <Avatar className="h-24 w-24 border-2 border-zinc-100">
          <AvatarFallback className="bg-emerald-100 text-emerald-700 text-2xl font-bold">
            MR
          </AvatarFallback>
        </Avatar>
        
        <div className="flex flex-col gap-2">
          <div className="flex gap-3">
            <Button variant="outline" className="h-9 px-4 border-zinc-200 text-zinc-700 hover:bg-zinc-50 font-medium">
              <UploadCloud className="w-4 h-4 mr-2 text-zinc-500" />
              Upload New
            </Button>
            <Button variant="ghost" className="h-9 px-4 text-red-600 hover:text-red-700 hover:bg-red-50 font-medium">
              Remove
            </Button>
          </div>
          <p className="text-xs text-zinc-500">
            Recommended size is 256x256px. Maximum file size is 5MB.
          </p>
        </div>
      </div>

      <div className="h-px bg-zinc-100 w-full my-2"></div>

      {/* 2. Personal Information Form */}
      <form className="flex flex-col gap-5">
        
        {/* Name Field */}
        <div className="grid gap-2">
          <Label htmlFor="fullName" className="text-zinc-700 font-medium">Full Name</Label>
          <Input 
            id="fullName" 
            defaultValue="Muneeb ur Rehman" 
            className="border-zinc-200 focus-visible:ring-emerald-600 rounded-xl"
          />
        </div>

        {/* Email Field */}
        <div className="grid gap-2">
          <Label htmlFor="email" className="text-zinc-700 font-medium">Email Address</Label>
          <Input 
            id="email" 
            type="email" 
            defaultValue="muneeb@example.com" 
            className="border-zinc-200 focus-visible:ring-emerald-600 rounded-xl"
          />
        </div>

        {/* Save Actions */}
        <div className="flex items-center gap-4 mt-4 pt-4 border-t border-zinc-100">
          <Button className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl px-6">
            Save Changes
          </Button>
          <Button type="button" variant="ghost" className="text-zinc-500 hover:text-zinc-900 rounded-xl">
            Cancel
          </Button>
        </div>

      </form>
    </div>
  );
}
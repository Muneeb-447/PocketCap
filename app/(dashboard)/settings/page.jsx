"use client"
import React, { useState } from 'react';
import { User, Bell, Shield, Settings2 } from "lucide-react";
import ProfileForm from '@/components/comp/ProfileForm';
import PreferencesForm from '@/components/comp/PreferencesForm';
import SecurityForm from '@/components/comp/SecurityForm';

export default function SettingsPage() {
  // We use state to track which tab is currently active
  const [activeTab, setActiveTab] = useState("profile");

  // Our vertical navigation menu
  const menuItems = [
    { id: "profile", label: "Profile", icon: User },
    { id: "preferences", label: "Preferences", icon: Settings2 },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "security", label: "Security", icon: Shield },
  ];

  return (
    <div className="  gap-8 max-w-5xl mx-auto w-full px-12 py-6">

      {/* The Layout Grid: Sidebar on the left, Content on the right */}
      <div className="flex flex-col gap-8 items-start w-full">
        
        {/* Left Side: Vertical Navigation */}
        <nav className="flex items-center justify-between  w-full">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = (activeTab === item.id);
            
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors text-left
                  ${isActive 
                    ? "bg-emerald-50 text-emerald-700" 
                    : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
                  }
                `}
              >
                <Icon className={`w-4 h-4 ${isActive ? "text-emerald-600" : "text-zinc-400"}`} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Side: The Content Area */}
        <div className="bg-white  p-6 w-full min-h-100">
          
          {activeTab === "profile" && (
            <div>

               <ProfileForm />
            </div>
          )}

          {activeTab === "preferences" && (
            <div>
               <PreferencesForm />
            </div>
          )}

          {activeTab === "security" && (
            <div>
               <SecurityForm />
            </div>
          )}
          
          {/* Add the other tabs later! */}
          
        </div>
      </div>
    </div>
  );
}
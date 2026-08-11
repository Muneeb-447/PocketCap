"use client"
import React, { useState } from 'react';
import { User, Bell, Shield, Settings2 } from "lucide-react";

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
    <div className="flex flex-col gap-8 max-w-5xl mx-auto w-full">
      
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-zinc-900">Settings</h1>
        <p className="text-sm text-zinc-500 mt-1">Manage your account settings and preferences.</p>
      </div>

      {/* The Layout Grid: Sidebar on the left, Content on the right */}
      <div className="grid grid-cols-1 md:grid-cols-[250px_1fr] gap-8 items-start">
        
        {/* Left Side: Vertical Navigation */}
        <nav className="flex flex-col gap-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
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
        <div className="bg-white border border-zinc-200 rounded-2xl p-6 min-h-[400px]">
          
          {activeTab === "profile" && (
            <div>
               <h2 className="text-lg font-bold text-zinc-900 border-b border-zinc-100 pb-4 mb-4">Profile Information</h2>
               <p className="text-zinc-500">Profile form goes here...</p>
            </div>
          )}

          {activeTab === "preferences" && (
            <div>
               <h2 className="text-lg font-bold text-zinc-900 border-b border-zinc-100 pb-4 mb-4">App Preferences</h2>
               <p className="text-zinc-500">Currency and theme selectors go here...</p>
            </div>
          )}
          
          {/* Add the other tabs later! */}
          
        </div>
      </div>
    </div>
  );
}
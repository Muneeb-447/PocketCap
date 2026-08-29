"use client";

import React, { Suspense } from "react";
import { User, Shield, Settings2 } from "lucide-react";
import ProfileForm from "@/components/setting/ProfileForm";
import PreferencesForm from "@/components/setting/PreferencesForm";
import SecurityForm from "@/components/setting/SecurityForm";
import { useRouter, useSearchParams } from "next/navigation";

function SettingsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeTab = searchParams.get("tab") || "profile";

  const handleTabChange = (val) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("tab", val);
    router.replace(`?${params.toString()}`, { scroll: false });
  };

  const menuItems = [
    { id: "profile", label: "Profile", icon: User },
    { id: "preferences", label: "Preferences", icon: Settings2 },
    { id: "security", label: "Security", icon: Shield },
  ];

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 py-4 sm:py-6">
      <div className="flex flex-col gap-6 sm:gap-8 items-start w-full">
        
        {/* Navigation bar with smooth horizontal scroll on small screens */}
        <div className="w-full overflow-x-auto no-scrollbar flex-col flex items-center pb-1">
          <nav className="flex items-center justify-between gap-1 sm:gap-2 max-w-3xl w-full">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => handleTabChange(item.id)}
                  className={`flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-colors text-left shrink-0 whitespace-nowrap cursor-pointer ${
                    isActive
                      ? "bg-emerald-50 text-emerald-700"
                      : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? "text-emerald-600" : "text-zinc-400"
                    }`}
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Content Area */}
        <div className="bg-white p-4 sm:p-6 w-full min-h-[400px] rounded-2xl border border-zinc-200/80 shadow-xs">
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
        </div>
      </div>
    </div>
  );
}

export default function SettingsPage() {
  return (
    <Suspense fallback={<div className="w-full max-w-5xl mx-auto px-4 py-6 min-h-[400px]" />}>
      <SettingsContent />
    </Suspense>
  );
}
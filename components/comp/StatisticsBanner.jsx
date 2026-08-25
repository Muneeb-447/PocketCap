"use client";

import { useCountUp } from "@/hooks/use-count-up";

export function StatsBanner() {
  // Animated metric counters
  const calculationDelay = useCountUp(0);
  const dataPrivacy = useCountUp(100);
  const setupMinutes = useCountUp(3);
  const uptimeHours = useCountUp(24);

  return (
    <div className="border-y border-zinc-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 2x2 grid on mobile/tablet, 1x4 on desktop with smart cross-borders */}
        <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-zinc-200/70">
          
          {/* Stat 1: Speed */}
          <div className="flex flex-col items-center justify-center gap-1 sm:gap-2 px-3 sm:px-6 py-5 sm:py-6 text-center border-r border-zinc-200/70 ">
            <h4 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-zinc-900 tracking-tight tabular-nums">
              {calculationDelay.toLocaleString()}
              <span className="text-emerald-600">s</span>
            </h4>
            <p className="text-[11px] sm:text-xs md:text-sm font-semibold text-zinc-500 uppercase tracking-wide">
              Manual Math Delay
            </p>
          </div>

          {/* Stat 2: Privacy */}
          <div className="flex flex-col items-center justify-center gap-1 sm:gap-2 px-3 sm:px-6 py-5 sm:py-6 text-center">
            <h4 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-zinc-900 tracking-tight tabular-nums">
              {dataPrivacy.toLocaleString()}
              <span className="text-emerald-600">%</span>
            </h4>
            <p className="text-[11px] sm:text-xs md:text-sm font-semibold text-zinc-500 uppercase tracking-wide">
              Data Privacy & Control
            </p>
          </div>

          {/* Stat 3: Setup Speed */}
          <div className="flex flex-col items-center justify-center gap-1 sm:gap-2 px-3 sm:px-6 py-5 sm:py-6 text-center border-r border-zinc-200/70 ">
            <h4 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-zinc-900 tracking-tight tabular-nums">
              {setupMinutes.toLocaleString()}
              <span className="text-emerald-600">-Min</span>
            </h4>
            <p className="text-[11px] sm:text-xs md:text-sm font-semibold text-zinc-500 uppercase tracking-wide">
              Fast Setup Time
            </p>
          </div>

          {/* Stat 4: Live Tracking */}
          <div className="flex flex-col items-center justify-center gap-1 sm:gap-2 px-3 sm:px-6 py-5 sm:py-6.5 text-center">
            <h4 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-zinc-900 tracking-tight tabular-nums">
              {uptimeHours.toLocaleString()}
              <span className="text-emerald-600">/7</span>
            </h4>
            <p className="text-[11px] sm:text-xs md:text-sm font-semibold text-zinc-500 uppercase tracking-wide">
              Live Budget Tracking
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
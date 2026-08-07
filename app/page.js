import { Button } from "@/components/ui/button"
import { Utensils, Sparkles, FileX } from "lucide-react";
import { ArrowRight, Play } from "lucide-react";
import { CurvyCheck } from "@/components/ui/curvy-check";
import { AnimatedWidget } from "@/components/comp/AnimatedWidget";
import { StatsBanner } from "@/components/comp/StatisticsBanner";
import { FeaturesGrid } from "@/components/comp/FeatureCards";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col  bg-slate-50">

      {/* Container to center everything and set max width */}
      <div className="max-w-7xl mx-auto px-6 lg:px-20 flex flex-col lg:flex-row items-center w-full gap-10 py-20">

        {/* LEFT SIDE: Hero Text (No longer a Card) */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center space-y-8">

          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Your finances, <br />
              <span className="text-blue-600">without</span> the noise.
            </h1>
            <p className="text-lg  text-slate-600 max-w-lg leading-relaxed">
              FinTrack connects your budgets, mess dues, and daily expenses in one data-dense dashboard built for students who actually pay attention to their money.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4">
            <Button
              variant="default"
              size="lg"
              className="h-12 px-8 font-medium text-lg rounded-none bg-blue-600 hover:bg-blue-700 text-white"
            >
              View Live Dashboard <ArrowRight className="w-5 h-5 ml-2" />
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="h-12 px-7 rounded-none border-slate-300 bg-transparent text-lg font-medium text-slate-900 hover:border-gray-600"
            >
              Watch Demo <Play className="w-5 h-5 ml-2" fill="currentColor" />
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap items-center gap-6 pt-3 text-xs text-slate-600">
            <div className="flex items-center gap-2">
              <CurvyCheck className="h-4 w-4 text-emerald-500" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2">
              <CurvyCheck className="h-4 w-4 text-emerald-500" />
              <span>Bank-grade encryption</span>
            </div>
            <div className="flex items-center gap-2">
              <CurvyCheck className="h-4 w-4 text-emerald-500" />
              <span>Cancel anytime</span>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: Animated Widget */}
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
          {/* Make sure to update your AnimatedWidget component string to:
              className="w-full max-w-md border-0 shadow-none bg-transparent overflow-hidden"
           */}
          <AnimatedWidget />
        </div>

      </div>

      <div>
        <StatsBanner />
      </div>

<FeaturesGrid />


    </div>





  )
}
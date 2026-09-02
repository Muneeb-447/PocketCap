
export const metadata = {
  title: "PocketCap — Master Your Cashflow, Subscriptions & Savings",
  description:
    "Take control of your wealth with PocketCap. Track recurring subscriptions, visualize cash flow trends, and allocate savings with clarity—all in one place.",
  openGraph: {
    title: "PocketCap — Master Your Cashflow, Subscriptions & Savings",
    description:
      "Take control of your wealth with PocketCap. Track recurring subscriptions, visualize cash flow trends, and allocate savings with clarity.",
    url: "https://pocketcap.app", // Replace with your production URL
    siteName: "PocketCap",
    images: [
      {
        url: "/og-image.png", // Recommended: 1200x630px preview image
        width: 1200,
        height: 630,
        alt: "PocketCap Finance Dashboard Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PocketCap — Master Your Cashflow, Subscriptions & Savings",
    description:
      "Effortless personal finance tracking with wallet allocations and automated subscription management.",
    images: ["/og-image.png"],
  },
};

import { Button } from "@/components/ui/button"
import { Utensils, Sparkles, FileX } from "lucide-react";
import { ArrowRight, Play } from "lucide-react";
import { CurvyCheck, Icon01, Icon02, Icon03 } from "@/components/ui/CustomSvg";
import { AnimatedWidget } from "@/components/comp/AnimatedWidget";
import { StatsBanner } from "@/components/comp/StatisticsBanner";
import { FeaturesGrid } from "@/components/comp/FeatureCards";
import { BsArrowRight } from "react-icons/bs";
import { MdOutlineArrowRightAlt } from "react-icons/md";
import PaymentCard from "@/components/comp/PaymentCard";
import { Footer } from "@/components/comp/Footer";
import { FAQsection } from "@/components/comp/FAQsection"
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col  bg-zinc-50">

      {/* Container to center everything and set max width */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 flex flex-col lg:flex-row items-center w-full gap-10 lg:gap-12 py-10 sm:py-14 lg:py-20">

        {/* LEFT SIDE: Hero Text */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center items-center lg:items-start space-y-8">

          <div className="space-y-4 text-center lg:text-left">
            <h1 className="text-3xl xs:text-4xl sm:text-5xl font-extrabold text-zinc-900 tracking-tight leading-tight">
              Your finances, <br />
              <span className="text-emerald-600">without</span> the noise.
            </h1>
            <p className="text-base sm:text-lg text-zinc-600 max-w-lg leading-relaxed">
              PocketCap connects your budgets, mess dues, and daily expenses in one data-dense dashboard built for students who actually pay attention to their money.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 w-full sm:w-auto">
            <Button
              variant="default"
              size="lg"
              className="w-full sm:w-auto h-12 px-6 sm:px-8 font-medium text-base sm:text-lg shadow-lg shadow-emerald-600/20 rounded-none bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center cursor-pointer"
            
            >
              <Link href="/signup" className="flex items-center justify-center w-full">
                Start Tracking Free <BsArrowRight className="w-5 h-5 ml-2 shrink-0" strokeWidth={0.5} />
              </Link>
            </Button>

            {/* <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto h-12 px-6 sm:px-7 rounded-none border-zinc-300 bg-transparent text-base sm:text-lg font-medium text-zinc-900 hover:border-emerald-500 hover:text-emerald-700 hover:bg-transparent cursor-pointer"
            >
              <Link className="flex items-center justify-center w-full" href={'/dashboard'}>
                Watch Demo <Play className="w-5 h-5 ml-2 shrink-0" fill="currentColor" />
              </Link>
            </Button> */}
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-y-2 gap-x-5 sm:gap-6 pt-2 text-xs text-zinc-500">
            <div className="flex items-center gap-2 shrink-0">
              <CurvyCheck className="h-4 w-4 text-emerald-500 shrink-0" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <CurvyCheck className="h-4 w-4 text-emerald-500 shrink-0" />
              <span>Bank-grade encryption</span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <CurvyCheck className="h-4 w-4 text-emerald-500 shrink-0" />
              <span>Cancel anytime</span>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: Animated Widget */}
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end overflow-hidden sm:overflow-visible">
          <AnimatedWidget />
        </div>

      </div>

      <div>
        <StatsBanner />
      </div>

      <div id="features" >
        <FeaturesGrid />
      </div>

      <div id="how-it-works" className="py-14 sm:py-20 lg:py-24 max-w-7xl mx-auto ">

  {/* Section Header */}
  <div className="flex flex-col items-center justify-center text-center mb-10 sm:mb-14 lg:mb-16 px-4 sm:px-6">
    <h4 className="text-xs sm:text-sm font-bold text-emerald-600 uppercase tracking-wide mb-2">
      How it works
    </h4>
    <p className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-zinc-900 tracking-tight">
      Up and running in three minutes
    </p>
  </div>

  {/* The 3-Step Grid */}
  <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 lg:gap-12 relative px-6 sm:px-8 lg:px-12">

    {/* Step 1 */}
    <div className="group flex flex-col items-center md:items-start text-center md:text-left">
      <div className="relative w-14 h-14 sm:w-16 sm:h-16 text-zinc-400 mb-4 sm:mb-6 shrink-0">
        <Icon01 className="w-full h-full" />
        {/* Arrow pointing to Step 2 */}
        <MdOutlineArrowRightAlt className="absolute top-1/2 -translate-y-1/2 -right-8 lg:-right-14 w-8 lg:w-10 h-8 lg:h-10 text-zinc-300 hidden md:block" />
      </div>
      <h3 className="text-lg sm:text-xl font-bold text-zinc-900 mb-2 sm:mb-3 tracking-tight">
        Create Your Free Account
      </h3>
      <p className="text-sm sm:text-base text-zinc-600 leading-relaxed max-w-xs">
       Sign up in seconds and set your starting monthly allowance and category spending caps. No credit card required.
      </p>
    </div>

    {/* Step 2 */}
    <div className="group flex flex-col items-center md:items-start text-center md:text-left">
      <div className="relative w-14 h-14 sm:w-16 sm:h-16 text-zinc-400 mb-4 sm:mb-6 shrink-0">
        <Icon02 className="w-full h-full" />
        {/* Arrow pointing to Step 3 */}
        <MdOutlineArrowRightAlt className="absolute top-1/2 -translate-y-1/2 -right-8 lg:-right-14 w-8 lg:w-10 h-8 lg:h-10 text-zinc-300 hidden md:block" />
      </div>
      <h3 className="text-lg sm:text-xl font-bold text-zinc-900 mb-2 sm:mb-3 tracking-tight">
        Log Daily Expenses & Bills
      </h3>
      <p className="text-sm sm:text-base text-zinc-600 leading-relaxed max-w-xs">
        Add daily transactions in seconds, tag shared roommate utilities, and filter expenditures by custom date ranges.
      </p>
    </div>

    {/* Step 3 */}
    <div className="group flex flex-col items-center md:items-start text-center md:text-left">
      <div className="relative w-14 h-14 sm:w-16 sm:h-16 text-zinc-400 mb-4 sm:mb-6 shrink-0">
        <Icon03 className="w-full h-full" />
      </div>
      <h3 className="text-lg sm:text-xl font-bold text-zinc-900 mb-2 sm:mb-3 tracking-tight">
        Never Overspend Again
      </h3>
      <p className="text-sm sm:text-base text-zinc-600 leading-relaxed max-w-xs">
        Watch live remaining balances update in real-time and spot spending leaks before you run dry at the end of the month.
      </p>
    </div>

  </div>
</div>

      <div id="pricing" >
        <PaymentCard />
      </div>
      <div id="faq" className="">
        {/* <TestimonialsSection /> */}
        <FAQsection/>
      </div>


      <div>
        <Footer />
      </div>


    </div>





  )
}
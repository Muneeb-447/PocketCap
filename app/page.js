import { Button } from "@/components/ui/button"
import { Utensils, Sparkles, FileX } from "lucide-react";
import { ArrowRight, Play } from "lucide-react";
import { CurvyCheck, Icon01 , Icon02 , Icon03 } from "@/components/ui/CustomSvg";
import { AnimatedWidget } from "@/components/comp/AnimatedWidget";
import { StatsBanner } from "@/components/comp/StatisticsBanner";
import { FeaturesGrid } from "@/components/comp/FeatureCards";
import { BsArrowRight } from "react-icons/bs";
import { MdOutlineArrowRightAlt } from "react-icons/md";
import { TestimonialsSection } from "@/components/comp/Reviews";
import PaymentCard from "@/components/comp/PaymentCard";
import { Footer } from "@/components/comp/Footer";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col  bg-zinc-50">

      {/* Container to center everything and set max width */}
      <div className="max-w-7xl mx-auto px-6 lg:px-20 flex flex-col lg:flex-row items-center w-full gap-10 py-20">

        {/* LEFT SIDE: Hero Text (No longer a Card) */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center space-y-8">

          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-zinc-900 tracking-tight leading-tight">
              Your finances, <br />
              <span className="text-emerald-600">without</span> the noise.
            </h1>
            <p className="text-lg  text-zinc-600 max-w-lg leading-relaxed">
              FinTrack connects your budgets, mess dues, and daily expenses in one data-dense dashboard built for students who actually pay attention to their money.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4">
            <Button
              variant="default"
              size="lg"
              className="h-12 px-8 font-medium text-lg shadow-lg shadow-emerald-600/20 rounded-none bg-emerald-600 hover:bg-emerald-700 text-white"
            >
              View Live Dashboard <BsArrowRight className="w-5 h-5 ml-2 " strokeWidth={0.5} />
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="h-12 px-7 rounded-none border-zinc-300 bg-transparent text-lg font-medium text-zinc-900 hover:border-emerald-500 hover:text-emerald-700  hover:bg-transparent"
            >
              Watch Demo <Play className="w-5 h-5 ml-2" fill="currentColor" />
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap items-center gap-6 pt-3 text-xs text-zinc-500">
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
          <AnimatedWidget />
        </div>

      </div>

      <div>
        <StatsBanner />
      </div>

      <div>
        <FeaturesGrid />
      </div>

      <div className="py-16 max-w-7xl mx-auto border-t">
{/* Your exact header code */}
       <div className="flex flex-col items-center justify-center text-center mb-16">
          <h4 className="text-sm font-bold text-emerald-600 uppercase tracking-wide mb-2">
            How it works
          </h4>
          <p className="text-3xl sm:text-4xl font-extrabold text-zinc-900 tracking-tight">
            Up and running in three minutes
          </p>
        </div>

        {/* The 3-Step Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-8 relative">
          
          {/* Step 1 */}
          <div className=" group">
            <div className="w-15 h-15 text-zinc-400 mb-6 ">
              <Icon01 className="w-full h-full" />
            </div>
            <h3 className="text-xl font-bold text-zinc-900 mb-3">Create your account</h3>
            <p className="text-zinc-600 leading-relaxed max-w-xs mx-auto">
              Sign up securely in seconds. No credit card required to start tracking your finances.
            </p>
          </div>

          {/* Step 2 */}
          <div className=" group">
            <div className="relative w-15 h-15 text-zinc-400 mb-6 ">
                        <MdOutlineArrowRightAlt className="absolute top-1/2 -translate-y-1/6 right-20 w-9 h-9 text-zinc-300 hidden md:block"  />    
                        <Icon02 className="w-full h-full" />

            </div>
            <h3 className="text-xl font-bold text-zinc-900 mb-3">Sync your bank</h3>
            <p className="text-zinc-600 leading-relaxed max-w-xs mx-auto">
              Securely connect your accounts using our bank-grade encrypted API. We do the math for you.
            </p>
          </div>

          {/* Step 3 */}
          <div className=" group">
            <div className="relative w-15 h-15 text-zinc-400 mb-6 ">
                        <MdOutlineArrowRightAlt className="absolute top-1/2 -translate-y-1/6 right-20 w-9 h-9 text-zinc-300 hidden md:block" />
                            <Icon03 className="w-full h-full" />

            </div>
            <h3 className="text-xl font-bold text-zinc-900 mb-3">Master your money</h3>
            <p className="text-zinc-600 leading-relaxed max-w-xs mx-auto">
              Your customized dashboard is instantly generated. Spot trends, set goals, and save more.
            </p>
          </div>

          

          </div>
          <div className="flex items-center justify-center">

           
              </div>

      </div>

      <div>
        <TestimonialsSection />
      </div>

      <div>
<PaymentCard />
      </div>

      <div>
        <Footer />
      </div>


    </div>





  )
}
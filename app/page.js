import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { ArrowRight, ChevronRight, Play } from "lucide-react";
import { Check } from "lucide-react";
import { CurvyCheck } from "@/components/ui/curvy-check";

import { AnimatedWidget } from "@/components/comp/AnimatedWidget";

export default function Home() {
  return (
    <>
      <div className="flex  flex-1   ">

        <div className=" flex h-130 items-center w-full">

          <Card className="w-full pl-10  h-90  border-none shadow-none rounded-none">
            <CardHeader>
              <CardTitle className="text-5xl font-bold">Your finances,
                <span className="text-blue-500">without</span> the noise.</CardTitle>
              <CardDescription className="text-xl">Meridian connects your accounts, investments, and budgets in one data-dense dashboard built for people who actually pay attention to their money.</CardDescription>
            </CardHeader>

            <CardContent>
              {/* Your form inputs go inside the Content area */}
              <div className="flex  gap-4">
                <Button
                  variant="default"
                  size="lg"
                  className="  h-12 px-8 font-medium text-lg rounded-none bg-blue-500">
                  View Live Dashboard <ArrowRight className="w-5 h-5" />
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  className=" h-12 px-8  rounded-none bg-transparent text-lg font-medium cursor-pointer">
                  Watch Demo <Play className="w-5 h-5 " />
                </Button>
              </div>
            </CardContent>

            <CardFooter className="flex items-center justify-around bg-transparent border-none gap-5">
              <div className="flex items-center justify-center gap-2">
                <CurvyCheck className="h-4 w-4 text-green-500" /><span>No credit card required</span>
              </div>

              <div className="flex items-center justify-center gap-2">
                <CurvyCheck className="h-4 w-4 text-green-500" /><span>Bank-grade encryption</span>
              </div>
              <div className="flex items-center justify-center gap-2">

                <CurvyCheck className="h-4 w-4 text-green-500" /><span>Cancel anytime</span>
              </div>
            </CardFooter>
          </Card>

          <div className="w-full">

            <AnimatedWidget />
          </div>

        </div>
      </div>
    </>
  )
}
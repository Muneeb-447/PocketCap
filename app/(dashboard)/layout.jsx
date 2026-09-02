
import react from "react"
import { SessionProvider } from "next-auth/react";
import Navbar from '@/components/dashboard/DashboardTobBar'
import DashboardSidebar from "@/components/dashboard/DashboardSidebar"

// app/dashboard/page.js
export const metadata = {
  title: "Dashboard",
  description:
    "Real-time overview of your total balance, active wallets, monthly cashflow, and upcoming bill obligations.",
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: "Dashboard | PocketCap",
    description:
      "Real-time overview of your total balance, active wallets, monthly cashflow, and upcoming bill obligations.",
  },
};

export default function DashboardLayout({ children }) {
  return <>

    <div className="flex  h-screen w-full overflow-hidden bg-zinc-50">

      <DashboardSidebar className="h-full shrink-0" />

      <div className="flex flex-col flex-1 h-full min-w-0 overflow-hidden">
        <SessionProvider>
          <Navbar  />
          <main className=" overflow-y-auto scrollbar-modern flex flex-1 flex-col">
            {children}
          </main>
        </SessionProvider>
      </div>

    </div>
  </>
}
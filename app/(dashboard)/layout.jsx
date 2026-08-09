
import react from "react"
import Navbar from '@/components/comp/DashboardTobBar'
import DashboardSidebar from "@/components/comp/DashboardSidebar"

export default function DashboardLayout({ children }) {
  return <>
  <Navbar />
  <div className="flex flex-1">
<DashboardSidebar />
  {children}
  </div>
  </>
}
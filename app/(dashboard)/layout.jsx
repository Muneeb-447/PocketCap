
import react from "react"
import Navbar from '@/components/comp/DashboardTobBar'
import DashboardSidebar from "@/components/comp/DashboardSidebar"

export default function DashboardLayout({ children }) {
  return <>

  <div className="flex flex-1 ">
<DashboardSidebar />

  <div className="flex flex-col flex-1">
  <Navbar />
  {children}
  </div>

  </div>
  </>
}
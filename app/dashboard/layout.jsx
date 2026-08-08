
import react from "react"
import Navbar from '@/components/comp/DashboardTobBar'

export default function DashboardLayout({ children }) {
  return <>
  <Navbar />
  {children}
  </>
}
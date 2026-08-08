// app/(marketing)/layout.jsx
import Navbar from "@/components/comp/Navbar"


export default function MarketingLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {children}
      </main>
     
    </div>
  )
}
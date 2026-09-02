import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Plus_Jakarta_Sans } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
const jakarta = Plus_Jakarta_Sans({ 
  subsets: ["latin"],
  // This variable name is crucial because Shadcn looks for it
  variable: "--font-sans", 
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "PocketCap | Expense Manager",
  description: "Track cashflow, subscriptions, and savings in one unified dashboard.",
  icons: {
    icon: '/favicon.ico', // Points to public/my-custom-icon.png
    
    // You can also define other icon types (optional)
    shortcut: '/shortcut-icon.png',
    apple: '/apple-icon.png', // For iOS devices
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${jakarta.variable}  h-full antialiased`}
    >
      <body className="min-h-full bg-white flex flex-col" suppressHydrationWarning>
        
        {children}
        </body>
    </html>
  );
}

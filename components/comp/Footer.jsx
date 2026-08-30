import React from 'react';
import Link from 'next/link';
import { FaGithub, FaLinkedin } from "react-icons/fa";

export const Footer = () => {
  const productLinks = [
    { name: "Features", href: "/#features" },
    { name: "Pricing", href: "/#pricing" },
    { name: "How It Works", href: "/#how-it-works" },
    { name: "FAQ", href: "/#faq" },
  ];

  return (
    <footer className="bg-zinc-100 border-t border-zinc-200 py-6 sm:py-8">

      <div className="max-w-7xl mx-auto  px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-8 text-center">
        
        <div className='flex  justify-between w-full'>

        {/* Brand & Tagline */}
        <div className="max-w-md space-y-1.5">
          <div className="font-bold text-xl sm:text-2xl text-emerald-600 tracking-tight">
            PocketCap
          </div>
          <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
            Take control of your cash flow with dynamic pocket caps, smart month filters, and instant bill splitting.
          </p>
        </div>

        {/* Inline Navigation Links */}
        <nav className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2">
          {productLinks.map((link) => (
              <Link
              key={link.name}
              href={link.href}
              className="text-xs sm:text-sm font-medium text-zinc-600 hover:text-emerald-600 transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </nav>
          </div>

        {/* Divider */}
        <div className="w-full max-w-6xl border-t p-0  border-zinc-200" />

        {/* Bottom Bar: Copyright & Socials */}
        <div className="w-full flex flex-col-reverse sm:flex-row justify-between items-center gap-4 text-xs text-zinc-500">
          <p className="font-medium">
            © {new Date().getFullYear()} PocketCap. All rights reserved.
          </p>

          <div className="flex items-center gap-5">
            <Link
              href="https://x.com/muneebcodes"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-zinc-900 transition-colors"
              aria-label="X (formerly Twitter)"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-4 h-4 sm:w-4.5 sm:h-4.5"
              >
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </Link>
            <Link
              href="https://github.com/Muneeb-447"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-zinc-900 transition-colors"
              aria-label="GitHub"
            >
              <FaGithub className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
            </Link>
            <Link
              href="#Linkidin"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-blue-500 transition-colors"
              aria-label="LinkedIn"
            >
              <FaLinkedin className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
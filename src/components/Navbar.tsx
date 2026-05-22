"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Montserrat } from "next/font/google";
import { Globe, MessageCircle, Mail } from "lucide-react";

const montserrat = Montserrat({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800", "900"] });

export function Navbar() {
  const pathname = usePathname();
  
  // Don't show the standard navbar on the home page as it has its own unique layout
  if (pathname === "/") return null;

  const links = [
    { href: "/", label: "STRONA GŁÓWNA" },
    { href: "/projects", label: "REALIZACJE" },
    { href: "/offer", label: "OFERTA" },
    { href: "/fuel", label: "OPAŁ" },
    { href: "/about", label: "O NAS" },
    { href: "/contact", label: "KONTAKT" },
    { href: "/faq", label: "FAQ" },
  ];

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className={`fixed top-0 left-0 right-0 z-50 bg-brand-dark/80 backdrop-blur-md border-b border-white/5 ${montserrat.className}`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex flex-col">
          <span className="text-xl font-black tracking-tighter text-white leading-none">DOL-BIS</span>
          <span className="text-[8px] font-bold tracking-[0.3em] text-brand-green leading-none mt-1">OGRODNICTWO</span>
        </Link>

        {/* Links */}
        <div className="hidden md:flex gap-8 items-center text-[10px] font-bold tracking-[0.15em] text-white/70">
          {links.map((link) => (
            <Link 
              key={link.href} 
              href={link.href}
              className={`hover:text-brand-green transition-colors ${pathname === link.href ? "text-brand-green" : ""}`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Icons */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 text-white/50">
            <Globe size={14} className="hover:text-brand-green transition-colors cursor-pointer" />
            <MessageCircle size={14} className="hover:text-brand-green transition-colors cursor-pointer" />
            <Mail size={14} className="hover:text-brand-green transition-colors cursor-pointer" />
          </div>
          <Link 
            href="/contact" 
            className="px-5 py-2 bg-brand-green hover:bg-brand-green-light text-black text-[10px] font-black tracking-widest transition-all rounded shadow-[0_0_20px_rgba(147,192,63,0.3)]"
          >
            DARMOWA WYCENA
          </Link>
        </div>
      </div>
    </motion.nav>
  );
}

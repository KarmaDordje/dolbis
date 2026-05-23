"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Montserrat } from "next/font/google";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const montserrat = Montserrat({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800", "900"] });

export default function HomePage() {
  const vimeoUrl = "https://player.vimeo.com/video/916512209?background=1&autoplay=1&loop=1&byline=0&title=0&muted=1";
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div 
      className={`relative min-h-screen w-full overflow-hidden flex items-center justify-center bg-brand-dark selection:bg-brand-green/30 ${montserrat.className}`}
    >
      {/* The SINGLE Clear Video background for the entire page */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <iframe 
          src={vimeoUrl}
          className="absolute top-1/2 left-1/2 w-[150vw] h-[150vh] min-w-[150vw] min-h-[150vh] -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-60"
          allow="autoplay; fullscreen; picture-in-picture"
        />
      </div>

      {/* The Desktop Blur Overlay - Single Div with a Tiled Mask for a seamless "common" look */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 0.5, ease: "easeInOut" }}
        style={{
          '--x1': 'max(2.5vw, calc(50vw - 800px))',
          '--x2': 'min(97.5vw, calc(50vw + 800px))',
          '--y1': 'min(5vh, calc(50vh - 350px))',
          '--y2': 'max(95vh, calc(50vh + 350px))',
          '--R': '2rem',
          WebkitMaskImage: `
            linear-gradient(black, black), linear-gradient(black, black),
            linear-gradient(black, black), linear-gradient(black, black),
            radial-gradient(circle at 100% 100%, transparent var(--R), black calc(var(--R) + 0.5px)),
            radial-gradient(circle at 0% 100%, transparent var(--R), black calc(var(--R) + 0.5px)),
            radial-gradient(circle at 100% 0%, transparent var(--R), black calc(var(--R) + 0.5px)),
            radial-gradient(circle at 0% 0%, transparent var(--R), black calc(var(--R) + 0.5px))
          `,
          maskImage: `
            linear-gradient(black, black), linear-gradient(black, black),
            linear-gradient(black, black), linear-gradient(black, black),
            radial-gradient(circle at 100% 100%, transparent var(--R), black calc(var(--R) + 0.5px)),
            radial-gradient(circle at 0% 100%, transparent var(--R), black calc(var(--R) + 0.5px)),
            radial-gradient(circle at 100% 0%, transparent var(--R), black calc(var(--R) + 0.5px)),
            radial-gradient(circle at 0% 0%, transparent var(--R), black calc(var(--R) + 0.5px))
          `,
          WebkitMaskPosition: `
            top left, bottom left,
            left var(--y1), right var(--y1),
            var(--x1) var(--y1), calc(100vw - var(--x2)) var(--y1),
            var(--x1) calc(100vh - var(--y2)), calc(100vw - var(--x2)) calc(100vh - var(--y2))
          `,
          maskPosition: `
            top left, bottom left,
            left var(--y1), right var(--y1),
            var(--x1) var(--y1), calc(100vw - var(--x2)) var(--y1),
            var(--x1) calc(100vh - var(--y2)), calc(100vw - var(--x2)) calc(100vh - var(--y2))
          `,
          WebkitMaskSize: `
            100% var(--y1), 100% calc(100vh - var(--y2)),
            var(--x1) calc(var(--y2) - var(--y1)), calc(100vw - var(--x2)) calc(var(--y2) - var(--y1)),
            var(--R) var(--R), var(--R) var(--R),
            var(--R) var(--R), var(--R) var(--R)
          `,
          maskSize: `
            100% var(--y1), 100% calc(100vh - var(--y2)),
            var(--x1) calc(var(--y2) - var(--y1)), calc(100vw - var(--x2)) calc(var(--y2) - var(--y1)),
            var(--R) var(--R), var(--R) var(--R),
            var(--R) var(--R), var(--R) var(--R)
          `,
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat'
        } as React.CSSProperties}
        className="absolute inset-0 pointer-events-none z-10 backdrop-blur-3xl bg-brand-dark/40 hidden md:block"
      />
      
      {/* Mobile-only subtle vignette */}
      <div className="absolute inset-0 pointer-events-none z-10 bg-gradient-to-b from-brand-dark/90 via-transparent to-brand-dark/90 md:hidden" />

      {/* Mobile Fullscreen Menu Overlay */}
      <motion.div
        initial={false}
        animate={{ opacity: isMenuOpen ? 1 : 0, pointerEvents: isMenuOpen ? "auto" : "none" }}
        className="fixed inset-0 z-[60] bg-brand-dark/95 backdrop-blur-2xl flex items-center justify-center p-12 md:hidden"
      >
        <div className="flex flex-col gap-8 text-center">
          <Link href="/" onClick={() => setIsMenuOpen(false)} className="text-2xl font-black text-brand-green tracking-tighter uppercase">STRONA GŁÓWNA</Link>
          <Link href="/projects" onClick={() => setIsMenuOpen(false)} className="text-2xl font-black text-white/70 tracking-tighter uppercase">REALIZACJE</Link>
          <Link href="/offer" onClick={() => setIsMenuOpen(false)} className="text-2xl font-black text-white/70 tracking-tighter uppercase">OFERTA</Link>
          <Link href="/fuel" onClick={() => setIsMenuOpen(false)} className="text-2xl font-black text-white/70 tracking-tighter uppercase">OPAŁ</Link>
          <Link href="/about" onClick={() => setIsMenuOpen(false)} className="text-2xl font-black text-white/70 tracking-tighter uppercase">O NAS</Link>
          <Link href="/contact" onClick={() => setIsMenuOpen(false)} className="text-2xl font-black text-white/70 tracking-tighter uppercase">KONTAKT</Link>
          <Link href="/faq" onClick={() => setIsMenuOpen(false)} className="text-2xl font-black text-white/70 tracking-tighter uppercase">FAQ</Link>
        </div>
      </motion.div>

      {/* Main UI Card */}
      <motion.div 
        className="relative w-[95vw] md:w-[95vw] max-w-[1600px] h-[90vh] md:h-[90vh] min-h-[600px] md:min-h-[700px] rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl flex flex-col md:flex-row z-20 bg-brand-dark/10 md:bg-transparent"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 0.5, ease: "easeInOut" }}
      >
        {/* Mobile Header (Menu Trigger) - Now INSIDE the card with safe padding */}
        <div className="absolute top-0 left-0 right-0 p-10 flex justify-between items-center z-50 md:hidden pointer-events-none">
          <div className="flex flex-col pointer-events-auto">
            <span className="text-sm font-black tracking-tighter text-white leading-none">DOL-BIS</span>
            <span className="text-[6px] font-bold tracking-[0.3em] text-brand-green leading-none mt-1 uppercase">OGRODNICTWO</span>
          </div>
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="w-10 h-10 flex items-center justify-center bg-white/5 border border-white/10 rounded-full text-white backdrop-blur-md pointer-events-auto shadow-lg"
          >
            {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {/* Mobile-only Teaser Text - Added to fill empty space */}
        <motion.div 
          className="absolute top-32 left-0 right-0 text-center z-30 md:hidden"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 2.5 }}
        >
          <span className="text-[8px] font-black tracking-[0.5em] text-brand-green/60 uppercase">
            OGRODY Z PASJĄ I TRADYCJĄ
          </span>
          <div className="w-8 h-[1px] bg-brand-green/30 mx-auto mt-4" />
        </motion.div>

        {/* Desktop Left Panel (Frosted Glass Overlay) */}
        <motion.div 
          className="relative hidden md:flex w-[30%] h-full bg-brand-dark/60 backdrop-blur-md border-r border-white/5 z-10 flex flex-col justify-between p-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 2, ease: "easeInOut" }}
        >
          {/* Top Left Header */}
          <div className="flex items-center gap-6 text-white/90">
            <span className="text-[10px] font-semibold tracking-[0.2em]">SINCE 1994</span>
          </div>

          {/* Bottom Left Details */}
          <div className="max-w-sm text-white">
            <p className="text-[10px] font-bold tracking-[0.2em] mb-4 text-brand-green uppercase">OGRODY Z PASJĄ I TRADYCJĄ</p>
            <p className="text-[11px] text-white/70 leading-relaxed mb-6 font-medium pr-8">
              Od lat 80. tworzymy przestrzenie, które łączą naturę z nowoczesnym stylem życia. Realizujemy projekty dla największych deweloperów oraz klientów prywatnych.
            </p>
            <Link href="/projects" className="inline-block px-8 py-3 bg-brand-green text-black text-[10px] font-black tracking-widest rounded hover:bg-brand-green-light transition-all shadow-[0_0_20px_rgba(147,192,63,0.2)] pointer-events-auto text-center uppercase">
              NASZE REALIZACJE
            </Link>
          </div>
        </motion.div>

        {/* Desktop Right Panel / Mobile Button Container */}
        <motion.div 
          className="relative w-full md:w-[70%] h-full z-10 flex flex-col justify-between p-8 md:p-12 items-center md:items-end"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 2, ease: "easeInOut" }}
        >
          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-6 text-[10px] font-bold tracking-[0.15em] text-white/90 pointer-events-auto">
            <Link href="/" className="text-brand-green">STRONA GŁÓWNA</Link>
            <Link href="/projects" className="hover:text-brand-green transition-colors">REALIZACJE</Link>
            <Link href="/offer" className="hover:text-brand-green transition-colors">OFERTA</Link>
            <Link href="/fuel" className="hover:text-brand-green transition-colors">OPAŁ</Link>
            <Link href="/about" className="hover:text-brand-green transition-colors">O NAS</Link>
            <Link href="/contact" className="hover:text-brand-green transition-colors">KONTAKT</Link>
            <Link href="/faq" className="hover:text-brand-green transition-colors">FAQ</Link>
          </div>

          {/* Mobile Bottom Button */}
          <div className="mt-auto md:hidden w-full px-4 mb-8">
             <Link href="/projects" className="flex items-center justify-center w-full py-5 bg-brand-green text-black text-xs font-black tracking-[0.3em] rounded-2xl hover:bg-brand-green-light transition-all shadow-[0_0_30px_rgba(147,192,63,0.3)] pointer-events-auto uppercase">
                ZOBACZ REALIZACJE
             </Link>
          </div>
        </motion.div>

        {/* Center Huge Text - The main anchor */}
        <motion.div 
          className="absolute inset-0 flex items-center justify-center pointer-events-none z-20"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 3, ease: "easeOut" }}
        >
          <div className="flex flex-col text-[12vw] md:text-[8vw] font-black tracking-tight leading-[0.85] w-full mt-[-10%] md:mt-[-5%]">
            
            {/* Top row: DOL- BIS */}
            <div className="flex w-full items-center justify-center">
              {/* Left Text */}
              <div className="w-1/2 md:w-[30%] flex justify-end">
                <span className="text-white mix-blend-difference pr-1 drop-shadow-2xl tracking-tighter">
                  DOL-
                </span>
              </div>
              {/* Right Text */}
              <div className="w-1/2 md:w-[70%] flex justify-start">
                <span className="text-white drop-shadow-2xl pl-1 tracking-tighter">
                  BIS
                </span>
              </div>
            </div>

            {/* Bottom row: subtitle */}
            <div className="flex w-full items-center justify-center mt-2">
              <div className="w-1/2 md:w-[30%] flex justify-end">
                <span className="text-brand-green/80 mix-blend-difference pr-2 drop-shadow-lg text-[4vw] md:text-[2.5vw] font-bold tracking-widest whitespace-nowrap uppercase">
                  OGRODNICTWO
                </span>
              </div>
              <div className="w-1/2 md:w-[70%] flex justify-start">
                <span className="text-white drop-shadow-2xl pl-2 text-[4vw] md:text-[2.5vw] font-bold tracking-widest whitespace-nowrap uppercase">
                  Z TRADYCJĄ
                </span>
              </div>
            </div>

          </div>
        </motion.div>
        
      </motion.div>
    </div>
  );
}

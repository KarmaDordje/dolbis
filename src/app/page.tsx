"use client";

import { motion } from "framer-motion";
import { Globe, MessageCircle, Send, Mail, ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Montserrat } from "next/font/google";

const montserrat = Montserrat({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800", "900"] });

export default function HomePage() {
  const vimeoUrl = "https://player.vimeo.com/video/916512209?background=1&autoplay=1&loop=1&byline=0&title=0&muted=1";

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

      {/* The SINGLE Blur Overlay with pixel-perfect mathematical mask to eliminate all seams */}
      <motion.div 
        className="absolute inset-0 pointer-events-none z-10 backdrop-blur-3xl bg-brand-dark/40"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 0.5, ease: "easeInOut" }}
        style={{
          '--x1': 'max(2.5vw, calc(50vw - 800px))',
          '--x2': 'min(97.5vw, calc(50vw + 800px))',
          '--y1': 'min(5vh, calc(50vh - 350px))',
          '--y2': 'max(95vh, calc(50vh + 350px))',
          '--R': '32px', // 2rem card border radius
          WebkitMaskImage: `
            linear-gradient(to bottom, black var(--y1), transparent var(--y1)),
            linear-gradient(to top, black calc(100% - var(--y2)), transparent calc(100% - var(--y2))),
            linear-gradient(to right, black var(--x1), transparent var(--x1)),
            linear-gradient(to left, black calc(100% - var(--x2)), transparent calc(100% - var(--x2))),
            radial-gradient(circle at 100% 100%, transparent var(--R), black calc(var(--R) + 0.5px)),
            radial-gradient(circle at 0% 100%, transparent var(--R), black calc(var(--R) + 0.5px)),
            radial-gradient(circle at 100% 0%, transparent var(--R), black calc(var(--R) + 0.5px)),
            radial-gradient(circle at 0% 0%, transparent var(--R), black calc(var(--R) + 0.5px))
          `,
          maskImage: `
            linear-gradient(to bottom, black var(--y1), transparent var(--y1)),
            linear-gradient(to top, black calc(100% - var(--y2)), transparent calc(100% - var(--y2))),
            linear-gradient(to right, black var(--x1), transparent var(--x1)),
            linear-gradient(to left, black calc(100% - var(--x2)), transparent calc(100% - var(--x2))),
            radial-gradient(circle at 100% 100%, transparent var(--R), black calc(var(--R) + 0.5px)),
            radial-gradient(circle at 0% 100%, transparent var(--R), black calc(var(--R) + 0.5px)),
            radial-gradient(circle at 100% 0%, transparent var(--R), black calc(var(--R) + 0.5px)),
            radial-gradient(circle at 0% 0%, transparent var(--R), black calc(var(--R) + 0.5px))
          `,
          WebkitMaskPosition: `
            0 0, 0 0, 0 0, 0 0,
            var(--x1) var(--y1),
            calc(var(--x2) - var(--R)) var(--y1),
            var(--x1) calc(var(--y2) - var(--R)),
            calc(var(--x2) - var(--R)) calc(var(--y2) - var(--R))
          `,
          maskPosition: `
            0 0, 0 0, 0 0, 0 0,
            var(--x1) var(--y1),
            calc(var(--x2) - var(--R)) var(--y1),
            var(--x1) calc(var(--y2) - var(--R)),
            calc(var(--x2) - var(--R)) calc(var(--y2) - var(--R))
          `,
          WebkitMaskSize: `
            100% 100%, 100% 100%, 100% 100%, 100% 100%,
            var(--R) var(--R), var(--R) var(--R), var(--R) var(--R), var(--R) var(--R)
          `,
          maskSize: `
            100% 100%, 100% 100%, 100% 100%, 100% 100%,
            var(--R) var(--R), var(--R) var(--R), var(--R) var(--R), var(--R) var(--R)
          `,
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat'
        } as React.CSSProperties}
      />

      {/* Main UI Card */}
      <motion.div 
        className="relative w-[95vw] max-w-[1600px] h-[90vh] min-h-[700px] rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl flex z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 0.5, ease: "easeInOut" }}
      >

        {/* Left Panel (Frosted Glass Overlay) */}
        <motion.div 
          className="relative w-[30%] h-full bg-brand-dark/60 backdrop-blur-md border-r border-white/5 z-10 flex flex-col justify-between p-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 2, ease: "easeInOut" }}
        >
          
          {/* Top Left Header */}
          <div className="flex items-center gap-6 text-white/90">
            <span className="text-[10px] font-semibold tracking-[0.2em]">SINCE 1994</span>
            <div className="flex items-center gap-2">
              <div className="p-1.5 border border-white/10 rounded hover:bg-brand-green/20 hover:text-brand-green hover:border-brand-green/30 transition-all cursor-pointer pointer-events-auto"><Globe size={12} /></div>
              <div className="p-1.5 border border-white/10 rounded hover:bg-brand-green/20 hover:text-brand-green hover:border-brand-green/30 transition-all cursor-pointer pointer-events-auto"><MessageCircle size={12} /></div>
              <div className="p-1.5 border border-white/10 rounded hover:bg-brand-green/20 hover:text-brand-green hover:border-brand-green/30 transition-all cursor-pointer pointer-events-auto"><Send size={12} /></div>
              <div className="p-1.5 border border-white/10 rounded hover:bg-brand-green/20 hover:text-brand-green hover:border-brand-green/30 transition-all cursor-pointer pointer-events-auto"><Mail size={12} /></div>
            </div>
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

        {/* Right Panel (Clear Background) */}
        <motion.div 
          className="relative w-[70%] h-full z-10 flex flex-col justify-between p-12 items-end"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 2, ease: "easeInOut" }}
        >
          {/* Top Right Navigation */}
          <div className="flex gap-6 text-[10px] font-bold tracking-[0.15em] text-white/90 pointer-events-auto">
            <Link href="/" className="text-brand-green">STRONA GŁÓWNA</Link>
            <Link href="/projects" className="hover:text-brand-green transition-colors">REALIZACJE</Link>
            <Link href="/offer" className="hover:text-brand-green transition-colors">OFERTA</Link>
            <Link href="/fuel" className="hover:text-brand-green transition-colors">OPAŁ</Link>
            <Link href="/about" className="hover:text-brand-green transition-colors">O NAS</Link>
            <Link href="/contact" className="hover:text-brand-green transition-colors">KONTAKT</Link>
            <Link href="/faq" className="hover:text-brand-green transition-colors">FAQ</Link>
          </div>

          {/* Bottom Right Controls */}
          <div className="flex flex-col items-center gap-12 pointer-events-auto">
            {/* Pagination indicators */}
            <div className="flex flex-col items-center gap-3 text-white">
              <div className="w-[1px] h-4 bg-white/30 mb-1"></div>
              <div className="w-1.5 h-1.5 bg-brand-green rotate-45 shadow-[0_0_10px_rgba(147,192,63,0.8)]"></div>
              <div className="w-1.5 h-1.5 border border-white/50 rotate-45"></div>
              <div className="w-1.5 h-1.5 border border-white/50 rotate-45"></div>
              <div className="w-[1px] h-4 bg-white/30 mt-1"></div>
            </div>
            
            {/* Arrows */}
            <div className="flex gap-4">
              <button className="w-10 h-10 flex items-center justify-center bg-black/20 backdrop-blur-md border border-white/10 rounded hover:bg-brand-green/20 hover:text-brand-green transition-all text-white/70">
                <ArrowLeft size={16} strokeWidth={2} />
              </button>
              <button className="w-10 h-10 flex items-center justify-center bg-brand-green backdrop-blur-md border border-brand-green/20 rounded hover:bg-brand-green-light transition-all text-black">
                <ArrowRight size={16} strokeWidth={2} />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Center Huge Text */}
        <motion.div 
          className="absolute inset-0 flex items-center justify-center pointer-events-none z-20"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 3, ease: "easeOut" }}
        >
          <div className="flex flex-col text-[8vw] font-black tracking-tight leading-[0.85] w-full mt-[-5%]">
            
            {/* Top row: DOL- BIS */}
            <div className="flex w-full items-center justify-center">
              {/* Left Text (Overlay blend to simulate transparency over video) */}
              <div className="w-[30%] flex justify-end">
                <span className="text-white/40 mix-blend-overlay pr-1 drop-shadow-lg tracking-tighter">
                  DOL-
                </span>
              </div>
              {/* Right Text (Solid white) */}
              <div className="w-[70%] flex justify-start">
                <span className="text-white drop-shadow-2xl pl-1 tracking-tighter">
                  BIS
                </span>
              </div>
            </div>

            {/* Bottom row: subtitle */}
            <div className="flex w-full items-center justify-center mt-2">
              <div className="w-[30%] flex justify-end">
                <span className="text-brand-green/40 mix-blend-overlay pr-2 drop-shadow-lg text-[2.5vw] font-bold tracking-widest whitespace-nowrap uppercase">
                  OGRODNICTWO
                </span>
              </div>
              <div className="w-[70%] flex justify-start">
                <span className="text-white drop-shadow-2xl pl-2 text-[2.5vw] font-bold tracking-widest whitespace-nowrap uppercase">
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

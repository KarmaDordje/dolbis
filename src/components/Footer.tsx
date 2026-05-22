"use client";

import Link from "next/link";
import { Montserrat } from "next/font/google";
import { usePathname } from "next/navigation";

const montserrat = Montserrat({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800", "900"] });

export function Footer() {
  const pathname = usePathname();

  // Don't show footer on the home page as it's a full-screen app-like experience
  if (pathname === "/") return null;

  return (
    <footer className={`bg-brand-charcoal text-white py-16 border-t border-white/5 ${montserrat.className}`}>
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Company Info */}
        <div className="col-span-1 md:col-span-1">
          <Link href="/" className="flex flex-col mb-6">
            <span className="text-2xl font-black tracking-tighter leading-none">DOL-BIS</span>
            <span className="text-[10px] font-bold tracking-[0.3em] text-brand-green leading-none mt-1">OGRODNICTWO</span>
          </Link>
          <p className="text-xs text-white/50 leading-relaxed max-w-xs">
            Od 1994 roku tworzymy ogrody z pasją i tradycją. Kompleksowe usługi ogrodnicze i sprzedaż roślin.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-[10px] font-bold tracking-[0.2em] mb-6 text-brand-green">SITEMAP</h4>
          <ul className="space-y-4 text-[11px] font-medium text-white/50">
            <li><Link href="/" className="hover:text-brand-green transition-colors">Strona Główna</Link></li>
            <li><Link href="/projects" className="hover:text-brand-green transition-colors">Realizacje</Link></li>
            <li><Link href="/offer" className="hover:text-brand-green transition-colors">Oferta</Link></li>
            <li><Link href="/fuel" className="hover:text-brand-green transition-colors">Opał</Link></li>
          </ul>
        </div>

        {/* About */}
        <div>
          <h4 className="text-[10px] font-bold tracking-[0.2em] mb-6 text-brand-green">FIRMA</h4>
          <ul className="space-y-4 text-[11px] font-medium text-white/50">
            <li><Link href="/about" className="hover:text-brand-green transition-colors">O nas</Link></li>
            <li><Link href="/contact" className="hover:text-brand-green transition-colors">Kontakt</Link></li>
            <li><Link href="/faq" className="hover:text-brand-green transition-colors">FAQ</Link></li>
            <li><Link href="/privacy" className="hover:text-brand-green transition-colors">Polityka prywatności</Link></li>
          </ul>
        </div>

        {/* Contact info */}
        <div>
          <h4 className="text-[10px] font-bold tracking-[0.2em] mb-6 text-brand-green">KONTAKT</h4>
          <ul className="space-y-4 text-[11px] font-medium text-white/50">
            <li>ul. Zamczysko 14a<br />85-689 Bydgoszcz</li>
            <li className="hover:text-white transition-colors cursor-pointer">Tel: +48 784 997 995</li>
            <li className="hover:text-white transition-colors cursor-pointer">Email: biuro@dolbis.pl</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-[10px] text-white/30 tracking-widest uppercase">
          © {new Date().getFullYear()} DOL-BIS BYDGOSZCZ. ALL RIGHTS RESERVED.
        </p>
        <div className="flex gap-6 text-[10px] text-white/30 tracking-widest uppercase">
          <Link href="/privacy" className="hover:text-white">PRIVACY</Link>
          <Link href="/terms" className="hover:text-white">TERMS</Link>
        </div>
      </div>
    </footer>
  );
}

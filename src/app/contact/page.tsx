"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/SectionHeader";
import { Montserrat } from "next/font/google";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";

const montserrat = Montserrat({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800", "900"] });

const contactInfo = [
  {
    icon: Phone,
    label: "SPRZEDAŻ ROŚLIN",
    value: "+48 784 997 995",
    href: "tel:+48784997995",
  },
  {
    icon: Phone,
    label: "USŁUGI OGRODNICZE",
    value: "+48 734 465 568",
    href: "tel:+48734465568",
  },
  {
    icon: Mail,
    label: "EMAIL",
    value: "biuro@dolbis.pl",
    href: "mailto:biuro@dolbis.pl",
  },
  {
    icon: MapPin,
    label: "ADRES",
    value: "ul. Zamczysko 14a, Bydgoszcz",
    href: "https://maps.google.com/?q=Zamczysko+14a+Bydgoszcz",
  },
];

const hours = [
  { day: "PONIEDZIAŁEK - PIĄTEK", time: "08:00 - 17:00" },
  { day: "SOBOTA", time: "08:00 - 16:00" },
  { day: "NIEDZIELA", time: "NIECZYNNE" },
];

export default function ContactPage() {
  return (
    <div className={`min-h-screen bg-brand-dark pt-32 pb-24 ${montserrat.className}`}>
      <div className="max-w-7xl mx-auto px-6">
        
        <SectionHeader 
          subtitle="KONTAKT"
          title="Zacznijmy Twój Projekt"
          description="Masz pytania dotyczące naszej oferty lub potrzebujesz wyceny? Skontaktuj się z nami bezpośrednio lub odwiedź nas w Bydgoszczy."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          
          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {contactInfo.map((item, index) => (
                <a 
                  key={index} 
                  href={item.href}
                  className="p-8 bg-white/5 border border-white/5 rounded-2xl hover:bg-brand-green/10 hover:border-brand-green/20 transition-all group"
                >
                  <item.icon className="text-brand-green/40 group-hover:text-brand-green transition-colors mb-4" size={20} />
                  <p className="text-[9px] font-bold tracking-[0.2em] text-white/40 uppercase mb-2">{item.label}</p>
                  <p className="text-xs font-bold text-white uppercase tracking-wider">{item.value}</p>
                </a>
              ))}
            </div>

            <div className="p-10 bg-white/5 border border-white/5 rounded-2xl">
              <div className="flex items-center gap-3 mb-8">
                <Clock className="text-brand-green/40" size={18} />
                <h3 className="text-[10px] font-bold tracking-[0.3em] text-white uppercase">GODZINY OTWARCIA</h3>
              </div>
              <div className="space-y-4">
                {hours.map((item, index) => (
                  <div key={index} className="flex justify-between items-center border-b border-white/5 pb-4 last:border-0 last:pb-0">
                    <span className="text-[10px] font-bold tracking-widest text-white/40 uppercase">{item.day}</span>
                    <span className="text-[10px] font-bold tracking-widest text-white uppercase">{item.time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-[9px] font-bold tracking-[0.2em] text-white/20 uppercase">
              F.W. DOL-BIS LUCYNA DOLNA | NIP: 5541024316
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-10 md:p-12 bg-white/5 border border-white/5 rounded-3xl"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[9px] font-bold tracking-[0.3em] text-white/40 uppercase ml-1">IMIĘ I NAZWISKO</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-xs font-bold text-white outline-none focus:border-brand-green/50 transition-all uppercase tracking-widest" placeholder="JAN KOWALSKI" />
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] font-bold tracking-[0.3em] text-white/40 uppercase ml-1">EMAIL</label>
                  <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-xs font-bold text-white outline-none focus:border-brand-green/50 transition-all uppercase tracking-widest" placeholder="EMAIL@EXAMPLE.COM" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[9px] font-bold tracking-[0.3em] text-white/40 uppercase ml-1">TEMAT</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-xs font-bold text-white outline-none focus:border-brand-green/50 transition-all uppercase tracking-widest appearance-none">
                  <option className="bg-brand-dark">PROJEKT OGRODU</option>
                  <option className="bg-brand-dark">USŁUGI OGRODNICZE</option>
                  <option className="bg-brand-dark">ZAKUP ROŚLIN</option>
                  <option className="bg-brand-dark">OPAŁ / BRYKIET</option>
                  <option className="bg-brand-dark">INNE</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[9px] font-bold tracking-[0.3em] text-white/40 uppercase ml-1">WIADOMOŚĆ</label>
                <textarea rows={5} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-xs font-bold text-white outline-none focus:border-brand-green/50 transition-all uppercase tracking-widest resize-none" placeholder="TREŚĆ WIADOMOŚCI..."></textarea>
              </div>
              <button className="w-full py-5 bg-brand-green text-black rounded-xl text-[10px] font-black tracking-[0.4em] uppercase hover:bg-brand-green-light transition-all flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(147,192,63,0.3)]">
                WYŚLIJ WIADOMOŚĆ <Send size={14} />
              </button>
            </form>
          </motion.div>

        </div>

        {/* Map Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="h-[400px] bg-white/5 border border-white/5 rounded-3xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000 flex items-center justify-center relative group shadow-2xl"
        >
          <div className="text-[10px] font-bold tracking-[0.5em] text-brand-green/20 uppercase group-hover:text-brand-green/60 transition-colors">MAPA LOKALIZACJI</div>
          <div className="absolute inset-0 bg-brand-green/5 pointer-events-none" />
        </motion.div>

      </div>
    </div>
  );
}

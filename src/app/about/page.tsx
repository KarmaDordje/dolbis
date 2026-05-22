"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/SectionHeader";
import { Montserrat } from "next/font/google";
import { History, Target, Users, Award } from "lucide-react";

const montserrat = Montserrat({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800", "900"] });

const milestones = [
  {
    year: "Lata 80.",
    title: "Początki Pasji",
    description: "Zrodziły się pierwsze koncepcje i miłość do ogrodnictwa, które kultywujemy do dzisiaj.",
    icon: History,
  },
  {
    year: "1994",
    title: "Samodzielność",
    description: "Firma DOL-BIS rozpoczyna samodzielną działalność na rynku, stawiając na rzetelność i tradycję.",
    icon: Award,
  },
  {
    year: "Dziś",
    title: "Nowoczesność",
    description: "Łączymy wieloletnie doświadczenie z najnowszymi technologiami w branży ogrodniczej.",
    icon: Target,
  },
];

export default function AboutPage() {
  return (
    <div className={`min-h-screen bg-brand-dark pt-32 pb-24 ${montserrat.className}`}>
      <div className="max-w-7xl mx-auto px-6">
        
        <SectionHeader 
          subtitle="O NAS"
          title="Ogrodnictwo z Tradycją"
          description="Nasza historia to dekady doświadczenia, pasji i nieustannego rozwoju. Tworzymy miejsca, które stają się częścią Państwa życia."
        />

        {/* Main Story Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="space-y-6 text-white/70 leading-relaxed font-medium">
              <p>
                Nasza firma istnieje samodzielnie na rynku od <span className="text-brand-green font-bold">1994 roku</span>, jednak jej początek sięga lat 80. Wówczas zrodziły się koncepcje, które kultywujemy do dnia dzisiejszego.
              </p>
              <p>
                Szeroki wachlarz usług w naszej branży, takich jak sprzedaż detaliczna i hurtowa roślin oraz możliwość skorzystania z kompleksowych usług ogrodniczych, pozwala zatroszczyć się o każdego z naszych klientów.
              </p>
              <p className="text-white text-lg font-bold tracking-tight italic border-l-2 border-brand-green/30 pl-6 py-2">
                "Naszym głównym zadaniem jest odzwierciedlanie Państwa wyobrażeń."
              </p>
              <p>
                Stawiamy na rzetelność i tradycję, jednocześnie poszerzając swoje kompetencje i sięgając po nowe technologie. Dzięki temu możemy przywrócić dawny blask Twojego ogrodu lub stworzyć go zupełnie od nowa, zgodnie z najnowszymi trendami.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative flex gap-4 aspect-square"
          >
            {/* Left Leaf Half (Nursery) */}
            <div className="w-1/2 h-full overflow-hidden rounded-tl-[100%] rounded-bl-[100%] border border-white/5 shadow-2xl">
              <img 
                src="https://dolbis.pl/wp-content/uploads/2024/02/vh2-1ww-690x1024.jpg" 
                alt="Szkółka roślin" 
                className="w-full h-full object-cover opacity-80"
              />
            </div>
            
            {/* Right Leaf Half (Hedge) */}
            <div className="w-1/2 h-full overflow-hidden rounded-tr-[100%] rounded-br-[100%] border border-white/5 shadow-2xl">
              <img 
                src="https://dolbis.pl/wp-content/uploads/2024/02/obraz_2024-02-19_094829997.png" 
                alt="Pielęgnacja żywopłotów" 
                className="w-full h-full object-cover opacity-80"
              />
            </div>

            {/* Accent Glow */}
            <div className="absolute -inset-4 bg-brand-green/5 blur-3xl -z-10 rounded-full" />
          </motion.div>
        </div>

        {/* Milestones Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
          {milestones.map((item, index) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-10 bg-white/5 border border-white/5 rounded-2xl group hover:bg-white/10 transition-all"
            >
              <div className="flex justify-between items-start mb-8">
                <span className="text-2xl font-black tracking-tighter text-brand-green/20 group-hover:text-brand-green/40 transition-colors">
                  {item.year}
                </span>
                <item.icon className="text-brand-green/30 group-hover:text-brand-green transition-colors" size={24} />
              </div>
              <h3 className="text-lg font-bold text-white mb-4 tracking-tight uppercase">{item.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed font-medium">{item.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Values Section */}
        <div className="py-24 border-y border-white/5 text-center">
          <SectionHeader 
            subtitle="DLACZEGO MY?"
            title="Wartości Które Nas Definiują"
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            <div>
              <p className="text-4xl font-black text-brand-green mb-2 tracking-tighter">30+</p>
              <p className="text-[10px] font-bold tracking-[0.2em] text-white/40 uppercase">Lat Doświadczenia</p>
            </div>
            <div>
              <p className="text-4xl font-black text-brand-green mb-2 tracking-tighter">1000+</p>
              <p className="text-[10px] font-bold tracking-[0.2em] text-white/40 uppercase">Zrealizowanych Ogrodów</p>
            </div>
            <div>
              <p className="text-4xl font-black text-brand-green mb-2 tracking-tighter">4.9/5</p>
              <p className="text-[10px] font-bold tracking-[0.2em] text-white/40 uppercase">Ocena Klientów</p>
            </div>
            <div>
              <p className="text-4xl font-black text-brand-green mb-2 tracking-tighter">100%</p>
              <p className="text-[10px] font-bold tracking-[0.2em] text-white/40 uppercase">Pasji w Każdym Liściu</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

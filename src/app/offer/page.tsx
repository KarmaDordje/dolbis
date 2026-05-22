"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/SectionHeader";
import { Montserrat } from "next/font/google";
import { Sprout, Shovel, Scissors, Droplets, TreePine, Flower2, Wind, ShieldCheck } from "lucide-react";

const montserrat = Montserrat({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800", "900"] });

const services = [
  {
    title: "Kompleksowe zakładanie ogrodów",
    description: "Tworzymy ogrody od podstaw oraz przeprowadzamy pełną renowację istniejących terenów zieleni.",
    icon: TreePine,
  },
  {
    title: "Zakładanie trawników",
    description: "Siew oraz trawa z rolki. Przygotowanie podłoża i profesjonalne darniowanie.",
    icon: Shovel,
  },
  {
    title: "Nawadnianie i odwodnienia",
    description: "Projektujemy i instalujemy automatyczne systemy nawadniające oraz systemy odprowadzania wody.",
    icon: Droplets,
  },
  {
    title: "Pielęgnacja i wycinka",
    description: "Profesjonalne przycinanie drzew i krzewów, formowanie żywopłotów oraz bezpieczna wycinka.",
    icon: Scissors,
  },
  {
    title: "Obsługa terenów miejskich",
    description: "Zajmujemy się utrzymaniem zieleni w przestrzeni publicznej oraz nasadzeniami kompensacyjnymi.",
    icon: Wind,
  },
  {
    title: "Zrębkowanie i frezowanie",
    description: "Utylizacja gałęzi po wycince oraz usuwanie pni i korzeni przy pomocy specjalistycznego sprzętu.",
    icon: Sprout,
  },
];

const assortment = [
  { name: "Drzewa liściaste", examples: "Lipy, graby, buki...", image: "/images/assortment/drzewa_lisciaste.jpg" },
  { name: "Krzewy liściaste", examples: "Berberysy, tawuły, derenie...", image: "/images/assortment/krzewy_lisciaste.jpg" },
  { name: "Materiał iglasty", examples: "Tuje, sosny, świerki...", image: "/images/assortment/material_iglasty.jpg" },
  { name: "Byliny", examples: "Liliowce, funkie, floksy...", image: "/images/assortment/byliny.jpg" },
  { name: "Róże", examples: "Wielkokwiatowe, pnące, parkowe...", image: "/images/assortment/roze.jpg" },
  { name: "Pnącza", examples: "Bluszcze, rdesty, winorośle...", image: "/images/assortment/pnacza.jpg" },
  { name: "Krzewy owocowe", examples: "Maliny, porzeczki, agrest...", image: "/images/assortment/krzewy_owocowe.jpg" },
  { name: "Drzewa owocowe", examples: "Jabłonie, grusze, śliwy...", image: "/images/assortment/drzewa_owocowe.jpg" },
  { name: "Solitery", examples: "Bonsai, formowane sosny...", image: "/images/assortment/solitery.jpg" },
];

export default function OfferPage() {
  return (
    <div className={`min-h-screen bg-brand-dark pt-32 pb-24 ${montserrat.className}`}>
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Services Section */}
        <section className="mb-32">
          <SectionHeader 
            subtitle="NASZE USŁUGI"
            title="Kompleksowa Obsługa Ogrodnicza"
            description="Od projektu po realizację i stałą pielęgnację. Zadbamy o każdy detal Twojego ogrodu, wykorzystując nowoczesny sprzęt i wieloletnie doświadczenie."
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 bg-white/5 backdrop-blur-sm border border-white/5 rounded-2xl hover:bg-white/10 transition-all group"
              >
                <div className="w-12 h-12 bg-brand-green rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-brand-green-light transition-all shadow-[0_0_15px_rgba(147,192,63,0.4)]">
                  <service.icon className="text-black" size={24} />
                </div>
                <h3 className="text-lg font-bold text-white mb-3 tracking-tight">{service.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed font-medium">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Assortment Section */}
        <section className="mb-32">
          <SectionHeader 
            subtitle="CENTRUM OGRODNICZE"
            title="Szeroki Asortyment Roślin"
            description="Oferujemy zdrowy, wysokiej jakości materiał roślinny z własnej szkółki oraz od sprawdzonych dostawców. Prowadzimy sprzedaż detaliczną i hurtową."
          />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {assortment.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/5"
              >
                {/* Image background */}
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-40 group-hover:scale-105 transition-all duration-700"
                />
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent opacity-80" />

                {/* Content */}
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <h4 className="text-lg font-black tracking-tight text-white uppercase mb-2 drop-shadow-lg">{item.name}</h4>
                  <p className="text-xs text-white/60 leading-tight font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-500">{item.examples}</p>
                  
                  {/* Accent line */}
                  <div className="w-12 h-1 bg-brand-green mt-4 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <motion.section 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden py-24 px-12 text-center border border-white/5 bg-gradient-to-br from-brand-green/10 to-transparent"
        >
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-black tracking-tighter text-white mb-6 uppercase">Potrzebujesz indywidualnej wyceny?</h2>
            <p className="text-white/60 mb-10 text-sm font-medium">Zapraszamy do naszego centrum w Bydgoszczy lub do kontaktu telefonicznego w celu umówienia wizyty na Twojej posesji.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="px-8 py-4 bg-brand-green text-black text-[10px] font-black tracking-widest rounded-full hover:bg-brand-green-light transition-all shadow-[0_0_20px_rgba(147,192,63,0.3)]">SKONTAKTUJ SIĘ</a>
              <a href="tel:+48784997995" className="px-8 py-4 bg-transparent border border-brand-green/30 text-brand-green text-[10px] font-black tracking-widest rounded-full hover:bg-brand-green/10 transition-all">ZADZWOŃ TERAZ</a>
            </div>
          </div>
        </motion.section>

      </div>
    </div>
  );
}

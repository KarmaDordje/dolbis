"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/SectionHeader";
import { Montserrat } from "next/font/google";
import { Search, Filter, ArrowRight } from "lucide-react";

const montserrat = Montserrat({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800", "900"] });

const projects = [
  {
    title: "IQ Development - City Park",
    category: "Commercial",
    description: "Kompleksowe zagospodarowanie terenu osiedla, nasadzenia dużych drzew i systemy nawadniania.",
    image: "https://dolbis.pl/wp-content/uploads/2024/02/ogrody-044-scaled.jpg",
  },
  {
    title: "Budlex - Zielone Tarasy",
    category: "Commercial",
    description: "Projekt i realizacja zieleni na tarasach oraz w częściach wspólnych nowoczesnego apartamentowca.",
    image: "https://dolbis.pl/wp-content/uploads/2024/02/ogrody-018-scaled.jpg",
  },
  {
    title: "Prywatna Rezydencja - Osielsko",
    category: "Private",
    description: "Ogród w stylu minimalistycznym z dużym tarasem, oświetleniem i automatycznym nawadnianiem.",
    image: "https://dolbis.pl/wp-content/uploads/2024/02/ogrody-033-scaled.jpg",
  },
  {
    title: "Ogród Klasyczny - Niemcz",
    category: "Private",
    description: "Renowacja 20-letniego ogrodu, przywrócenie blasku starym nasadzeniom i nowe kompozycje bylinowe.",
    image: "https://dolbis.pl/wp-content/uploads/2024/02/ogrody-044-scaled.jpg",
  },
  {
    title: "Park Miejski - Rewitalizacja",
    category: "Public",
    description: "Nasadzenia drzew soliterowych oraz pielęgnacja istniejącego starodrzewu.",
    image: "https://dolbis.pl/wp-content/uploads/2024/02/ogrody-018-scaled.jpg",
  },
  {
    title: "Tereny przy Firmie X",
    category: "Commercial",
    description: "Reprezentacyjna zieleń przed siedzibą firmy, łatwa w utrzymaniu i efektowna przez cały rok.",
    image: "https://dolbis.pl/wp-content/uploads/2024/02/ogrody-033-scaled.jpg",
  },
];

export default function ProjectsPage() {
  return (
    <div className={`min-h-screen bg-brand-dark pt-32 pb-24 ${montserrat.className}`}>
      <div className="max-w-7xl mx-auto px-6">
        
        <SectionHeader 
          subtitle="NASZE REALIZACJE"
          title="Pasja Przekuta w Naturę"
          description="Od dużych inwestycji deweloperskich po kameralne ogrody prywatne. Zobacz, jak zmieniamy przestrzeń w tętniące życiem enklawy zieleni."
        />

        {/* Filter Bar (Placeholder) */}
        <div className="flex flex-wrap justify-between items-center gap-6 mb-12 py-6 border-y border-white/5">
          <div className="flex gap-8 text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase">
            <button className="text-brand-green border-b border-brand-green pb-1">Wszystkie</button>
            <button className="hover:text-brand-green transition-colors">Komercyjne</button>
            <button className="hover:text-brand-green transition-colors">Prywatne</button>
            <button className="hover:text-brand-green transition-colors">Publiczne</button>
          </div>
          <div className="flex items-center gap-2 text-brand-green/50">
            <Search size={14} />
            <input 
              type="text" 
              placeholder="SZUKAJ PROJEKTU..." 
              className="bg-transparent border-none outline-none text-[10px] font-bold tracking-widest placeholder:text-white/20 uppercase w-48 text-white"
            />
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-brand-dark aspect-square overflow-hidden cursor-pointer"
            >
              {/* Image */}
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-full object-cover opacity-60 group-hover:opacity-30 group-hover:scale-105 transition-all duration-700"
              />
              
              {/* Overlay Content */}
              <div className="absolute inset-0 p-10 flex flex-col justify-between z-10">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-bold tracking-[0.3em] text-brand-green uppercase bg-brand-green/10 backdrop-blur-md px-3 py-1.5 rounded border border-brand-green/20">
                    {project.category}
                  </span>
                  <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center -rotate-45 group-hover:rotate-0 group-hover:bg-brand-green group-hover:border-brand-green group-hover:text-black transition-all duration-500 bg-white/5 backdrop-blur-md text-white">
                    <ArrowRight size={16} />
                  </div>
                </div>
                
                <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-xl font-black text-white mb-3 tracking-tighter uppercase leading-tight">
                    {project.title}
                  </h3>
                  <p className="text-[11px] text-white/0 group-hover:text-white/60 transition-all duration-500 leading-relaxed font-medium">
                    {project.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>


      </div>
    </div>
  );
}

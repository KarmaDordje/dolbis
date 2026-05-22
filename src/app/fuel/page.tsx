"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/SectionHeader";
import { Montserrat } from "next/font/google";
import { Flame, Leaf, Zap, Thermometer } from "lucide-react";

const montserrat = Montserrat({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800", "900"] });

const products = [
  {
    title: "Brykiet Drzewny Iglasty",
    subtitle: "Kostka RUF",
    description: "Ekologiczny materiał opałowy produkowany z czystych trocin drzew iglastych. Idealny do kominków i kotłów CO.",
    specs: [
      { label: "Waga", value: "10 kg / opakowanie" },
      { label: "Ilość", value: "12 kostek w paczce" },
      { label: "Popiół", value: "< 0.5% (Nawóz)" },
      { label: "Wartość opałowa", value: "Wysoka (~18-19 MJ/kg)" },
    ],
    benefits: [
      { icon: Leaf, text: "Ekologiczny i bez dymu" },
      { icon: Zap, text: "Bardzo mała ilość popiołu" },
      { icon: Thermometer, text: "Stała temperatura spalania" },
    ],
  },
  {
    title: "Drewno Opałowe",
    subtitle: "Liściaste i Iglaste",
    description: "Starannie wyselekcjonowane i przesuszone drewno opałowe różnych gatunków. Gotowe do natychmiastowego użycia.",
    specs: [
      { label: "Gatunki", value: "Buk, Dąb, Grab, Sosna" },
      { label: "Stan", value: "Przesuszone (sezonowane)" },
      { label: "Zastosowanie", value: "Kominki, Piecyki, Kuchnie" },
      { label: "Dostępność", value: "Cały rok" },
    ],
    benefits: [
      { icon: Flame, text: "Długi czas palenia" },
      { icon: Zap, text: "Wysoka kaloryczność" },
      { icon: Leaf, text: "Naturalne pochodzenie" },
    ],
  },
];

export default function FuelPage() {
  return (
    <div className={`min-h-screen bg-brand-dark pt-32 pb-24 ${montserrat.className}`}>
      <div className="max-w-7xl mx-auto px-6">
        
        <SectionHeader 
          subtitle="MATERIAŁY OPAŁOWE"
          title="Ekologiczne Ciepło dla Twojego Domu"
          description="Oferujemy wysokiej jakości brykiet drzewny oraz sezonowane drewno opałowe. Dbamy o to, aby nasze produkty były wydajne i przyjazne dla środowiska."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-24">
          {products.map((product, index) => (
            <motion.div
              key={product.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group p-8 md:p-12 bg-white/5 border border-white/5 rounded-3xl hover:bg-white/10 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start mb-12">
                  <div>
                    <h3 className="text-2xl md:text-3xl font-black text-white tracking-tighter uppercase mb-2">
                      {product.title}
                    </h3>
                    <p className="text-[10px] font-bold tracking-[0.4em] text-brand-green/40 uppercase">
                      {product.subtitle}
                    </p>
                  </div>
                  <div className="w-14 h-14 rounded-2xl bg-brand-green flex items-center justify-center shadow-[0_0_20px_rgba(147,192,63,0.3)] group-hover:scale-110 transition-transform">
                    <Flame className="text-black" size={28} />
                  </div>
                </div>

                <p className="text-sm text-white/60 leading-relaxed font-medium mb-12 max-w-md">
                  {product.description}
                </p>

                <div className="grid grid-cols-2 gap-6 mb-12 py-8 border-y border-white/5">
                  {product.specs.map((spec) => (
                    <div key={spec.label}>
                      <p className="text-[9px] font-bold tracking-[0.2em] text-white/30 uppercase mb-2">{spec.label}</p>
                      <p className="text-xs font-bold text-white uppercase">{spec.value}</p>
                    </div>
                  ))}
                </div>

                <div className="space-y-4 mb-12">
                  {product.benefits.map((benefit, i) => (
                    <div key={i} className="flex items-center gap-4 text-white/50">
                      <benefit.icon size={16} className="text-brand-green/40" />
                      <span className="text-[11px] font-bold tracking-widest uppercase">{benefit.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              <a 
                href="/contact" 
                className="w-full py-5 bg-brand-green text-black text-center text-[10px] font-black tracking-[0.3em] rounded-xl hover:bg-brand-green-light transition-all uppercase shadow-[0_0_15px_rgba(147,192,63,0.2)]"
              >
                ZAMÓW Z DOSTAWĄ
              </a>
            </motion.div>
          ))}
        </div>

        {/* Info Banner */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="p-12 bg-white/5 border border-white/5 rounded-3xl text-center"
        >
          <p className="text-[11px] text-white/40 leading-relaxed font-medium max-w-3xl mx-auto">
            <span className="text-brand-green font-bold">Ważne info:</span> Popiół powstały ze spalania naszego brykietu jest w 100% ekologiczny i zawiera cenne minerały. Może być z powodzeniem stosowany jako nawóz w Twoim ogrodzie!
          </p>
        </motion.div>

      </div>
    </div>
  );
}

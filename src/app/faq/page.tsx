"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeader } from "@/components/SectionHeader";
import { Montserrat } from "next/font/google";
import { Plus, Minus } from "lucide-react";

const montserrat = Montserrat({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800", "900"] });

const faqs = [
  {
    question: "W jakich miesiącach najlepiej planować zakładanie ogrodu?",
    answer: "Najlepszym czasem na intensywne prace w ogrodzie jest wiosna (marzec-maj) oraz jesień (wrzesień-listopad). Jednak dzięki nowoczesnym technologiom i roślinom w pojemnikach, nasadzenia możemy realizować przez cały sezon wegetacyjny.",
  },
  {
    question: "Czy oferują Państwo darmową wycenę?",
    answer: "Wstępna konsultacja telefoniczna jest zawsze bezpłatna. Wizyta na posesji w celu dokonania pomiarów i szczegółowej wyceny jest płatna, jednak kwota ta jest odliczana od końcowego kosztu realizacji projektu.",
  },
  {
    question: "Jakie gatunki roślin najlepiej sprawdzają się w polskim klimacie?",
    answer: "W naszym centrum oferujemy rośliny w pełni zaaklimatyzowane do polskich warunków. Szczególnie polecamy rodzime gatunki drzew liściastych, tuje, jałowce oraz byliny, które są mrozoodporne i łatwe w pielęgnacji.",
  },
  {
    question: "Czy zajmują się Państwo również pielęgnacją już istniejących ogrodów?",
    answer: "Tak, oferujemy kompleksowe usługi pielęgnacyjne: od cięcia sanitarnego i formowania żywopłotów, przez nawożenie, aż po regenerację trawników i serwis systemów nawadniających.",
  },
  {
    question: "Jaki jest czas oczekiwania na realizację projektu?",
    answer: "Czas oczekiwania zależy od sezonu i skomplikowania projektu. Zazwyczaj termin realizacji wynosi od 2 do 6 tygodni od momentu akceptacji projektu i kosztorysu.",
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className={`min-h-screen bg-black pt-32 pb-24 ${montserrat.className}`}>
      <div className="max-w-3xl mx-auto px-6">
        
        <SectionHeader 
          subtitle="POMOC I PORADY"
          title="Najczęściej Zadawane Pytania"
          description="Zebraliśmy odpowiedzi na pytania, które najczęściej zadają nasi klienci. Jeśli nie znajdziesz tu odpowiedzi, zapraszamy do kontaktu."
        />

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="border border-white/10 rounded-2xl overflow-hidden bg-white/5"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full p-6 text-left flex justify-between items-center hover:bg-white/5 transition-all"
              >
                <span className="text-xs font-bold text-white uppercase tracking-widest leading-relaxed pr-8">
                  {faq.question}
                </span>
                <div className="flex-shrink-0 w-8 h-8 rounded-full border border-white/10 flex items-center justify-center">
                  {openIndex === index ? <Minus size={14} /> : <Plus size={14} />}
                </div>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="p-6 pt-0 text-[11px] text-white/50 leading-relaxed font-medium border-t border-white/5">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        <div className="mt-24 p-10 bg-gradient-to-br from-white/10 to-transparent border border-white/10 rounded-3xl text-center">
          <h3 className="text-xl font-black text-white mb-4 uppercase tracking-tighter">Nadal masz wątpliwości?</h3>
          <p className="text-xs text-white/50 mb-8 font-medium">Nasi eksperci chętnie odpowiedzą na wszystkie Twoje pytania telefonicznie lub osobiście w naszym centrum.</p>
          <a href="/contact" className="inline-block px-8 py-4 bg-white text-black text-[10px] font-black tracking-[0.3em] rounded-full hover:bg-white/90 transition-all uppercase">ZAPYTAJ EKSPERTA</a>
        </div>

      </div>
    </div>
  );
}

"use client";

import { SectionHeader } from "@/components/SectionHeader";
import { Montserrat } from "next/font/google";

const montserrat = Montserrat({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800", "900"] });

export default function PrivacyPage() {
  return (
    <div className={`min-h-screen bg-black pt-32 pb-24 ${montserrat.className}`}>
      <div className="max-w-4xl mx-auto px-6">
        
        <SectionHeader 
          subtitle="LEGAL"
          title="Polityka Prywatności"
          description="Informacje o tym, jak dbamy o Twoje dane osobowe i jakie prawa Ci przysługują zgodnie z RODO."
        />

        <div className="space-y-12 text-white/70 leading-relaxed font-medium">
          
          <section>
            <h3 className="text-white text-lg font-bold mb-4 uppercase tracking-tight">1. Administrator Danych</h3>
            <p className="text-sm">
              Administratorem Twoich danych osobowych jest firma F.W. DOL-BIS Lucyna Dolna z siedzibą w Bydgoszczy, ul. Zamczysko 14a, 85-689 Bydgoszcz. NIP: 5541024316.
            </p>
          </section>

          <section>
            <h3 className="text-white text-lg font-bold mb-4 uppercase tracking-tight">2. Cel Przetwarzania</h3>
            <p className="text-sm">
              Twoje dane przetwarzane są w celu:
            </p>
            <ul className="list-disc list-inside mt-4 space-y-2 text-xs">
              <li>Udzielenia odpowiedzi na zapytania przesłane przez formularz kontaktowy.</li>
              <li>Realizacji zamówień na rośliny oraz usługi ogrodnicze.</li>
              <li>Wystawiania faktur i prowadzenia dokumentacji księgowej.</li>
              <li>Marketingu bezpośredniego własnych produktów i usług.</li>
            </ul>
          </section>

          <section>
            <h3 className="text-white text-lg font-bold mb-4 uppercase tracking-tight">3. Twoje Prawa</h3>
            <p className="text-sm">
              Masz prawo do:
            </p>
            <ul className="list-disc list-inside mt-4 space-y-2 text-xs">
              <li>Dostępu do swoich danych oraz otrzymania ich kopii.</li>
              <li>Sprostowania (poprawiania) swoich danych.</li>
              <li>Usunięcia danych (prawo do bycia zapomnianym).</li>
              <li>Ograniczenia przetwarzania danych.</li>
              <li>Wniesienia sprzeciwu wobec przetwarzania.</li>
            </ul>
          </section>

          <section>
            <h3 className="text-white text-lg font-bold mb-4 uppercase tracking-tight">4. Czas Przechowywania</h3>
            <p className="text-sm">
              Dane będą przechowywane przez okres niezbędny do realizacji celu, dla którego zostały zebrane, lub do momentu wycofania zgody, a po tym czasie przez okres wymagany przepisami prawa (np. księgowość - 5 lat).
            </p>
          </section>

          <section>
            <h3 className="text-white text-lg font-bold mb-4 uppercase tracking-tight">5. Kontakt w Sprawach Prywatności</h3>
            <p className="text-sm">
              Wszelkie pytania dotyczące ochrony danych prosimy kierować na adres email: <span className="text-white underline">biuro@dolbis.pl</span>.
            </p>
          </section>

        </div>

      </div>
    </div>
  );
}

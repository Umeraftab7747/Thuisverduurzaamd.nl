import React from "react";
import { Check, Clock, HelpCircle, Shield, Sparkles, UserCheck, Wrench } from "lucide-react";

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      num: "01",
      title: "Doe de woningcheck",
      desc: "Vul uw woninggegevens in via het online formulier of neem direct contact met ons op via WhatsApp."
    },
    {
      num: "02",
      title: "Persoonlijke beoordeling",
      desc: "We bespreken uw woningtype, bouwjaar, energielabel, comfortwensen en mogelijke isolatiemaatregelen."
    },
    {
      num: "03",
      title: "Vakkundige uitvoering",
      desc: "De gekozen werkzaamheden worden zorgvuldig ingepland en uitgevoerd via een gecertificeerde vakpartij uit ons netwerk."
    },
    {
      num: "04",
      title: "Subsidiebegeleiding",
      desc: "Na afronding van de werkzaamheden helpen we u met het klaarmaken van het dossier en de subsidieaanvraag."
    }
  ];

  return (
    <section className="section-py bg-[#faf9f5]">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0d2b1d] tracking-tight">
            Zo werkt Thuisverduurzaamd
          </h2>
          <p className="text-[#4a5c53] text-base mt-3">
            Geen ingewikkelde procedures of urenlang zoeken naar de juiste formulieren. Wij begeleiden u helder en betrouwbaar van start tot finish.
          </p>
        </div>

        {/* 4 Steps Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s) => (
            <div
              key={s.num}
              className="bg-white rounded-2xl p-6 sm:p-7 border border-[#e2e8e3] relative hover:border-[#1b633f] transition-all shadow-xs"
            >
              <div className="w-10 h-10 rounded-xl bg-[#0d2b1d] text-white flex items-center justify-center font-bold text-sm mb-5">
                {s.num}
              </div>

              <h3 className="text-lg font-bold text-[#0d2b1d] mb-2">
                {s.title}
              </h3>

              <p className="text-sm text-[#4a5c53] leading-relaxed">
                {s.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Centered CTA */}
        <div className="mt-12 text-center">
          <a
            href="#woningcheck"
            className="inline-flex items-center gap-2 bg-[#1b633f] hover:bg-[#16402c] text-white font-semibold text-sm px-6 py-3 rounded-xl transition-all shadow-xs"
          >
            <span>Start mijn woningcheck</span>
          </a>
        </div>
      </div>
    </section>
  );
};

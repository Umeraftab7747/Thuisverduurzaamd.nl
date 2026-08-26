import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const SubsidyEducation: React.FC = () => {
  const steps = [
    {
      number: "01",
      title: "Woningcheck",
      description: "We bekijken uw woning en wensen."
    },
    {
      number: "02",
      title: "Isolatie kiezen",
      description: "Samen bepalen we passende maatregelen."
    },
    {
      number: "03",
      title: "Werkzaamheden",
      description: "De isolatie wordt uitgevoerd door een geschikte vakpartij."
    },
    {
      number: "04",
      title: "Subsidie aanvragen",
      description: "Wij helpen bij de benodigde gegevens en aanvraag."
    }
  ];

  return (
    <section className="section-py bg-white border-y border-[#e2e8e3]">
      <div className="container-custom">
        {/* Header */}
        <div className="max-w-2xl mb-12 lg:mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-[#1b633f] block mb-2">
            Subsidietraject (ISDE)
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#0d2b1d] tracking-tight leading-tight">
            Isoleren én kijken welke subsidie mogelijk is
          </h2>
        </div>

        {/* Horizontal Process on Desktop / Vertical Timeline on Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-8 relative mb-14">
          {/* Subtle connecting process line on desktop */}
          <div className="hidden md:block absolute top-6 left-0 right-0 h-0.5 bg-[#e2e8e3] -z-0"></div>

          {steps.map((step) => (
            <div key={step.number} className="relative z-10 bg-white md:bg-transparent pr-4">
              <div className="w-12 h-12 rounded-2xl bg-[#0d2b1d] text-white flex items-center justify-center font-bold text-base mb-5 shadow-xs border-4 border-white">
                {step.number}
              </div>
              <h3 className="text-xl font-bold text-[#0d2b1d] mb-1.5">
                {step.title}
              </h3>
              <p className="text-sm sm:text-base text-[#4a5c53] leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Minimal Official Source Link */}
        <div className="flex items-center justify-between flex-wrap gap-4 pt-6 border-t border-[#e2e8e3]">
          <p className="text-xs sm:text-sm text-[#4a5c53]">
            ISDE-subsidie wordt achteraf aangevraagd volgens de geldende RVO voorwaarden.
          </p>
          <a
            href="https://www.rvo.nl/subsidies-financiering/isde/woningeigenaren"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1b633f] hover:text-[#0d2b1d] transition-colors"
          >
            <span>Bekijk actuele RVO voorwaarden</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};

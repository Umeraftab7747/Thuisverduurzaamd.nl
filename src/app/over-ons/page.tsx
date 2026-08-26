import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { getWhatsAppUrl } from "@/config/site";
import { DarkCTASection } from "@/components/sections/DarkCTASection";
import { ShieldCheck, CheckCircle2, Award, Users, Compass, FileText, MessageSquare } from "lucide-react";

export const metadata: Metadata = {
  title: "Over Thuisverduurzaamd | Isolatie & Subsidiebegeleiding",
  description: "Leer meer over Thuisverduurzaamd. Wij combineren jarenlange ervaring in woningisolatie met deskundige subsidiebegeleiding voor Nederlandse woningeigenaren.",
  alternates: {
    canonical: "/over-ons",
  },
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-28 sm:pt-36 pb-16 bg-[#faf9f5] border-b border-[#e2e8e3]">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0d2b1d] leading-tight mb-4">
              Verduurzamen met één duidelijk aanspreekpunt
            </h1>

            <p className="text-base sm:text-lg text-[#4a5c53] leading-relaxed">
              Het verduurzamen van een woning brengt veel keuzes met zich mee: welke isolatiemaatregel heeft de hoogste prioriteit, welke partij levert gegarandeerde kwaliteit en hoe benut u de beschikbare subsidies optimaal? Thuisverduurzaamd is opgericht om woningeigenaren hierin van begin tot eind te ontzorgen.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values / Why Us */}
      <section className="section-py bg-white">
        <div className="container-custom">
          <div className="max-w-2xl mb-12">
            <h2 className="text-3xl font-bold text-[#0d2b1d] tracking-tight">
              Waarom Thuisverduurzaamd?
            </h2>
            <p className="text-[#4a5c53] text-base mt-2">
              Onze werkwijze rust op drie duidelijke pijlers: diepgaande kennis, betrouwbare vakmensen en actieve begeleiding.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-[#faf9f5] border border-[#e2e8e3] flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-white border border-[#e2e8e3] flex items-center justify-center text-[#1b633f] mb-6 shadow-2xs">
                  <Award className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[#0d2b1d] mb-3">
                  Kennis van subsidie én uitvoering
                </h3>
                <p className="text-sm text-[#4a5c53] leading-relaxed">
                  Met meer dan 10 jaar gecombineerde ervaring in de verduurzamings- en isolatiemarkt weten wij precies welke technische eisen en subsidiekaders (zoals ISDE) gelden voor verschillende woningtypes.
                </p>
              </div>
            </div>

            <div className="p-8 rounded-2xl bg-[#faf9f5] border border-[#e2e8e3] flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-white border border-[#e2e8e3] flex items-center justify-center text-[#1b633f] mb-6 shadow-2xs">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[#0d2b1d] mb-3">
                  Een netwerk van gecertificeerde vakmensen
                </h3>
                <p className="text-sm text-[#4a5c53] leading-relaxed">
                  Wij werken uitsluitend samen met gekwalificeerde en ingeschreven isolatiebedrijven die werken volgens de geldende normen, inclusief natuurinclusief isoleren en de juiste meldcodes.
                </p>
              </div>
            </div>

            <div className="p-8 rounded-2xl bg-[#faf9f5] border border-[#e2e8e3] flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-white border border-[#e2e8e3] flex items-center justify-center text-[#1b633f] mb-6 shadow-2xs">
                  <Compass className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[#0d2b1d] mb-3">
                  Duidelijke begeleiding van begin tot eind
                </h3>
                <p className="text-sm text-[#4a5c53] leading-relaxed">
                  Van de eerste woningcheck en technische opname tot de vakkundige uitvoering en de uiteindelijke subsidieaanvraag bij de RVO: u behoudt altijd één vast en benaderbaar aanspreekpunt.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Practical Process Reassurance */}
      <section className="section-py bg-[#faf9f5] border-t border-[#e2e8e3]">
        <div className="container-custom">
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#e2e8e3] max-w-4xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0d2b1d] mb-4">
              Onze belofte aan Nederlandse woningeigenaren
            </h2>
            <p className="text-[#4a5c53] text-base leading-relaxed mb-6">
              Wij geloven in transparantie, nuchterheid en duidelijke afspraken. Geen vage verkooppraatjes of onrealistische besparingsclaims, maar realistisch advies dat past bij uw woning en budget.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#e2e8e3]">
              <div className="flex items-center gap-3 text-sm text-[#0d2b1d]">
                <CheckCircle2 className="w-4 h-4 text-[#1b633f] shrink-0" />
                <span>Geen verplichtingen vooraf</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-[#0d2b1d]">
                <CheckCircle2 className="w-4 h-4 text-[#1b633f] shrink-0" />
                <span>Eerlijk inzicht in subsidiemogelijkheden</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-[#0d2b1d]">
                <CheckCircle2 className="w-4 h-4 text-[#1b633f] shrink-0" />
                <span>Altijd bereikbaar via WhatsApp</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-[#0d2b1d]">
                <CheckCircle2 className="w-4 h-4 text-[#1b633f] shrink-0" />
                <span>Vaste begeleiding bij uw subsidiedossier</span>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#e2e8e3] flex flex-wrap items-center gap-4">
              <Link
                href="/#woningcheck"
                className="inline-flex items-center gap-2 bg-[#1b633f] hover:bg-[#16402c] text-white font-semibold text-sm px-6 py-3 rounded-xl transition-all shadow-xs"
              >
                <span>Doe de gratis woningcheck</span>
              </Link>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#faf9f5] hover:bg-[#e2e8e3] text-[#0d2b1d] font-semibold text-sm px-5 py-3 rounded-xl border border-[#e2e8e3] transition-all"
              >
                <MessageSquare className="w-4 h-4 text-[#1b633f]" />
                <span>Stel een vraag via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Dark CTA */}
      <DarkCTASection />
    </>
  );
}

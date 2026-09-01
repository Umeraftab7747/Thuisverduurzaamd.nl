import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { getWhatsAppUrl } from "@/config/site";
import { DarkCTASection } from "@/components/sections/DarkCTASection";
import { MessageSquare } from "lucide-react";

export const metadata: Metadata = {
  title: "Over Thuis Verduurzaamd | Isolatie & Subsidiebegeleiding",
  description: "Leer meer over Thuis Verduurzaamd. Wij combineren jarenlange ervaring in woningisolatie met deskundige subsidiebegeleiding voor Nederlandse woningeigenaren.",
  alternates: {
    canonical: "/over-ons",
  },
};

const pillars = [
  {
    title: "Kennis van subsidie én uitvoering",
    body: "Met meer dan 10 jaar gecombineerde ervaring in de verduurzamings- en isolatiemarkt weten wij precies welke technische eisen en subsidiekaders (zoals ISDE) gelden voor verschillende woningtypes.",
  },
  {
    title: "Een netwerk van gecertificeerde vakmensen",
    body: "Wij werken uitsluitend samen met gekwalificeerde en ingeschreven isolatiebedrijven die werken volgens de geldende normen, inclusief natuurinclusief isoleren en de juiste meldcodes.",
  },
  {
    title: "Duidelijke begeleiding van begin tot eind",
    body: "Van de eerste woningcheck en technische opname tot de vakkundige uitvoering en de uiteindelijke subsidieaanvraag bij de RVO: u behoudt altijd één vast en benaderbaar aanspreekpunt.",
  },
];

const promises = [
  "Geen verplichtingen vooraf",
  "Eerlijk inzicht in subsidiemogelijkheden",
  "Altijd bereikbaar via WhatsApp",
  "Vaste begeleiding bij uw subsidiedossier",
];

export default function AboutPage() {
  return (
    <>
      <section className="pt-24 sm:pt-32 pb-10 sm:pb-14 bg-cream border-b border-subtle">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-heading text-forest mb-3">
              Verduurzamen met één duidelijk aanspreekpunt
            </h1>
            <p className="text-base sm:text-body-lg text-muted-custom leading-relaxed">
              Het verduurzamen van een woning brengt veel keuzes met zich mee: welke isolatiemaatregel heeft de hoogste prioriteit, welke partij levert gegarandeerde kwaliteit en hoe benut u de beschikbare subsidies optimaal? Thuis Verduurzaamd is opgericht om woningeigenaren hierin van begin tot eind te ontzorgen.
            </p>
          </div>
        </div>
      </section>

      <section className="section-py bg-surface-card">
        <div className="container-custom">
          <div className="max-w-2xl mb-8 md:mb-10">
            <h2 className="text-heading text-forest">Waarom Thuis Verduurzaamd?</h2>
            <p className="text-muted-custom text-base mt-2">
              Onze werkwijze rust op drie duidelijke pijlers: diepgaande kennis, betrouwbare vakmensen en actieve begeleiding.
            </p>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
            {pillars.map((pillar, index) => (
              <li key={pillar.title}>
                <span className="text-label tabular-nums">0{index + 1}</span>
                <h3 className="text-xl font-semibold text-forest mt-1 mb-2">{pillar.title}</h3>
                <p className="text-sm text-muted-custom leading-relaxed">{pillar.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-py-tight bg-cream border-t border-subtle">
        <div className="container-custom max-w-3xl">
          <h2 className="text-2xl sm:text-3xl font-semibold text-forest mb-3">
            Onze belofte aan Nederlandse woningeigenaren
          </h2>
          <p className="text-muted-custom text-base leading-relaxed mb-6">
            Wij geloven in transparantie, nuchterheid en duidelijke afspraken. Geen vage verkooppraatjes of onrealistische besparingsclaims, maar realistisch advies dat past bij uw woning en budget.
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-subtle pt-6">
            {promises.map((item) => (
              <li key={item} className="text-sm text-forest pl-4 border-l-2 border-green-brand">
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-8 pt-6 border-t border-subtle flex flex-wrap items-center gap-3">
            <Link href="/#woningcheck" className="btn-primary">
              Doe de gratis woningcheck
            </Link>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <MessageSquare className="w-4 h-4 text-green-brand" aria-hidden="true" />
              Stel een vraag via WhatsApp
            </a>
          </div>
        </div>
      </section>

      <DarkCTASection />
    </>
  );
};

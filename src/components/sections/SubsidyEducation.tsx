import React from "react";
import { SubsidyRatesTable } from "./SubsidyRatesTable";

export const SubsidyEducation: React.FC = () => {
  const steps = [
    {
      number: "01",
      title: "Woningcheck",
      description: "We bekijken uw woning en wensen.",
    },
    {
      number: "02",
      title: "Isolatie kiezen",
      description: "Samen bepalen we passende maatregelen.",
    },
    {
      number: "03",
      title: "Werkzaamheden",
      description: "Isolatie uitgevoerd door een geschikte vakpartij.",
    },
    {
      number: "04",
      title: "Subsidie aanvragen",
      description: "Wij helpen bij de benodigde gegevens en aanvraag.",
    },
  ];

  return (
    <section className="section-py border-y border-subtle bg-surface-card max-md:py-8">
      <div className="container-custom">
        <div className="mb-5 max-w-2xl md:mb-10">
          <h2 className="font-display text-heading text-forest">Subsidietraject (ISDE)</h2>
          <p className="mt-1.5 text-sm text-muted-custom md:mt-2 md:text-base">
            Isoleren én kijken welke subsidie mogelijk is
          </p>
        </div>

        <p className="text-label mb-3 md:hidden" aria-hidden="true">
          Veeg voor alle stappen →
        </p>

        <ol
          className="mb-6 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain pb-1 [-ms-overflow-style:none] [scrollbar-width:none] md:mb-10 md:grid md:snap-none md:grid-cols-4 md:gap-8 md:overflow-visible xl:gap-10 [&::-webkit-scrollbar]:hidden max-md:-mx-4 max-md:scroll-px-4 max-md:px-4"
          aria-label="Stappen subsidietraject"
        >
          {steps.map((step) => (
            <li
              key={step.number}
              className="w-[min(72vw,15.5rem)] shrink-0 snap-start rounded-xl border border-subtle bg-cream p-3.5 md:w-auto md:shrink md:rounded-none md:border-0 md:bg-transparent md:p-0"
            >
              <span className="font-display text-label tabular-nums">{step.number}</span>
              <h3 className="font-display mt-1 text-sm font-semibold text-forest md:mt-1 md:text-base lg:text-lg">
                {step.title}
              </h3>
              <p className="mt-1 text-xs leading-snug text-muted-custom md:text-sm md:leading-relaxed">
                {step.description}
              </p>
            </li>
          ))}
        </ol>

        <details className="group mb-6 md:hidden">
          <summary className="font-display cursor-pointer list-none text-sm font-semibold text-turf-green marker:content-none [&::-webkit-details-marker]:hidden">
            <span className="inline-flex items-center gap-2">
              Bekijk ISDE-bedragen per m²
              <span
                className="text-muted-alt transition-transform group-open:rotate-180"
                aria-hidden="true"
              >
                ▾
              </span>
            </span>
          </summary>
          <div className="mt-4">
            <SubsidyRatesTable />
          </div>
        </details>

        <div className="mb-8 hidden md:mb-10 md:block">
          <h3 className="font-display mb-4 text-lg font-semibold text-forest">
            Indicatieve ISDE-bedragen per m²
          </h3>
          <SubsidyRatesTable />
        </div>

        <div className="flex flex-col gap-3 border-t border-subtle pt-5 sm:flex-row sm:items-center sm:justify-between md:pt-6">
          <p className="max-w-xl text-xs text-muted-custom sm:text-sm">
            ISDE-subsidie wordt achteraf aangevraagd volgens de geldende RVO-voorwaarden.
          </p>
          <a
            href="https://www.rvo.nl/subsidies-financiering/isde/woningeigenaren"
            target="_blank"
            rel="noopener noreferrer"
            className="text-link shrink-0"
          >
            Actuele RVO-voorwaarden
          </a>
        </div>
      </div>
    </section>
  );
};

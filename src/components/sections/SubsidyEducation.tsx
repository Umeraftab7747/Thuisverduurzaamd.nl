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
    <section className="section-py bg-surface-card border-y border-subtle">
      <div className="container-custom">
        <div className="max-w-2xl mb-8 md:mb-10">
          <h2 className="text-heading text-forest">Subsidietraject (ISDE)</h2>
          <p className="text-muted-custom text-base mt-2">
            Isoleren én kijken welke subsidie mogelijk is
          </p>
        </div>

        <ol className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-8 mb-8 md:mb-10">
          {steps.map((step) => (
            <li key={step.number}>
              <span className="text-label tabular-nums">{step.number}</span>
              <h3 className="text-base sm:text-lg font-semibold text-forest mt-1 mb-1">
                {step.title}
              </h3>
              <p className="text-xs sm:text-sm text-muted-custom leading-relaxed">
                {step.description}
              </p>
            </li>
          ))}
        </ol>

        <div className="mb-8 md:mb-10">
          <h3 className="text-lg font-semibold text-forest mb-4">
            Indicatieve ISDE-bedragen per m²
          </h3>
          <SubsidyRatesTable />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-6 border-t border-subtle">
          <p className="text-xs sm:text-sm text-muted-custom max-w-xl">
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

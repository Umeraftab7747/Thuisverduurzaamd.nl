"use client";

import React, { useState } from "react";
import Link from "next/link";

interface HouseZone {
  id: string;
  name: string;
  subTitle: string;
  lossNote: string;
  solution: string;
  serviceSlug: string;
}

const houseZones: HouseZone[] = [
  {
    id: "dak",
    name: "Dakisolatie",
    subTitle: "Stijgende warmte verlaat ongehinderd het huis",
    lossNote:
      "Omdat warme lucht opstijgt, kan via een slecht geïsoleerd dak aanzienlijk veel warmte verloren gaan.",
    solution:
      "Dakisolatie aan de binnenzijde van het dakbeschot — ideaal wanneer de zolder als leefruimte wordt gebruikt.",
    serviceSlug: "dakisolatie",
  },
  {
    id: "vlieringvloer",
    name: "Zolder/vlieringvloer",
    subTitle: "Warmte stijgt op naar een koude, ongeïsoleerde zolder",
    lossNote:
      "Als uw zolder niet verwarmd wordt, trekt warme lucht omhoog en verliest u veel energie via de ongeïsoleerde zoldervloer.",
    solution:
      "Isolatiemateriaal tussen of bovenop de balken van de zoldervloer, zodat de warmte in de verdieping eronder blijft.",
    serviceSlug: "zolder-vlieringvloerisolatie",
  },
  {
    id: "gevel",
    name: "Gevel & Buitenmuren",
    subTitle: "Koude straling en tocht via grote muuroppervlakken",
    lossNote:
      "Buitenmuren vormen het grootste oppervlak in contact met de koude buitenlucht.",
    solution:
      "Binnen- of buitengevelisolatie met hoogwaardige isolatiepanelen of voorzetwanden.",
    serviceSlug: "gevelisolatie",
  },
  {
    id: "spouw",
    name: "Spouwmuur",
    subTitle: "Holle ruimte tussen binnen- en buitenblad",
    lossNote:
      "Woningen van vóór 1985 hebben vaak een niet-geïsoleerde spouw waarin lucht vrij circuleert en afkoelt.",
    solution:
      "Snel inblazen van HR++ isolatieparels of minerale wol via het voegwerk.",
    serviceSlug: "spouwmuurisolatie",
  },
  {
    id: "glas",
    name: "Ramen & Kozijnen",
    subTitle: "Koudeval en tocht rondom verouderde beglazing",
    lossNote:
      "Enkel glas of oud dubbel glas geleidt kou direct naar binnen en veroorzaakt vocht/condens.",
    solution: "Vervanging door HR++ glas of Triple (HR+++) isolatieglas.",
    serviceSlug: "glasisolatie",
  },
  {
    id: "vloer",
    name: "Vloer Begane Grond",
    subTitle: "Optrekkende kou en tocht vanuit de kruipruimte",
    lossNote:
      "Koude vloeren zorgen voor een onaangenaam kil gevoel, zelfs als de thermostaat hoog staat.",
    solution: "Naadloze isolatie aan de onderkant van de vloer via de kruipruimte.",
    serviceSlug: "vloerisolatie",
  },
  {
    id: "kruipruimte",
    name: "Bodem & Kruipruimte",
    subTitle: "Vocht, condens en muffe geuren uit de grond",
    lossNote:
      "Grondvocht en lage temperaturen trekken omhoog en tasten leidingen en het leefklimaat aan.",
    solution:
      "Aanbrengen van isolatiechips of EPS parels op de bodem van de kruipruimte.",
    serviceSlug: "bodemisolatie",
  },
];

function zoneFill(activeZone: string, zoneId: string, defaultFill: string) {
  return activeZone === zoneId ? "#EAF960" : defaultFill;
}

function zoneStroke(activeZone: string, zoneId: string) {
  return activeZone === zoneId ? "#0A713C" : "#64748b";
}

function zoneStrokeWidth(activeZone: string, zoneId: string, active = 3, inactive = 1.5) {
  return activeZone === zoneId ? active : inactive;
}

export const HouseSystemDiagram: React.FC = () => {
  const [activeZone, setActiveZone] = useState<string>("dak");

  const currentZone = houseZones.find((z) => z.id === activeZone) || houseZones[0];

  return (
    <div className="border-y border-muted py-6 sm:py-10 md:py-14">
      <div className="grid gap-4 lg:grid-cols-12 lg:gap-10">
        <h3 className="text-3xl font-bold leading-tight tracking-tight text-forest sm:text-4xl lg:col-span-5">
          Waar verliest een woning warmte?
        </h3>
        <p className="max-w-2xl text-base leading-relaxed text-muted-custom sm:text-lg lg:col-span-7 lg:pt-1">
          Een woning functioneert als één thermisch geheel. Klik op de verschillende zones in het
          architecturale model om te zien waar warmte weglekt en welke oplossing het meeste verschil
          maakt.
        </p>
      </div>

      <div
        role="group"
        aria-label="Kies een onderdeel van de woning"
        className="mt-6 grid grid-cols-2 gap-x-3 gap-y-1 border-b border-muted sm:mt-10 sm:grid-cols-3 lg:grid-cols-4"
      >
        {houseZones.map((zone) => (
          <button
            key={zone.id}
            type="button"
            aria-pressed={activeZone === zone.id}
            onClick={() => setActiveZone(zone.id)}
            className={`-mb-px border-b-2 py-3 text-left text-sm transition-colors sm:text-[15px] ${
              activeZone === zone.id
                ? "border-green-brand font-semibold text-forest"
                : "border-transparent font-medium text-muted-alt hover:border-[#a8b5ad] hover:text-forest"
            }`}
          >
            {zone.name}
          </button>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 sm:mt-10 sm:gap-10 lg:grid-cols-12 lg:gap-14">
        <figure className="flex flex-col items-center justify-center lg:col-span-7">
          <svg
            viewBox="0 0 500 420"
            className="h-auto w-full max-w-[300px] select-none sm:max-w-[420px] lg:max-w-[520px]"
            aria-label="Interactieve architecturale doorsnede van een woning"
          >
            <line
              x1="20"
              y1="360"
              x2="480"
              y2="360"
              stroke="#cbd5e1"
              strokeWidth="2"
              strokeDasharray="6 4"
            />
            <text x="30" y="380" fill="#94a3b8" fontSize="12" fontWeight="500">
              Maaiveld / Grondniveau
            </text>

            {/* DAK ZONE */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Dakisolatie"
              onClick={() => setActiveZone("dak")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") setActiveZone("dak");
              }}
              className="cursor-pointer"
            >
              <polygon
                points="250,40 430,170 70,170"
                fill={zoneFill(activeZone, "dak", "#e2e8e3")}
                fillOpacity={activeZone === "dak" ? "0.35" : "0.5"}
                stroke={zoneStroke(activeZone, "dak")}
                strokeWidth={zoneStrokeWidth(activeZone, "dak")}
              />
              <line x1="250" y1="40" x2="250" y2="170" stroke="#94a3b8" strokeDasharray="3 3" />
              <text
                x="250"
                y="115"
                textAnchor="middle"
                fill={activeZone === "dak" ? "#0C3321" : "#475569"}
                fontSize="13"
                fontWeight="700"
              >
                Dakisolatie
              </text>
            </g>

            {/* MAIN HOUSE BODY OUTLINE */}
            <rect
              x="90"
              y="170"
              width="320"
              height="180"
              fill="#F9F9F7"
              stroke="#64748b"
              strokeWidth="1.5"
            />

            <line x1="90" y1="260" x2="410" y2="260" stroke="#e2e8e3" strokeWidth="2" />

            {/* Vlieringvloer / zoldervloer */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Zolder/vlieringvloer"
              onClick={() => setActiveZone("vlieringvloer")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") setActiveZone("vlieringvloer");
              }}
              className="cursor-pointer"
            >
              <rect
                x="125"
                y="163"
                width="250"
                height="14"
                fill={zoneFill(activeZone, "vlieringvloer", "#e2e8e3")}
                fillOpacity={activeZone === "vlieringvloer" ? "0.65" : "0.35"}
                stroke={zoneStroke(activeZone, "vlieringvloer")}
                strokeWidth={zoneStrokeWidth(activeZone, "vlieringvloer", 2.5, 1)}
              />
              <text
                x="250"
                y="174"
                textAnchor="middle"
                fill={activeZone === "vlieringvloer" ? "#0C3321" : "#64748b"}
                fontSize="10"
                fontWeight="700"
              >
                Vlieringvloer
              </text>
            </g>

            {/* SPOUWMUUR */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Spouwmuur"
              onClick={() => setActiveZone("spouw")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") setActiveZone("spouw");
              }}
              className="cursor-pointer"
            >
              <rect
                x="90"
                y="170"
                width="35"
                height="180"
                fill={zoneFill(activeZone, "spouw", "#f1f5f9")}
                fillOpacity={activeZone === "spouw" ? "0.4" : "0.7"}
                stroke={zoneStroke(activeZone, "spouw")}
                strokeWidth={zoneStrokeWidth(activeZone, "spouw", 2.5, 1)}
              />
              <rect
                x="375"
                y="170"
                width="35"
                height="180"
                fill={zoneFill(activeZone, "spouw", "#f1f5f9")}
                fillOpacity={activeZone === "spouw" ? "0.4" : "0.7"}
                stroke={zoneStroke(activeZone, "spouw")}
                strokeWidth={zoneStrokeWidth(activeZone, "spouw", 2.5, 1)}
              />
              <text
                x="107"
                y="270"
                textAnchor="middle"
                transform="rotate(-90 107 270)"
                fill={activeZone === "spouw" ? "#0C3321" : "#64748b"}
                fontSize="11"
                fontWeight="600"
              >
                Spouwmuur
              </text>
            </g>

            {/* GEVEL */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Gevel en buitenmuren"
              onClick={() => setActiveZone("gevel")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") setActiveZone("gevel");
              }}
              className="cursor-pointer"
            >
              <rect
                x="125"
                y="170"
                width="35"
                height="180"
                fill={zoneFill(activeZone, "gevel", "#f8fafc")}
                fillOpacity={activeZone === "gevel" ? "0.45" : "0.25"}
                stroke={zoneStroke(activeZone, "gevel")}
                strokeWidth={zoneStrokeWidth(activeZone, "gevel", 2.5, 1)}
              />
              <rect
                x="340"
                y="170"
                width="35"
                height="180"
                fill={zoneFill(activeZone, "gevel", "#f8fafc")}
                fillOpacity={activeZone === "gevel" ? "0.45" : "0.25"}
                stroke={zoneStroke(activeZone, "gevel")}
                strokeWidth={zoneStrokeWidth(activeZone, "gevel", 2.5, 1)}
              />
              <text
                x="142"
                y="230"
                textAnchor="middle"
                transform="rotate(-90 142 230)"
                fill={activeZone === "gevel" ? "#0C3321" : "#64748b"}
                fontSize="10"
                fontWeight="600"
              >
                Gevel
              </text>
            </g>

            {/* GLAS & RAMEN */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Ramen en kozijnen"
              onClick={() => setActiveZone("glas")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") setActiveZone("glas");
              }}
              className="cursor-pointer"
            >
              <rect
                x="160"
                y="190"
                width="50"
                height="50"
                rx="3"
                fill={zoneFill(activeZone, "glas", "#bae6fd")}
                fillOpacity={activeZone === "glas" ? "0.5" : "0.4"}
                stroke={activeZone === "glas" ? "#0A713C" : "#0284c7"}
                strokeWidth={zoneStrokeWidth(activeZone, "glas", 2.5, 1.5)}
              />
              <line x1="185" y1="190" x2="185" y2="240" stroke="#0284c7" strokeWidth="1" />
              <line x1="160" y1="215" x2="210" y2="215" stroke="#0284c7" strokeWidth="1" />

              <rect
                x="290"
                y="190"
                width="50"
                height="50"
                rx="3"
                fill={zoneFill(activeZone, "glas", "#bae6fd")}
                fillOpacity={activeZone === "glas" ? "0.5" : "0.4"}
                stroke={activeZone === "glas" ? "#0A713C" : "#0284c7"}
                strokeWidth={zoneStrokeWidth(activeZone, "glas", 2.5, 1.5)}
              />
              <line x1="315" y1="190" x2="315" y2="240" stroke="#0284c7" strokeWidth="1" />
              <line x1="290" y1="215" x2="340" y2="215" stroke="#0284c7" strokeWidth="1" />

              <rect
                x="160"
                y="280"
                width="70"
                height="55"
                rx="3"
                fill={zoneFill(activeZone, "glas", "#bae6fd")}
                fillOpacity={activeZone === "glas" ? "0.5" : "0.4"}
                stroke={activeZone === "glas" ? "#0A713C" : "#0284c7"}
                strokeWidth={zoneStrokeWidth(activeZone, "glas", 2.5, 1.5)}
              />
              <line x1="195" y1="280" x2="195" y2="335" stroke="#0284c7" strokeWidth="1" />
              <line x1="160" y1="305" x2="230" y2="305" stroke="#0284c7" strokeWidth="1" />

              <rect x="290" y="275" width="45" height="75" fill="#e2e8e3" stroke="#475569" strokeWidth="1.5" />
              <circle cx="298" cy="315" r="2" fill="#0C3321" />

              <text
                x="200"
                y="250"
                textAnchor="middle"
                fill={activeZone === "glas" ? "#0C3321" : "#475569"}
                fontSize="12"
                fontWeight="700"
              >
                Ramen & Glas
              </text>
            </g>

            {/* VLOER ZONE */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Vloer begane grond"
              onClick={() => setActiveZone("vloer")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") setActiveZone("vloer");
              }}
              className="cursor-pointer"
            >
              <rect
                x="90"
                y="345"
                width="320"
                height="15"
                fill={zoneFill(activeZone, "vloer", "#cbd5e1")}
                fillOpacity={activeZone === "vloer" ? "0.6" : "0.7"}
                stroke={zoneStroke(activeZone, "vloer")}
                strokeWidth={zoneStrokeWidth(activeZone, "vloer", 2.5, 1)}
              />
              <text
                x="250"
                y="357"
                textAnchor="middle"
                fill={activeZone === "vloer" ? "#0C3321" : "#334155"}
                fontSize="11"
                fontWeight="700"
              >
                Vloer (Begane Grond)
              </text>
            </g>

            {/* KRUIPRUIMTE / BODEM ZONE */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Bodem en kruipruimte"
              onClick={() => setActiveZone("kruipruimte")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") setActiveZone("kruipruimte");
              }}
              className="cursor-pointer"
            >
              <rect
                x="110"
                y="360"
                width="280"
                height="45"
                fill={zoneFill(activeZone, "kruipruimte", "#f1f5f9")}
                fillOpacity={activeZone === "kruipruimte" ? "0.35" : "0.4"}
                stroke={zoneStroke(activeZone, "kruipruimte")}
                strokeWidth={zoneStrokeWidth(activeZone, "kruipruimte", 2, 1)}
                strokeDasharray="4 2"
              />
              <text
                x="250"
                y="388"
                textAnchor="middle"
                fill={activeZone === "kruipruimte" ? "#0C3321" : "#64748b"}
                fontSize="12"
                fontWeight="600"
              >
                Kruipruimte & Bodem
              </text>
            </g>
          </svg>

          <figcaption className="mt-2 border-l-2 border-green-brand pl-3 text-sm text-muted-alt">
            Klik op een onderdeel van de woning om de uitleg te bekijken.
          </figcaption>
        </figure>

        <div
          id="house-zone-details"
          aria-live="polite"
          className="lg:col-span-5 lg:border-l lg:border-muted lg:pl-10"
        >
          <h4 className="text-2xl font-bold tracking-tight text-forest sm:text-3xl">
            {currentZone.name}
          </h4>
          <p className="mt-3 text-base leading-relaxed text-muted-alt">{currentZone.subTitle}</p>

          <dl className="mt-8 border-t border-muted">
            <div className="grid gap-2 border-b border-muted py-5 sm:grid-cols-[7.5rem_1fr]">
              <dt className="text-sm font-semibold text-forest">Het probleem</dt>
              <dd className="text-sm leading-relaxed text-muted-custom">{currentZone.lossNote}</dd>
            </div>
            <div className="grid gap-2 border-b border-muted py-5 sm:grid-cols-[7.5rem_1fr]">
              <dt className="text-sm font-semibold text-forest">De oplossing</dt>
              <dd className="text-sm leading-relaxed text-muted-custom">{currentZone.solution}</dd>
            </div>
          </dl>

          <div className="mt-7 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Link href={`/${currentZone.serviceSlug}`} className="text-link">
              Bekijk {currentZone.name.toLowerCase()}
            </Link>

            <Link
              href="/#woningcheck"
              className="text-sm font-medium text-muted-custom underline decoration-[var(--color-link-decoration)] underline-offset-4 transition-colors hover:text-forest"
            >
              Doe de woningcheck
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

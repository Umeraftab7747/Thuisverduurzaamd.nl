"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Info, ShieldCheck, Flame } from "lucide-react";

interface HouseZone {
  id: string;
  name: string;
  subTitle: string;
  lossNote: string;
  solution: string;
  serviceSlug: string;
  subsidyTip: string;
}

const houseZones: HouseZone[] = [
  {
    id: "dak",
    name: "Dak & Zolder",
    subTitle: "Stijgende warmte verlaat ongehinderd het huis",
    lossNote: "Omdat warme lucht opstijgt, kan via een slecht geïsoleerd dak aanzienlijk veel warmte verloren gaan.",
    solution: "Dakisolatie aan de binnenzijde van het dakbeschot of vlieringvloerisolatie.",
    serviceSlug: "dakisolatie",
    subsidyTip: "Komt in aanmerking voor ISDE bij minimale Rd-waarde van 3,5 m²K/W."
  },
  {
    id: "gevel",
    name: "Gevel & Buitenmuren",
    subTitle: "Koude straling en tocht via grote muuroppervlakken",
    lossNote: "Buitenmuren vormen het grootste oppervlak in contact met de koude buitenlucht.",
    solution: "Binnen- of buitengevelisolatie met hoogwaardige isolatiepanelen of voorzetwanden.",
    serviceSlug: "gevelisolatie",
    subsidyTip: "Zeer effectief bij renovaties en woningen zonder bruikbare spouw."
  },
  {
    id: "spouw",
    name: "Spouwmuur",
    subTitle: "Holle ruimte tussen binnen- en buitenblad",
    lossNote: "Woningen van vóór 1985 hebben vaak een niet-geïsoleerde spouw waarin lucht vrij circuleert en afkoelt.",
    solution: "Snel inblazen van HR++ isolatieparels of minerale wol via het voegwerk.",
    serviceSlug: "spouwmuurisolatie",
    subsidyTip: "Populairste ISDE-maatregel met korte terugverdientijd en minimale overlast."
  },
  {
    id: "glas",
    name: "Ramen & Kozijnen",
    subTitle: "Koudeval en tocht rondom verouderde beglazing",
    lossNote: "Enkel glas of oud dubbel glas geleidt kou direct naar binnen en veroorzaakt vocht/condens.",
    solution: "Vervanging door HR++ glas of Triple (HR+++) isolatieglas.",
    serviceSlug: "glasisolatie",
    subsidyTip: "Vaste ISDE vergoeding per vierkante meter nieuw glas."
  },
  {
    id: "vloer",
    name: "Vloer Begane Grond",
    subTitle: "Optrekkende kou en tocht vanuit de kruipruimte",
    lossNote: "Koude vloeren zorgen voor een onaangenaam kil gevoel, zelfs als de thermostaat hoog staat.",
    solution: "Naadloze isolatie aan de onderkant van de vloer via de kruipruimte.",
    serviceSlug: "vloerisolatie",
    subsidyTip: "Direct merkbaar effect op warmtecomfort aan de voeten."
  },
  {
    id: "kruipruimte",
    name: "Bodem & Kruipruimte",
    subTitle: "Vocht, condens en muffe geuren uit de grond",
    lossNote: "Grondvocht en lage temperaturen trekken omhoog en tasten leidingen en het leefklimaat aan.",
    solution: "Aanbrengen van isolatiechips of EPS parels op de bodem van de kruipruimte.",
    serviceSlug: "bodemisolatie",
    subsidyTip: "Dé uitkomst bij ontoegankelijke of vochtige kruipruimtes."
  }
];

export const HouseSystemDiagram: React.FC = () => {
  const [activeZone, setActiveZone] = useState<string>("dak");

  const currentZone = houseZones.find((z) => z.id === activeZone) || houseZones[0];

  return (
    <div className="bg-[#f3f6f3] rounded-3xl p-6 sm:p-10 border border-[#e2e8e3]">
      <div className="max-w-3xl mb-8">
        <h3 className="text-2xl sm:text-3xl font-bold text-[#0d2b1d] tracking-tight">
          Waar verliest een woning warmte?
        </h3>
        <p className="text-[#4a5c53] text-sm sm:text-base mt-2">
          Een woning functioneert als één thermisch geheel. Klik op de verschillende zones in het architecturale model om te zien waar warmte weglekt en welke oplossing het meeste verschil maakt.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Interactive Architectural House SVG Diagram */}
        <div className="lg:col-span-6 bg-white p-6 sm:p-8 rounded-2xl border border-[#e2e8e3] flex flex-col items-center justify-center relative shadow-xs">
          <svg
            viewBox="0 0 500 420"
            className="w-full max-w-[420px] h-auto select-none"
            aria-label="Interactieve architecturale doorsnede van een woning"
          >
            {/* Ground line */}
            <line x1="20" y1="360" x2="480" y2="360" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="6 4" />
            <text x="30" y="380" fill="#94a3b8" fontSize="12" fontWeight="500">Maaiveld / Grondniveau</text>

            {/* DAK ZONE */}
            <g
              onClick={() => setActiveZone("dak")}
              className="cursor-pointer transition-all duration-200"
            >
              <polygon
                points="250,40 430,170 70,170"
                fill={activeZone === "dak" ? "#84cc16" : "#e2e8e3"}
                fillOpacity={activeZone === "dak" ? "0.35" : "0.5"}
                stroke={activeZone === "dak" ? "#1b633f" : "#64748b"}
                strokeWidth={activeZone === "dak" ? "3" : "1.5"}
              />
              {/* Roof ridges */}
              <line x1="250" y1="40" x2="250" y2="170" stroke="#94a3b8" strokeDasharray="3 3" />
              <text
                x="250"
                y="120"
                textAnchor="middle"
                fill={activeZone === "dak" ? "#0d2b1d" : "#475569"}
                fontSize="14"
                fontWeight="700"
              >
                1. Dak & Zolder
              </text>
            </g>

            {/* MAIN HOUSE BODY OUTLINE */}
            <rect
              x="90"
              y="170"
              width="320"
              height="180"
              fill="#faf9f5"
              stroke="#64748b"
              strokeWidth="1.5"
            />

            {/* INTERMEDIATE FLOOR LINE */}
            <line x1="90" y1="260" x2="410" y2="260" stroke="#e2e8e3" strokeWidth="2" />

            {/* SPOUWMUUR & GEVEL (LEFT & RIGHT WALL BANDS) */}
            <g
              onClick={() => setActiveZone("spouw")}
              className="cursor-pointer transition-all duration-200"
            >
              <rect
                x="90"
                y="170"
                width="35"
                height="180"
                fill={activeZone === "spouw" ? "#84cc16" : "#f1f5f9"}
                fillOpacity={activeZone === "spouw" ? "0.4" : "0.7"}
                stroke={activeZone === "spouw" ? "#1b633f" : "#94a3b8"}
                strokeWidth={activeZone === "spouw" ? "2.5" : "1"}
              />
              <rect
                x="375"
                y="170"
                width="35"
                height="180"
                fill={activeZone === "spouw" ? "#84cc16" : "#f1f5f9"}
                fillOpacity={activeZone === "spouw" ? "0.4" : "0.7"}
                stroke={activeZone === "spouw" ? "#1b633f" : "#94a3b8"}
                strokeWidth={activeZone === "spouw" ? "2.5" : "1"}
              />
              <text
                x="107"
                y="270"
                textAnchor="middle"
                transform="rotate(-90 107 270)"
                fill={activeZone === "spouw" ? "#0d2b1d" : "#64748b"}
                fontSize="11"
                fontWeight="600"
              >
                Spouwmuur
              </text>
            </g>

            {/* GLAS & RAMEN */}
            <g
              onClick={() => setActiveZone("glas")}
              className="cursor-pointer transition-all duration-200"
            >
              {/* Window 1 Upper Floor */}
              <rect
                x="160"
                y="190"
                width="50"
                height="50"
                rx="3"
                fill={activeZone === "glas" ? "#84cc16" : "#bae6fd"}
                fillOpacity={activeZone === "glas" ? "0.5" : "0.4"}
                stroke={activeZone === "glas" ? "#1b633f" : "#0284c7"}
                strokeWidth={activeZone === "glas" ? "2.5" : "1.5"}
              />
              <line x1="185" y1="190" x2="185" y2="240" stroke="#0284c7" strokeWidth="1" />
              <line x1="160" y1="215" x2="210" y2="215" stroke="#0284c7" strokeWidth="1" />

              {/* Window 2 Upper Floor */}
              <rect
                x="290"
                y="190"
                width="50"
                height="50"
                rx="3"
                fill={activeZone === "glas" ? "#84cc16" : "#bae6fd"}
                fillOpacity={activeZone === "glas" ? "0.5" : "0.4"}
                stroke={activeZone === "glas" ? "#1b633f" : "#0284c7"}
                strokeWidth={activeZone === "glas" ? "2.5" : "1.5"}
              />
              <line x1="315" y1="190" x2="315" y2="240" stroke="#0284c7" strokeWidth="1" />
              <line x1="290" y1="215" x2="340" y2="215" stroke="#0284c7" strokeWidth="1" />

              {/* Window 3 Ground Floor */}
              <rect
                x="160"
                y="280"
                width="70"
                height="55"
                rx="3"
                fill={activeZone === "glas" ? "#84cc16" : "#bae6fd"}
                fillOpacity={activeZone === "glas" ? "0.5" : "0.4"}
                stroke={activeZone === "glas" ? "#1b633f" : "#0284c7"}
                strokeWidth={activeZone === "glas" ? "2.5" : "1.5"}
              />
              <line x1="195" y1="280" x2="195" y2="335" stroke="#0284c7" strokeWidth="1" />
              <line x1="160" y1="305" x2="230" y2="305" stroke="#0284c7" strokeWidth="1" />

              {/* Front Door */}
              <rect x="290" y="275" width="45" height="75" fill="#e2e8e3" stroke="#475569" strokeWidth="1.5" />
              <circle cx="298" cy="315" r="2" fill="#0d2b1d" />

              <text
                x="200"
                y="250"
                textAnchor="middle"
                fill={activeZone === "glas" ? "#0d2b1d" : "#475569"}
                fontSize="12"
                fontWeight="700"
              >
                Ramen & Glas
              </text>
            </g>

            {/* VLOER ZONE */}
            <g
              onClick={() => setActiveZone("vloer")}
              className="cursor-pointer transition-all duration-200"
            >
              <rect
                x="90"
                y="345"
                width="320"
                height="15"
                fill={activeZone === "vloer" ? "#84cc16" : "#cbd5e1"}
                fillOpacity={activeZone === "vloer" ? "0.6" : "0.7"}
                stroke={activeZone === "vloer" ? "#1b633f" : "#475569"}
                strokeWidth={activeZone === "vloer" ? "2.5" : "1"}
              />
              <text
                x="250"
                y="357"
                textAnchor="middle"
                fill={activeZone === "vloer" ? "#0d2b1d" : "#334155"}
                fontSize="11"
                fontWeight="700"
              >
                Vloer (Begane Grond)
              </text>
            </g>

            {/* KRUIPRUIMTE / BODEM ZONE */}
            <g
              onClick={() => setActiveZone("kruipruimte")}
              className="cursor-pointer transition-all duration-200"
            >
              <rect
                x="110"
                y="360"
                width="280"
                height="45"
                fill={activeZone === "kruipruimte" ? "#84cc16" : "#f1f5f9"}
                fillOpacity={activeZone === "kruipruimte" ? "0.35" : "0.4"}
                stroke={activeZone === "kruipruimte" ? "#1b633f" : "#94a3b8"}
                strokeWidth={activeZone === "kruipruimte" ? "2" : "1"}
                strokeDasharray="4 2"
              />
              <text
                x="250"
                y="388"
                textAnchor="middle"
                fill={activeZone === "kruipruimte" ? "#0d2b1d" : "#64748b"}
                fontSize="12"
                fontWeight="600"
              >
                Kruipruimte & Bodem
              </text>
            </g>
          </svg>

          <p className="text-xs text-[#4a5c53] mt-3 text-center">
            Tip: Klik of tik op een onderdeel in de tekening om de details te bekijken.
          </p>
        </div>

        {/* Dynamic Zone Details Card */}
        <div className="lg:col-span-6 flex flex-col justify-between">
          <div className="space-y-4">
            {/* Zone Selector Buttons */}
            <div className="flex flex-wrap gap-2">
              {houseZones.map((zone) => (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => setActiveZone(zone.id)}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-lg border transition-all ${
                    activeZone === zone.id
                      ? "bg-[#0d2b1d] text-white border-[#0d2b1d]"
                      : "bg-white text-[#4a5c53] border-[#e2e8e3] hover:bg-[#faf9f5]"
                  }`}
                >
                  {zone.name}
                </button>
              ))}
            </div>

            {/* Active Zone Content */}
            <div className="bg-white rounded-2xl p-6 border border-[#e2e8e3] shadow-xs">
              <div className="flex items-center justify-between gap-2 border-b border-[#e2e8e3] pb-3 mb-4">
                <h4 className="text-xl font-bold text-[#0d2b1d]">
                  {currentZone.name}
                </h4>
                <span className="text-xs font-semibold text-[#1b633f] bg-[#f4fce3] px-2.5 py-1 rounded-md">
                  Geadviseerde Maatregel
                </span>
              </div>

              <div className="space-y-3.5 text-sm">
                <div>
                  <span className="font-semibold text-[#0d2b1d] block mb-0.5">
                    Het probleem:
                  </span>
                  <p className="text-[#4a5c53]">{currentZone.lossNote}</p>
                </div>

                <div>
                  <span className="font-semibold text-[#0d2b1d] block mb-0.5">
                    De oplossing:
                  </span>
                  <p className="text-[#4a5c53]">{currentZone.solution}</p>
                </div>

                <div className="p-3 bg-[#faf9f5] rounded-xl border border-[#e2e8e3] flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#1b633f] mt-0.5 shrink-0" />
                  <span className="text-xs text-[#0d2b1d] leading-relaxed">
                    <strong>Subsidie-inzicht:</strong> {currentZone.subsidyTip}
                  </span>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[#e2e8e3] flex items-center justify-between">
                <Link
                  href={`/${currentZone.serviceSlug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1b633f] hover:text-[#0d2b1d] transition-colors group"
                >
                  <span>Lees meer over {currentZone.name.toLowerCase()}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/#woningcheck"
                  className="text-xs font-semibold text-[#4a5c53] hover:text-[#0d2b1d] underline"
                >
                  Direct woningcheck doen
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

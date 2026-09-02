"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { brandColors } from "@/config/brand";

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
  return activeZone === zoneId ? brandColors.canaryYellow : defaultFill;
}

function zoneStroke(activeZone: string, zoneId: string) {
  return activeZone === zoneId ? brandColors.turfGreen : brandColors.mutedAlt;
}

function zoneStrokeWidth(activeZone: string, zoneId: string, active = 3, inactive = 1.5) {
  return activeZone === zoneId ? active : inactive;
}

export const HouseSystemDiagram: React.FC = () => {
  const [activeZone, setActiveZone] = useState<string>("dak");
  const detailsRef = useRef<HTMLDivElement>(null);

  const selectZone = useCallback((zoneId: string) => {
    setActiveZone(zoneId);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(max-width: 1023px)").matches) return;
    detailsRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [activeZone]);

  const handleZonePointer = useCallback(
    (zoneId: string) => (event: React.PointerEvent) => {
      event.preventDefault();
      selectZone(zoneId);
    },
    [selectZone],
  );

  const currentZone = houseZones.find((z) => z.id === activeZone) || houseZones[0];

  return (
    <div className="border-y border-muted py-6 sm:py-10 md:py-14">
      <div className="grid gap-3 sm:gap-4 lg:grid-cols-12 lg:gap-10 xl:gap-12">
        <h3 className="font-display text-2xl font-bold leading-tight tracking-tight text-forest sm:text-3xl md:text-4xl lg:col-span-5">
          Waar verliest een woning warmte?
        </h3>
        <p className="text-sm leading-relaxed text-muted-custom sm:text-base md:text-lg lg:col-span-7 lg:pt-1 xl:max-w-3xl">
          Een woning functioneert als één thermisch geheel. Klik op de verschillende zones in het
          architecturale model om te zien waar warmte weglekt en welke oplossing het meeste verschil
          maakt.
        </p>
      </div>

      <div
        role="tablist"
        aria-label="Kies een onderdeel van de woning"
        className="mt-5 grid grid-cols-2 gap-x-2 gap-y-0 border-b border-muted sm:mt-8 sm:flex sm:flex-wrap sm:gap-x-6 lg:mt-10 lg:gap-x-8"
      >
        {houseZones.map((zone) => (
          <button
            key={zone.id}
            type="button"
            role="tab"
            aria-selected={activeZone === zone.id}
            aria-controls="house-zone-details"
            onClick={() => selectZone(zone.id)}
            className={`-mb-px shrink-0 border-b-2 py-2.5 text-left text-xs transition-colors sm:py-3 sm:text-sm md:text-[15px] ${
              activeZone === zone.id
                ? "border-green-brand font-semibold text-forest"
                : "border-transparent font-medium text-muted-alt hover:border-subtle hover:text-forest"
            }`}
          >
            {zone.name}
          </button>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 items-start gap-6 sm:mt-10 sm:gap-10 lg:grid-cols-12 lg:gap-14 xl:gap-16 2xl:gap-20">
        <figure className="mx-auto flex w-full max-w-[min(100%,360px)] flex-col sm:max-w-[min(100%,480px)] lg:col-span-7 lg:mx-0 lg:max-w-none">
          <svg
            viewBox="0 0 500 420"
            className="h-auto w-full touch-manipulation"
            aria-label="Interactieve architecturale doorsnede van een woning"
          >
            {/* Background — never intercept clicks */}
            <g pointerEvents="none">
              <line
                x1="20"
                y1="360"
                x2="480"
                y2="360"
                stroke={brandColors.diagramGroundLine}
                strokeWidth="2"
                strokeDasharray="6 4"
              />
              <text x="30" y="380" fill={brandColors.mutedAlt} fontSize="12" fontWeight="500">
                Maaiveld / Grondniveau
              </text>

              <rect
                x="90"
                y="170"
                width="320"
                height="180"
              fill={brandColors.brightSnow}
              stroke={brandColors.mutedAlt}
                strokeWidth="1.5"
              />
              <line x1="90" y1="260" x2="410" y2="260" stroke={brandColors.diagramInteriorLine} strokeWidth="2" />
              <line x1="250" y1="40" x2="250" y2="170" stroke={brandColors.mutedAlt} strokeDasharray="3 3" />
            </g>

            {/* DAK */}
            <polygon
              role="button"
              tabIndex={0}
              aria-label="Dakisolatie"
              aria-pressed={activeZone === "dak"}
              points="250,40 430,170 70,170"
                fill={zoneFill(activeZone, "dak", brandColors.surface)}
              fillOpacity={activeZone === "dak" ? 0.35 : 0.5}
              stroke={zoneStroke(activeZone, "dak")}
              strokeWidth={zoneStrokeWidth(activeZone, "dak")}
              className="cursor-pointer"
              style={{ pointerEvents: "all" }}
              onPointerUp={handleZonePointer("dak")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  selectZone("dak");
                }
              }}
            />

            {/* Vlieringvloer — enlarged hit area for Edge / large screens */}
            <rect
              role="button"
              tabIndex={0}
              aria-label="Zolder/vlieringvloer"
              aria-pressed={activeZone === "vlieringvloer"}
              x="120"
              y="155"
              width="260"
              height="28"
              fill={zoneFill(activeZone, "vlieringvloer", brandColors.diagramInteriorLine)}
              fillOpacity={activeZone === "vlieringvloer" ? 0.65 : 0.35}
              stroke={zoneStroke(activeZone, "vlieringvloer")}
              strokeWidth={zoneStrokeWidth(activeZone, "vlieringvloer", 2.5, 1)}
              rx="2"
              className="cursor-pointer"
              style={{ pointerEvents: "all" }}
              onPointerUp={handleZonePointer("vlieringvloer")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  selectZone("vlieringvloer");
                }
              }}
            />

            {/* SPOUWMUUR */}
            <rect
              role="button"
              tabIndex={0}
              aria-label="Spouwmuur links"
              aria-pressed={activeZone === "spouw"}
              x="88"
              y="168"
              width="40"
              height="184"
              fill={zoneFill(activeZone, "spouw", brandColors.diagramZoneSpouw)}
              fillOpacity={activeZone === "spouw" ? 0.4 : 0.7}
              stroke={zoneStroke(activeZone, "spouw")}
              strokeWidth={zoneStrokeWidth(activeZone, "spouw", 2.5, 1)}
              className="cursor-pointer"
              style={{ pointerEvents: "all" }}
              onPointerUp={handleZonePointer("spouw")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  selectZone("spouw");
                }
              }}
            />
            <rect
              role="button"
              tabIndex={-1}
              aria-hidden="true"
              x="372"
              y="168"
              width="40"
              height="184"
              fill={zoneFill(activeZone, "spouw", brandColors.diagramZoneSpouw)}
              fillOpacity={activeZone === "spouw" ? 0.4 : 0.7}
              stroke={zoneStroke(activeZone, "spouw")}
              strokeWidth={zoneStrokeWidth(activeZone, "spouw", 2.5, 1)}
              className="cursor-pointer"
              style={{ pointerEvents: "all" }}
              onPointerUp={handleZonePointer("spouw")}
            />

            {/* GEVEL */}
            <rect
              role="button"
              tabIndex={0}
              aria-label="Gevel en buitenmuren links"
              aria-pressed={activeZone === "gevel"}
              x="122"
              y="168"
              width="42"
              height="184"
              fill={zoneFill(activeZone, "gevel", brandColors.diagramZoneGevel)}
              fillOpacity={activeZone === "gevel" ? 0.45 : 0.25}
              stroke={zoneStroke(activeZone, "gevel")}
              strokeWidth={zoneStrokeWidth(activeZone, "gevel", 2.5, 1)}
              className="cursor-pointer"
              style={{ pointerEvents: "all" }}
              onPointerUp={handleZonePointer("gevel")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  selectZone("gevel");
                }
              }}
            />
            <rect
              role="button"
              tabIndex={-1}
              aria-hidden="true"
              x="336"
              y="168"
              width="42"
              height="184"
              fill={zoneFill(activeZone, "gevel", brandColors.diagramZoneGevel)}
              fillOpacity={activeZone === "gevel" ? 0.45 : 0.25}
              stroke={zoneStroke(activeZone, "gevel")}
              strokeWidth={zoneStrokeWidth(activeZone, "gevel", 2.5, 1)}
              className="cursor-pointer"
              style={{ pointerEvents: "all" }}
              onPointerUp={handleZonePointer("gevel")}
            />

            {/* GLAS — one hit rect per window */}
            <rect
              role="button"
              tabIndex={0}
              aria-label="Ramen en kozijnen"
              aria-pressed={activeZone === "glas"}
              x="158"
              y="188"
              width="54"
              height="54"
              rx="3"
              fill={zoneFill(activeZone, "glas", brandColors.diagramZoneGlass)}
              fillOpacity={activeZone === "glas" ? 0.5 : 0.4}
              stroke={activeZone === "glas" ? brandColors.turfGreen : brandColors.diagramGlassAccent}
              strokeWidth={zoneStrokeWidth(activeZone, "glas", 2.5, 1.5)}
              className="cursor-pointer"
              style={{ pointerEvents: "all" }}
              onPointerUp={handleZonePointer("glas")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  selectZone("glas");
                }
              }}
            />
            <rect
              role="button"
              tabIndex={-1}
              aria-hidden="true"
              x="288"
              y="188"
              width="54"
              height="54"
              rx="3"
              fill={zoneFill(activeZone, "glas", brandColors.diagramZoneGlass)}
              fillOpacity={activeZone === "glas" ? 0.5 : 0.4}
              stroke={activeZone === "glas" ? brandColors.turfGreen : brandColors.diagramGlassAccent}
              strokeWidth={zoneStrokeWidth(activeZone, "glas", 2.5, 1.5)}
              className="cursor-pointer"
              style={{ pointerEvents: "all" }}
              onPointerUp={handleZonePointer("glas")}
            />
            <rect
              role="button"
              tabIndex={-1}
              aria-hidden="true"
              x="158"
              y="278"
              width="74"
              height="59"
              rx="3"
              fill={zoneFill(activeZone, "glas", brandColors.diagramZoneGlass)}
              fillOpacity={activeZone === "glas" ? 0.5 : 0.4}
              stroke={activeZone === "glas" ? brandColors.turfGreen : brandColors.diagramGlassAccent}
              strokeWidth={zoneStrokeWidth(activeZone, "glas", 2.5, 1.5)}
              className="cursor-pointer"
              style={{ pointerEvents: "all" }}
              onPointerUp={handleZonePointer("glas")}
            />

            {/* Decorative window lines + labels — no pointer events */}
            <g pointerEvents="none">
              <line x1="185" y1="190" x2="185" y2="240" stroke={brandColors.diagramGlassAccent} strokeWidth="1" />
              <line x1="160" y1="215" x2="210" y2="215" stroke={brandColors.diagramGlassAccent} strokeWidth="1" />
              <line x1="315" y1="190" x2="315" y2="240" stroke={brandColors.diagramGlassAccent} strokeWidth="1" />
              <line x1="290" y1="215" x2="340" y2="215" stroke={brandColors.diagramGlassAccent} strokeWidth="1" />
              <line x1="195" y1="280" x2="195" y2="335" stroke={brandColors.diagramGlassAccent} strokeWidth="1" />
              <line x1="160" y1="305" x2="230" y2="305" stroke={brandColors.diagramGlassAccent} strokeWidth="1" />
              <rect x="290" y="275" width="45" height="75" fill={brandColors.diagramInteriorLine} stroke={brandColors.diagramLabelSlate} strokeWidth="1.5" />
              <circle cx="298" cy="315" r="2" fill={brandColors.evergreen} />

              <text
                x="250"
                y="115"
                textAnchor="middle"
                fill={activeZone === "dak" ? brandColors.evergreen : brandColors.carbonBlack}
                fontSize="13"
                fontWeight="700"
              >
                Dakisolatie
              </text>
              <text
                x="250"
                y="174"
                textAnchor="middle"
                fill={activeZone === "vlieringvloer" ? brandColors.evergreen : brandColors.diagramLabelMuted}
                fontSize="10"
                fontWeight="700"
              >
                Vlieringvloer
              </text>
              <text
                x="107"
                y="270"
                textAnchor="middle"
                transform="rotate(-90 107 270)"
                fill={activeZone === "spouw" ? brandColors.evergreen : brandColors.diagramLabelMuted}
                fontSize="11"
                fontWeight="600"
              >
                Spouwmuur
              </text>
              <text
                x="142"
                y="230"
                textAnchor="middle"
                transform="rotate(-90 142 230)"
                fill={activeZone === "gevel" ? brandColors.evergreen : brandColors.diagramLabelMuted}
                fontSize="10"
                fontWeight="600"
              >
                Gevel
              </text>
              <text
                x="200"
                y="250"
                textAnchor="middle"
                fill={activeZone === "glas" ? brandColors.evergreen : brandColors.diagramLabelSlate}
                fontSize="12"
                fontWeight="700"
              >
                Ramen & Glas
              </text>
            </g>

            {/* VLOER */}
            <rect
              role="button"
              tabIndex={0}
              aria-label="Vloer begane grond"
              aria-pressed={activeZone === "vloer"}
              x="88"
              y="342"
              width="324"
              height="22"
              fill={zoneFill(activeZone, "vloer", brandColors.diagramZoneFloor)}
              fillOpacity={activeZone === "vloer" ? 0.6 : 0.7}
              stroke={zoneStroke(activeZone, "vloer")}
              strokeWidth={zoneStrokeWidth(activeZone, "vloer", 2.5, 1)}
              className="cursor-pointer"
              style={{ pointerEvents: "all" }}
              onPointerUp={handleZonePointer("vloer")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  selectZone("vloer");
                }
              }}
            />

            {/* KRUIPRUIMTE */}
            <rect
              role="button"
              tabIndex={0}
              aria-label="Bodem en kruipruimte"
              aria-pressed={activeZone === "kruipruimte"}
              x="108"
              y="358"
              width="284"
              height="50"
              fill={zoneFill(activeZone, "kruipruimte", brandColors.diagramZoneSpouw)}
              fillOpacity={activeZone === "kruipruimte" ? 0.35 : 0.4}
              stroke={zoneStroke(activeZone, "kruipruimte")}
              strokeWidth={zoneStrokeWidth(activeZone, "kruipruimte", 2, 1)}
              strokeDasharray="4 2"
              className="cursor-pointer"
              style={{ pointerEvents: "all" }}
              onPointerUp={handleZonePointer("kruipruimte")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  selectZone("kruipruimte");
                }
              }}
            />

            <text
              pointerEvents="none"
              x="250"
              y="357"
              textAnchor="middle"
              fill={activeZone === "vloer" ? brandColors.evergreen : brandColors.diagramLabelDark}
              fontSize="11"
              fontWeight="700"
            >
              Vloer (Begane Grond)
            </text>
            <text
              pointerEvents="none"
              x="250"
              y="388"
              textAnchor="middle"
              fill={activeZone === "kruipruimte" ? brandColors.evergreen : brandColors.diagramLabelMuted}
              fontSize="12"
              fontWeight="600"
            >
              Kruipruimte & Bodem
            </text>
          </svg>

          <figcaption className="mt-3 text-sm text-muted-alt">
            Klik op een onderdeel van de woning om de uitleg te bekijken.
          </figcaption>
        </figure>

        <div
          ref={detailsRef}
          id="house-zone-details"
          role="tabpanel"
          aria-live="polite"
          className="w-full scroll-mt-24 lg:col-span-5 lg:border-l lg:border-muted lg:pl-10 xl:pl-12 2xl:pl-14"
        >
          <h4 className="font-display text-xl font-bold tracking-tight text-forest sm:text-2xl md:text-3xl">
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

          <div className="mt-7 flex flex-col gap-3">
            <Link
              href="/#woningcheck"
              className="btn-primary btn-primary-lg w-full font-display shadow-subtle"
            >
              Doe de gratis woningcheck
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link href={`/${currentZone.serviceSlug}`} className="text-link self-start text-sm">
              Bekijk {currentZone.name.toLowerCase()}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

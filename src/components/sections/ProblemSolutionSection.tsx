import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const ProblemSolutionSection: React.FC = () => {
  return (
    <section className="section-py bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Inspection / Craftsmanship Visual Block with Real Image 2.png */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border border-[#e2e8e3] aspect-[4/3] group hover-lift">
              {/* Image from public/herosection/2.png */}
              <Image
                src="/herosection/2.png"
                alt="Woningisolatie inspectie en vakmanschap"
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d2b1d]/90 via-[#0d2b1d]/30 to-transparent"></div>

              <div className="absolute bottom-6 left-6 right-6 z-10 bg-[#0d2b1d]/85 backdrop-blur-md p-5 rounded-2xl border border-white/20 transition-transform duration-300 group-hover:-translate-y-1">
                <span className="text-xs font-bold uppercase tracking-widest text-[#84cc16] block mb-1">
                  Vakmanschap & Opname
                </span>
                <p className="text-xs sm:text-sm text-[#d1fae5]/90 leading-relaxed font-medium">
                  Geen schattingen op afstand, maar een exacte berekening van isolatiewaardes, spouwdiktes en subsidiemogelijkheden.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Concise Editorial 3-Step Value Block */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#1b633f] block mb-2">
                Alles geregeld
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0d2b1d] tracking-tight leading-tight">
                Verduurzamen zonder uitzoekwerk.
              </h2>
            </div>

            <div className="space-y-6 pt-2">
              <div className="border-l-2 border-[#1b633f] pl-4">
                <h3 className="text-lg font-bold text-[#0d2b1d]">
                  Advies voor uw woning
                </h3>
                <p className="text-sm sm:text-base text-[#4a5c53] mt-0.5">
                  We bekijken wat zinvol is.
                </p>
              </div>

              <div className="border-l-2 border-[#1b633f] pl-4">
                <h3 className="text-lg font-bold text-[#0d2b1d]">
                  Uitvoering geregeld
                </h3>
                <p className="text-sm sm:text-base text-[#4a5c53] mt-0.5">
                  Via een passend netwerk van vakmensen.
                </p>
              </div>

              <div className="border-l-2 border-[#1b633f] pl-4">
                <h3 className="text-lg font-bold text-[#0d2b1d]">
                  Hulp met subsidie
                </h3>
                <p className="text-sm sm:text-base text-[#4a5c53] mt-0.5">
                  Wij begeleiden de aanvraag.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="#woningcheck"
                className="inline-flex items-center gap-2 text-sm sm:text-base font-bold text-[#1b633f] hover:text-[#0d2b1d] transition-colors group"
              >
                <span>Bekijk hoe het werkt</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

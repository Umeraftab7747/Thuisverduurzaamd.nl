import React from "react";
import Image from "next/image";
import Link from "next/link";

export const ProblemSolutionSection: React.FC = () => {
  return (
    <section className="section-py bg-surface-card">
      <div className="container-custom">
        <div className="grid grid-cols-1 items-start gap-6 md:gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          <div className="hidden md:block lg:col-span-5 xl:col-span-6">
            <figure className="relative overflow-hidden border border-subtle aspect-[4/3]">
              <Image
                src="/herosection/2.png"
                alt="Woningisolatie inspectie en vakmanschap"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, (max-width: 1536px) 42vw, 640px"
              />
              <figcaption className="absolute bottom-0 left-0 right-0 bg-forest/90 px-5 py-4 text-sm text-mint/90 leading-relaxed">
                Exacte berekening van isolatiewaardes, spouwdiktes en subsidiemogelijkheden — geen schattingen op afstand.
              </figcaption>
            </figure>
          </div>

          <div className="space-y-5 md:col-span-12 lg:col-span-7 xl:col-span-6">
            <div>
              <p className="text-label mb-2">Alles geregeld</p>
              <h2 className="text-heading text-forest">
                Verduurzamen zonder uitzoekwerk.
              </h2>
            </div>

            <ol className="space-y-0 editorial-list pt-1">
              <li className="py-4 first:pt-0">
                <h3 className="text-lg font-semibold text-forest">Advies voor uw woning</h3>
                <p className="text-sm sm:text-base text-muted-custom mt-0.5">We bekijken wat zinvol is.</p>
              </li>
              <li className="py-4">
                <h3 className="text-lg font-semibold text-forest">Uitvoering geregeld</h3>
                <p className="text-sm sm:text-base text-muted-custom mt-0.5">Via een passend netwerk van vakmensen.</p>
              </li>
              <li className="py-4">
                <h3 className="text-lg font-semibold text-forest">Hulp met subsidie</h3>
                <p className="text-sm sm:text-base text-muted-custom mt-0.5">Wij begeleiden de aanvraag.</p>
              </li>
            </ol>

            <p className="pt-1">
              <Link href="#woningcheck" className="text-link">
                Bekijk hoe het werkt
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

import React from "react";
import Link from "next/link";
import { servicesData } from "@/config/site";

function ServiceCard({
  title,
  shortDescription,
  slug,
}: {
  title: string;
  shortDescription: string;
  slug: string;
}) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-subtle bg-white p-4 md:rounded-2xl md:p-6 lg:p-7 xl:p-8">
      <h3 className="font-display text-base font-semibold text-forest md:text-lg lg:text-xl">
        {title}
      </h3>
      <p className="mt-1.5 line-clamp-3 flex-1 text-sm leading-snug text-muted-custom md:mt-2 md:line-clamp-none md:leading-relaxed xl:text-base">
        {shortDescription}
      </p>
      <Link href={`/${slug}`} className="text-link mt-3 text-sm md:mt-5">
        Bekijk de mogelijkheden
      </Link>
    </article>
  );
}

export const ServicesGrid: React.FC = () => {
  return (
    <section id="isolatie-diensten" className="section-py bg-cream max-md:py-8">
      <div className="container-custom">
        <div className="mb-5 max-w-2xl md:mb-10 xl:max-w-3xl">
          <h2 className="font-display text-heading text-forest">
            Waar kunnen we uw woning verbeteren?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-custom sm:text-base md:mt-3 md:text-body-lg">
            Van vloer tot dak bekijken we welke isolatiemaatregelen passen bij uw woning, gewenste
            wooncomfort en de actuele mogelijkheden voor subsidie.
          </p>
        </div>

        <p className="text-label mb-3 md:hidden" aria-hidden="true">
          Veeg voor alle diensten →
        </p>

        <ul
          className="flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain pb-1 [-ms-overflow-style:none] [scrollbar-width:none] md:grid md:snap-none md:grid-cols-2 md:gap-5 md:overflow-visible lg:grid-cols-4 lg:gap-6 xl:gap-8 [&::-webkit-scrollbar]:hidden max-md:-mx-4 max-md:scroll-px-4 max-md:px-4"
          aria-label="Isolatiediensten"
        >
          {servicesData.map((service) => (
            <li
              key={service.id}
              className="w-[min(78vw,17.5rem)] shrink-0 snap-start md:w-auto md:shrink"
            >
              <ServiceCard
                title={service.title}
                shortDescription={service.shortDescription}
                slug={service.slug}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

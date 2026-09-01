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
    <article className="flex h-full flex-col rounded-2xl border border-subtle bg-white p-6 sm:p-7">
      <h3 className="text-lg font-semibold text-forest sm:text-xl">{title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-custom">{shortDescription}</p>
      <Link href={`/${slug}`} className="text-link mt-5">
        Bekijk de mogelijkheden
      </Link>
    </article>
  );
}

export const ServicesGrid: React.FC = () => {
  const firstRow = servicesData.slice(0, 4);
  const secondRow = servicesData.slice(4);

  return (
    <section id="isolatie-diensten" className="section-py bg-cream">
      <div className="container-custom">
        <div className="mb-8 max-w-2xl md:mb-10">
          <h2 className="text-heading text-forest">Waar kunnen we uw woning verbeteren?</h2>
          <p className="text-muted-custom mt-3 text-base sm:text-body-lg">
            Van vloer tot dak bekijken we welke isolatiemaatregelen passen bij uw woning, gewenste
            wooncomfort en de actuele mogelijkheden voor subsidie.
          </p>
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {firstRow.map((service) => (
              <ServiceCard
                key={service.id}
                title={service.title}
                shortDescription={service.shortDescription}
                slug={service.slug}
              />
            ))}
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mx-auto lg:max-w-[75%] lg:grid-cols-3 lg:gap-6">
            {secondRow.map((service) => (
              <ServiceCard
                key={service.id}
                title={service.title}
                shortDescription={service.shortDescription}
                slug={service.slug}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

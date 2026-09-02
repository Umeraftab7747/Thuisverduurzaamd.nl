import React from "react";

export const TrustStrip: React.FC = () => {
  const trustItems = [
    {
      title: "10+ jaar ervaring",
      sub: "In energiebesparing & isolatie",
    },
    {
      title: "Kennis van subsidieregelingen",
      sub: "Actuele ISDE-voorwaarden RVO",
    },
    {
      title: "Eén vast aanspreekpunt",
      sub: "Van woningcheck tot subsidie",
    },
    {
      title: "Eén vaste installatiepartner",
      sub: "Uitvoering via gecertificeerde collega's",
    },
  ];

  return (
    <section className="bg-surface-card py-6 sm:py-8" aria-label="Waarom Thuis Verduurzaamd">
      <div className="container-custom">
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4 lg:gap-8">
          {trustItems.map((item) => (
            <li key={item.title}>
              <p className="font-display text-sm font-semibold leading-snug text-forest sm:text-[15px]">
                {item.title}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted-custom sm:text-sm">
                {item.sub}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

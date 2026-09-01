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
      title: "Netwerk van uitvoerders",
      sub: "Gecertificeerde vakmensen",
    },
    {
      title: "Eén vast aanspreekpunt",
      sub: "Van woningcheck tot subsidie",
    },
  ];

  return (
    <section className="bg-surface-card border-y border-subtle py-4 sm:py-6" aria-label="Waarom Thuis Verduurzaamd">
      <div className="container-custom">
        <ul className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-3 md:gap-6">
          {trustItems.map((item) => (
            <li key={item.title} className="border-l-2 border-green-brand pl-3">
              <p className="font-semibold text-forest text-sm sm:text-[15px] leading-snug">
                {item.title}
              </p>
              <p className="text-xs text-muted-custom mt-0.5 leading-relaxed">
                {item.sub}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

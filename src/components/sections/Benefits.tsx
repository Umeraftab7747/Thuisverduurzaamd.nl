import React from "react";

export const Benefits: React.FC = () => {
  const benefits = [
    {
      title: "Meer comfort",
      description: "Minder tocht en koude oppervlakken.",
    },
    {
      title: "Minder warmteverlies",
      description: "Uw woning houdt warmte beter vast.",
    },
    {
      title: "Minder uitzoekwerk",
      description: "Eén duidelijk aanspreekpunt.",
    },
    {
      title: "Subsidiebegeleiding",
      description: "Hulp bij het aanvraagproces.",
    },
  ];

  return (
    <section className="section-py-tight bg-cream">
      <div className="container-custom">
        <div className="max-w-2xl mb-8">
          <h2 className="text-heading text-forest">Praktisch resultaat</h2>
          <p className="text-muted-custom text-base mt-2">Wat merkt u ervan in huis?</p>
        </div>

        <dl className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-6 md:gap-x-12 md:gap-y-8 border-t border-subtle pt-8">
          {benefits.map((item) => (
            <div key={item.title}>
              <dt className="text-lg sm:text-xl font-semibold text-forest">{item.title}</dt>
              <dd className="text-sm sm:text-base text-muted-custom mt-1 leading-relaxed">
                {item.description}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

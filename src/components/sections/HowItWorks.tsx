import React from "react";

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      num: "01",
      title: "Doe de woningcheck",
      desc: "Vul uw woninggegevens in via het online formulier of neem direct contact met ons op via WhatsApp.",
    },
    {
      num: "02",
      title: "Persoonlijke beoordeling",
      desc: "We bespreken uw woningtype, bouwjaar, energielabel, comfortwensen en mogelijke isolatiemaatregelen.",
    },
    {
      num: "03",
      title: "Vakkundige uitvoering",
      desc: "De gekozen werkzaamheden worden zorgvuldig ingepland en uitgevoerd via een gecertificeerde vakpartij uit ons netwerk.",
    },
    {
      num: "04",
      title: "Subsidiebegeleiding",
      desc: "Na afronding van de werkzaamheden helpen we u met het klaarmaken van het dossier en de subsidieaanvraag.",
    },
  ];

  return (
    <section className="section-py bg-cream">
      <div className="container-custom">
        <div className="max-w-2xl mb-8 md:mb-10">
          <h2 className="text-heading text-forest">Zo werkt Thuis Verduurzaamd</h2>
          <p className="text-muted-custom text-base mt-3">
            Geen ingewikkelde procedures of urenlang zoeken naar de juiste formulieren. Wij begeleiden u helder en betrouwbaar van start tot finish.
          </p>
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 xl:gap-10">
          {steps.map((s) => (
            <li key={s.num}>
              <span className="text-label tabular-nums">{s.num}</span>
              <h3 className="text-lg font-semibold text-forest mt-1 mb-2">{s.title}</h3>
              <p className="text-sm text-muted-custom leading-relaxed">{s.desc}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10">
          <a href="#woningcheck" className="btn-primary">
            Start mijn woningcheck
          </a>
        </div>
      </div>
    </section>
  );
};

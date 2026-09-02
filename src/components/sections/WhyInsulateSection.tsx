import React from "react";

const reasons = [
  {
    title: "Warmteverlies",
    description:
      "Een goed geïsoleerde woning houdt de warmte veel beter binnen. Zonder voldoende isolatie kan een groot deel van de warmte via het dak verloren gaan. Door het dak goed te isoleren, kunt u daarom aanzienlijk besparen op uw energieverbruik.",
  },
  {
    title: "Waardestijging",
    description:
      "Een woning met goede isolatie en een gunstig energielabel kan aantrekkelijker zijn voor potentiële kopers. Energiebesparende maatregelen kunnen daardoor niet alleen zorgen voor lagere maandelijkse kosten, maar ook de waarde en verkoopbaarheid van uw woning vergroten.",
  },
  {
    title: "Vocht & schimmel",
    description:
      "Vloerisolatie zorgt niet alleen voor een aangenamere temperatuur in huis. Het helpt ook om vochtproblemen en schimmelvorming te beperken. Hierdoor draagt goede isolatie bij aan een frisser en gezonder binnenklimaat.",
  },
  {
    title: "Geluidsdemping",
    description:
      "Isolatiemateriaal heeft naast een thermische werking ook een geluiddempende functie. Het kan helpen om storende geluiden van buitenaf, zoals verkeer, harde wind of andere omgevingsgeluiden, minder goed hoorbaar te maken.",
  },
  {
    title: "Zomercomfort",
    description:
      "Goede isolatie werkt als een thermosfles: in de zomer houdt het de warmte beter buiten. Uw woning blijft daardoor aangenamer koel op hete dagen, zonder dat u direct extra moet investeren in airconditioning.",
  },
  {
    title: "Overzichtelijk traject",
    description:
      "Veel isolatiewerkzaamheden zijn binnen korte tijd uitgevoerd, zonder grote verbouwing. Wij bekijken samen welke maatregelen passen, plannen de uitvoering met gecertificeerde partners en begeleiden u bij de subsidieaanvraag.",
  },
];

export const WhyInsulateSection: React.FC = () => {
  return (
    <section className="section-py border-t border-subtle bg-surface-card max-md:py-10">
      <div className="container-custom">
        <div className="mb-6 max-w-2xl md:mb-10">
          <h2 className="font-display text-heading text-forest">Waarom isoleren belangrijk is</h2>
          <p className="mt-2 text-sm text-muted-custom sm:text-base">
            Isolatie draagt direct bij aan comfort, gezondheid en lagere energiekosten in uw woning.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {reasons.map((item) => (
            <li
              key={item.title}
              className="rounded-xl border border-subtle border-t-[3px] border-t-green-brand bg-white p-5 sm:p-6"
            >
              <h3 className="font-display text-base font-semibold text-forest sm:text-lg">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-custom">{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

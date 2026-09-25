export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  url: string;
  phoneNumber: string;
  phoneDisplayNumber: string;
  whatsappNumber: string;
  whatsappDisplayNumber: string;
  defaultWhatsappMessage: string;
  email: string;
  kvkNumber: string;
  address: {
    street: string;
    postalCode: string;
    city: string;
    full: string;
  };
  region: string;
  openingHours: string;
}

export const siteConfig: SiteConfig = {
  name: "Thuis Verduurzaamd",
  tagline: "Slimmer Wonen, Beter Leven.",
  description: "Onafhankelijk advies, gecertificeerde uitvoering en deskundige subsidiebegeleiding (o.a. ISDE) voor woningisolatie in heel Nederland.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://thuisverduurzaamd.nl",
  phoneNumber: process.env.NEXT_PUBLIC_PHONE_NUMBER || "+31722029044",
  phoneDisplayNumber: "+31 72 202 9044",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "31722029044",
  whatsappDisplayNumber: "+31 72 202 9044",
  defaultWhatsappMessage:
    "Hallo, ik wil graag weten welke mogelijkheden er zijn voor isolatie en subsidie voor mijn woning",
  email: process.env.LEAD_NOTIFICATION_EMAIL || "Adviseur@thuisverduurzaamd.nl",
  kvkNumber: "42166984",
  address: {
    street: "Amperestraat 11a",
    postalCode: "1817 DE",
    city: "Alkmaar",
    full: "Amperestraat 11a, 1817 DE Alkmaar",
  },
  region: "Heel Nederland",
  openingHours: "Maandag t/m vrijdag bereikbaar",
};

export interface IsdeSubsidyRate {
  id: string;
  label: string;
  rate2024: string;
  rate2025: string;
  bonus: string;
  area: string;
}

export const isdeSubsidyRates: IsdeSubsidyRate[] = [
  {
    id: "spouwmuur",
    label: "Spouwmuurisolatie",
    rate2024: "€ 4",
    rate2025: "€ 5,25",
    bonus: "€ 1,50",
    area: "10 – 170 m²",
  },
  {
    id: "gevel",
    label: "Gevelisolatie",
    rate2024: "€ 19",
    rate2025: "€ 20,25",
    bonus: "€ 6",
    area: "10 – 170 m²",
  },
  {
    id: "bodem",
    label: "Bodemisolatie",
    rate2024: "€ 3",
    rate2025: "€ 3",
    bonus: "€ 1",
    area: "20 – 130 m²",
  },
  {
    id: "vloer",
    label: "Vloerisolatie",
    rate2024: "€ 5,50",
    rate2025: "€ 5,50",
    bonus: "€ 2",
    area: "20 – 130 m²",
  },
  {
    id: "dak",
    label: "Dakisolatie",
    rate2024: "€ 15",
    rate2025: "€ 16,25",
    bonus: "€ 5",
    area: "20 – 200 m²",
  },
  {
    id: "zolder-vlieringvloer",
    label: "Zolder/vlieringvloerisolatie",
    rate2024: "€ 4",
    rate2025: "€ 4",
    bonus: "€ 1,50",
    area: "20 – 200 m²",
  },
];

export const getWhatsAppUrl = (customMessage?: string) => {
  const message = customMessage || siteConfig.defaultWhatsappMessage;
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encoded}`;
};

export const getPhoneUrl = () => `tel:${siteConfig.phoneNumber}`;

export interface ServiceContentSection {
  heading: string;
  paragraphs?: string[];
  list?: string[];
  diagram?: string;
  note?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  slug: string;
  suitableFor: string[];
  subsidyNote: string;
  expectedBenefits: string[];
  specs: { label: string; value: string }[];
  contentSections?: ServiceContentSection[];
  images?: { src: string; alt: string }[];
}

export const servicesData: ServiceItem[] = [
  {
    id: "vloerisolatie",
    title: "Vloerisolatie",
    slug: "vloerisolatie",
    shortDescription: "Voorkom optrekkende kou en vocht vanuit de kruipruimte met hoogwaardige vloerisolatie aan de onderzijde.",
    fullDescription: "Vloerisolatie wordt aan de onderzijde van de begane grondvloer aangebracht via de kruipruimte. Hiermee stopt u optrekkende kou en vocht, waardoor de vloer merkbaar aangenamer en warmer aanvoelt.",
    suitableFor: ["Woningen met een toegankelijke kruipruimte (minimaal circa 50 cm hoog)", "Koude en tochtige vloeren op de begane grond", "Vloerverwarming optimalisatie"],
    subsidyNote: "Vloerisolatie komt onder voorwaarden (zoals minimale oppervlakte en vereiste Rd-waarde van minstens 3,5 m²K/W) in aanmerking voor landelijke ISDE-subsidie.",
    expectedBenefits: ["Direct warmere vloeren zonder tocht", "Minder energieverlies naar de kruipruimte", "Lagere gasrekening en verhoogd wooncomfort"],
    specs: [
      { label: "Gemiddelde doorlooptijd", value: "Binnen 1 werkdag geplaatst" },
      { label: "Minimale vereiste Rd-waarde ISDE", value: "3,5 m²K/W" },
      { label: "Aanbrengmethode", value: "Onderzijde vloer via kruipruimte" },
      { label: "Subsidiebegeleiding", value: "Inbegrepen via Thuis Verduurzaamd" }
    ]
  },
  {
    id: "bodemisolatie",
    title: "Bodem- & kruipruimte-isolatie",
    slug: "bodemisolatie",
    shortDescription: "De ideale oplossing bij een lage of vochtige kruipruimte om condens en stankoverlast effectief te stoppen.",
    fullDescription: "Bodemisolatie bestaat uit een dikke isolerende laag (zoals isolatiekorrels of -chips) op de bodem van de kruipruimte. Uitermate geschikt als de kruipruimte te laag of te vochtig is voor reguliere vloerisolatie.",
    suitableFor: ["Lage kruipruimtes (< 50 cm)", "Vochtige of drassige kruipruimtes", "Voorkomen van muffe geuren en schimmel in huis"],
    subsidyNote: "Bodemisolatie kan binnen de ISDE-subsidieregeling vallen mits voldaan wordt aan de actuele oppervlakte- en isolatiewaarde-eisen van de RVO.",
    expectedBenefits: ["Droge en gezonde luchtkwaliteit in huis", "Minder warmteverlies naar de koude grond", "Geen last meer van optrekkend grondvocht"],
    specs: [
      { label: "Plaatsingsduur", value: "Binnen een halve tot hele dag" },
      { label: "Toepasbaar bij", value: "Lage en natte kruipruimtes" },
      { label: "Minimale Rd-waarde ISDE", value: "3,5 m²K/W" },
      { label: "Begeleiding", value: "Van opname tot subsidieaanvraag" }
    ]
  },
  {
    id: "spouwmuurisolatie",
    title: "Spouwmuurisolatie",
    slug: "spouwmuurisolatie",
    shortDescription: "Snel en zonder ingrijpende verbouwing warmteverlies via de gevel drastisch beperken.",
    fullDescription: "Spouwmuurisolatie vult de loze ruimte tussen uw binnen- en buitenmuur met hoogwaardig isolatiemateriaal zoals minerale wol of parels. Dit gebeurt via kleine boorgaten in de voegen die naderhand netjes worden hersteld.",
    suitableFor: ["Woningen gebouwd tussen 1920 en 1985 met een lege spouw", "Woningen met merkbare gevelkoude en tocht", "Snelle comfortverbetering zonder breekwerk"],
    subsidyNote: "Spouwmuurisolatie is een van de populairste maatregelen binnen de ISDE met een zeer gunstige terugverdientijd. Uitvoering vindt plaats volgens geldende natuurvriendelijke richtlijnen (Natuurinclusief isoleren).",
    expectedBenefits: ["Geen koude straling meer vanaf de buitenmuren", "Snelle en schone montage in 1 dag", "Aanzienlijke verlaging van uw gasverbruik"],
    specs: [
      { label: "Montagetijd", value: "1 werkdag, zonder overlast binnenshuis" },
      { label: "Minimale vereiste Rd-waarde ISDE", value: "1,1 m²K/W" },
      { label: "Inspectie", value: "Voorafgaande endoscopische spouwcheck" },
      { label: "Aanvraaghulp", value: "Volledige dossieropbouw voor ISDE" }
    ]
  },
  {
    id: "gevelisolatie",
    title: "Gevel- en muurisolatie",
    slug: "gevelisolatie",
    shortDescription: "Binnen- of buitengevelisolatie voor woningen zonder spouwmuur of met extra hoge isolatiewensen.",
    fullDescription: "Wanneer een woning geen geschikte spouwmuur heeft of wanneer een zeer hoge isolatiewaarde vereist is, biedt gevelisolatie aan de binnen- of buitenzijde een effectieve oplossing om warmteverlies maximaal in te perken.",
    suitableFor: ["Monumentale panden of woningen zonder spouw", "Grondige renovaties en verduurzamingstrajecten", "Maximale thermische bescherming"],
    subsidyNote: "Gevelisolatie valt onder de ISDE voorwaarden wanneer deze door een erkende partij volgens de geldende Rd-eisen wordt uitgevoerd.",
    expectedBenefits: ["Zeer hoge isolatiewaarde", "Geen tocht- of koudebruggen meer", "Aanzienlijke sprong in energielabel"],
    specs: [
      { label: "Toepassing", value: "Voorzetwanden binnen of buitengevelafwerking" },
      { label: "Minimale Rd-waarde ISDE", value: "3,5 m²K/W" },
      { label: "Maatwerk", value: "Volledig afgestemd op woningtype" },
      { label: "Subsidiecheck", value: "Inclusief controle op lokale regelingen" }
    ]
  },
  {
    id: "dakisolatie",
    title: "Dakisolatie",
    slug: "dakisolatie",
    shortDescription: "Aangezien warme lucht stijgt, voorkomt dakisolatie tot wel 30% van het totale warmteverlies van uw woning.",
    fullDescription: "Dakisolatie kan worden toegepast aan de binnenzijde van een schuin dak, of op platte daken. Omdat warmte altijd omhoog stijgt, is het dak vaak het grootste verliespunt van een ongeïsoleerd huis.",
    suitableFor: ["Ongeïsoleerde zolders of vlieringen", "Platte daken van aanbouwen of woonhuizen", "Zolderkamers die als slaap- of werkkamer dienen"],
    subsidyNote: "Voor dakisolatie gelden strikte ISDE-criteria qua oppervlakte en minimale isolatiewaarde (Rd minstens 3,5 m²K/W).",
    expectedBenefits: ["Warme zolder en constante binnentemperatuur in de winter", "Aangenaam koeler binnenshuis tijdens hete zomers", "Grootste directe impact op het gasverbruik"],
    specs: [
      { label: "Plaatsing", value: "Schuin dak (binnenzijde) of plat dak" },
      { label: "Minimale Rd-waarde ISDE", value: "3,5 m²K/W" },
      { label: "Ventilatie", value: "Inclusief dampremmende folies" },
      { label: "Aanvraagproces", value: "Dossiercontrole voor RVO" }
    ]
  },
  {
    id: "zolder-vlieringvloerisolatie",
    title: "Zolder- of vlieringvloerisolatie",
    slug: "zolder-vlieringvloerisolatie",
    shortDescription:
      "Zolder-/vlieringvloerisolatie betekent dat je de vloer van je zolder of vliering isoleert, in plaats van het dak zelf.",
    fullDescription:
      "Zolder-/vlieringvloerisolatie betekent dat je de vloer van je zolder of vliering isoleert, in plaats van het dak zelf. Bijvoorbeeld: als je zolder niet verwarmd wordt, leg je isolatiemateriaal tussen of bovenop de balken van de zoldervloer. Daardoor blijft de warmte in de verdieping eronder.",
    suitableFor: [
      "U gebruikt de zolder alleen als berging",
      "U verwarmt de zolder niet",
      "U bent niet van plan om van de zolder een slaapkamer of werkruimte te maken",
    ],
    subsidyNote:
      "Zolder/vlieringvloerisolatie valt onder de ISDE-regeling (€ 4 per m² in 2024 en 2025+, plus € 1,50 duurzaamheidsbonus). Oppervlakte: 20–200 m². Let op: bij dakisolatie én zolder/vlieringvloerisolatie direct boven elkaar geldt slechts één subsidiebedrag.",
    expectedBenefits: [
      "Meestal goedkoper en eenvoudiger dan het dak isoleren",
      "Minder warmteverlies via een ongebruikte zolder",
      "Warmere kamers op de verdieping eronder",
    ],
    specs: [
      { label: "Toepassing", value: "Horizontale zolder- of vlieringvloer" },
      { label: "ISDE-subsidie", value: "€ 4 per m² (2024 en 2025+)" },
      { label: "Duurzaamheidsbonus", value: "€ 1,50 per m²" },
      { label: "Oppervlakte-eis", value: "20 – 200 m²" },
      { label: "Minimale Rd-waarde ISDE", value: "3,5 m²K/W" },
    ],
    contentSections: [
      {
        heading: "Toelichting",
        paragraphs: [
          "Zolder-/vlieringvloerisolatie betekent dat je de vloer van je zolder of vliering isoleert, in plaats van het dak zelf.",
          "Bijvoorbeeld: als je zolder niet verwarmd wordt, leg je isolatiemateriaal tussen of bovenop de balken van de zoldervloer. Daardoor blijft de warmte in de verdieping eronder.",
        ],
      },
      {
        heading: "Simpel gezegd",
        diagram: "Verwarmde woning → isolatie → koude/onverwarmde zolder",
      },
      {
        heading: "Het is vooral interessant wanneer",
        list: [
          "je zolder alleen als berging gebruikt",
          "je de zolder niet verwarmt",
          "je niet van plan bent om van de zolder een slaapkamer of werkruimte te maken",
        ],
      },
      {
        heading: "Voordeel",
        paragraphs: ["Meestal goedkoper en eenvoudiger dan het dak isoleren."],
      },
      {
        heading: "Let op",
        paragraphs: [
          "Als je de zolder later wél als leefruimte wilt gebruiken, is dakisolatie doorgaans een betere keuze.",
        ],
      },
    ],
    images: [
      {
        src: "/images/zolder/isolatie-rollen.jpg",
        alt: "Isolatiemateriaal uitrollen op de zoldervloer",
      },
      {
        src: "/images/zolder/vlieringvloer.jpg",
        alt: "Afgewerkte vlieringvloerisolatie met dampremmende folie",
      },
    ],
  },
  {
    id: "glasisolatie",
    title: "Glasisolatie (HR++ / Triple)",
    slug: "glasisolatie",
    shortDescription: "Vervang enkel of oud dubbel glas door hoogrendementsglas voor minder tocht, geluid en kou bij de ramen.",
    fullDescription: "Glasisolatie met HR++ of Triple (HR+++) glas isoleert aanzienlijk beter dan traditioneel dubbel glas. Het zorgt voor directe warmtebehoud bij de raampartijen en houdt buitengeluid merkbaar tegen.",
    suitableFor: ["Woningen met enkel glas of verouderd dubbel glas", "Kou en condensvorming aan de binnenzijde van ramen", "Combinatiemaatregelen voor verhoogde ISDE subsidie"],
    subsidyNote: "Glasisolatie (inclusief eventuele kozijnvervanging) komt onder de actuele ISDE-voorwaarden in aanmerking voor subsidie per m² glasoppervlak.",
    expectedBenefits: ["Geen koudeval meer bij grote ramen", "Sterke reductie van omgevings- en verkeersgeluid", "Minder condens en schimmel rond kozijnen"],
    specs: [
      { label: "Type glas", value: "HR++ of HR+++ (Triple glas)" },
      { label: "Maximale U-waarde ISDE", value: "1,2 W/m²K (HR++) of 0,7 W/m²K (Triple)" },
      { label: "Kozijnen", value: "Mogelijk in bestaande of nieuwe kozijnen" },
      { label: "Subsidiecombinatie", value: "Ideaal te combineren met andere maatregelen" }
    ]
  }
];

export interface FaqItem {
  question: string;
  answer: string;
  category?: string;
}

export const faqData: FaqItem[] = [
  {
    question: "Welke isolatie past het beste bij mijn woning?",
    answer: "Dat hangt af van het bouwjaar, het type woning en eventueel al aanwezige isolatie. Woningen van vóór 1985 hebben vaak veel baat bij spouwmuurisolatie en vloerisolatie. We beoordelen uw woonsituatie zorgvuldig tijdens de woningcheck en geven u helder advies over de meest effectieve maatregelen."
  },
  {
    question: "Kan ik subsidie krijgen voor woningisolatie?",
    answer: "In veel gevallen wel. Voor particuliere woningeigenaren is de landelijke ISDE-subsidie (Investeringssubsidie duurzame energie en energiebesparing) de belangrijkste regeling. Daarnaast zijn er soms gemeentelijke of provinciale regelingen. Wij controleren altijd vooraf welke regelingen op uw situatie van toepassing kunnen zijn."
  },
  {
    question: "Wanneer wordt de ISDE-subsidie aangevraagd?",
    answer: "Voor particuliere woningeigenaren wordt de ISDE-subsidie conform de RVO-voorwaarden áchteraf aangevraagd, nadat de werkzaamheden zijn uitgevoerd en betaald. Thuis Verduurzaamd zorgt ervoor dat alle benodigde uitvoeringsdocumenten, foto's en factuurspecificaties tijdig en compleet klaarliggen voor de aanvraag."
  },
  {
    question: "Wat als ik mijn energielabel of exacte spouwdikte niet weet?",
    answer: "Dat is geen enkel probleem. U kunt gewoon de woningcheck invullen of een bericht sturen via WhatsApp. Op basis van uw adres en bouwjaar kunnen wij de basisgegevens opvragen en indien gewenst een gerichte inspectie inplannen."
  },
  {
    question: "Kan ik ook een woningcheck doen als mijn woning een hogere WOZ-waarde heeft?",
    answer: "Ja, u kunt altijd uw gegevens achterlaten. De landelijke ISDE-subsidie voor individuele eigenaren kent voor de standaard isolatiemaatregelen geen WOZ-plafond. We bekijken altijd welke mogelijkheden en actuele regelingen bij uw persoonlijke situatie passen."
  },
  {
    question: "Regelen jullie ook de daadwerkelijke uitvoering?",
    answer: "Jazeker. Thuis Verduurzaamd werkt samen met een zorgvuldig geselecteerd netwerk van gecertificeerde en ervaren isolatiebedrijven. Wij zijn uw vaste aanspreekpunt vanaf de eerste woningcheck tot en met de afronding van uw subsidiedossier."
  }
];

export interface ArticleItem {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  excerpt: string;
  content: string[];
}

export const articlesData: ArticleItem[] = [
  {
    slug: "hoe-werkt-isde-woningisolatie",
    title: "Hoe werkt de ISDE-subsidie voor woningisolatie?",
    category: "Subsidies & Regelgeving",
    readTime: "4 min leestijd",
    date: "Februari 2025",
    excerpt: "Alles over de voorwaarden, minimale oppervlaktes, Rd-isolatiewaarden en de stappen om succesvol subsidie aan te vragen bij de RVO.",
    content: [
      "De Investeringssubsidie duurzame energie en energiebesparing (ISDE) is de belangrijkste landelijke subsidieregeling voor particuliere woningeigenaren in Nederland die hun woning willen isoleren.",
      "Om in aanmerking te komen voor de ISDE-subsidie moeten de isolatiewerkzaamheden worden uitgevoerd door een deskundig en ingeschreven bouw- of isolatiebedrijf. Doe-het-zelf maatregelen komen niet in aanmerking.",
      "Daarnaast gelden er strenge eisen aan de isolatiewaarde (de minimale Rd-waarde per maatregel) en het aantal vierkante meters dat geïsoleerd wordt. Wanneer u binnen 24 maanden twee of meer maatregelen combineert (of combineert met een warmtepomp/zonneboiler), kan het subsidiebedrag per vierkante meter aanzienlijk stijgen.",
      "Thuis Verduurzaamd begeleidt het gehele proces: we verifiëren vooraf of de gekozen materialen voldoen aan de RVO-meldcodelijst en stellen na oplevering het subsidiedossier met u samen."
    ]
  },
  {
    slug: "vloerisolatie-of-bodemisolatie",
    title: "Vloerisolatie of bodemisolatie: wat past bij uw woning?",
    category: "Technisch Advies",
    readTime: "3 min leestijd",
    date: "Januari 2025",
    excerpt: "Ontdek de belangrijkste verschillen tussen vloer- en bodemisolatie en hoe de hoogte en vochtigheid van uw kruipruimte de doorslag geven.",
    content: [
      "Veel Nederlandse woningen hebben last van koude vloeren en optrekkend vocht. Maar kiest u voor isolatie direct tegen de onderkant van de vloer, of voor een isolatielaag op de bodem van de kruipruimte?",
      "Vloerisolatie is de meest efficiënte oplossing als de kruipruimte goed toegankelijk is (minstens 50 centimeter werkhoogte). Hierbij worden isolatieplaten of spuitisolatie rechtstreeks tegen de vloer bevestigd.",
      "Is uw kruipruimte erg laag, moeilijk bereikbaar of staat er regelmatig een laagje grondwater? Dan is bodemisolatie (met behulp van isolatiechips of parels) de meest praktische en effectieve oplossing om verdamping en koudebruggen tegen te gaan.",
      "Tijdens onze opname bekijken we nauwkeurig de kruipruimte zodat u zeker weet welke aanpak het hoogste rendement oplevert."
    ]
  },
  {
    slug: "wanneer-is-spouwmuurisolatie-interessant",
    title: "Wanneer is spouwmuurisolatie interessant?",
    category: "Kennis & Besparing",
    readTime: "4 min leestijd",
    date: "Januari 2025",
    excerpt: "Woningen gebouwd tussen 1920 en 1985 hebben vaak een lege spouw. Lees waarom dit de snelste manier is om uw gasverbruik te verlagen.",
    content: [
      "Een spouwmuur bestaat uit een binnen- en buitenblad met daartussen een lege luchtlaag (de spouw). Woningen van vóór 1985 werden tijdens de bouw vaak ongeïsoleerd opgeleverd.",
      "Bij spouwmuurisolatie wordt de holle ruimte gevuld met isolatiemateriaal zoals HR++ EPS parels of minerale inblaaswol. Dit gebeurt van buitenaf via kleine gaatjes in het voegwerk, waardoor er binnenshuis geen overlast is.",
      "Voorafgaand aan de uitvoering vindt altijd een endoscopisch spouwonderzoek plaats. Hiermee controleren we of de spouw schoon is van cementsluier en of er geen vleermuizen aanwezig zijn conform de regels voor natuurvriendelijk isoleren.",
      "Het resultaat is direct merkbaar: geen koude tocht meer langs de wanden en een aanzienlijke besparing op uw stookkosten."
    ]
  },
  {
    slug: "wat-zegt-uw-energielabel-over-uw-woning",
    title: "Wat zegt uw energielabel over isolatiemogelijkheden?",
    category: "Woningverbetering",
    readTime: "3 min leestijd",
    date: "December 2024",
    excerpt: "Hoe een sprong van energielabel D of E naar A of B zorgt voor lagere woonlasten, meer comfort en een hogere woningwaarde.",
    content: [
      "Het energielabel geeft inzicht in hoe energiezuinig een woning is en welke maatregelen nog nodig zijn om het comfort te verhogen.",
      "Veel woningen met energielabel C, D, E of lager verliezen veel warmte via het dak, de muren en de vloer. Door gericht te isoleren maakt uw woning vaak in één stap een aanzienlijke labelsprong.",
      "Een beter energielabel betekent niet alleen lagere maandlasten en meer behaaglijkheid, maar levert bij veel hypotheekverstrekkers ook rentekortingen op en verhoogt de marktwaarde van uw woning.",
      "Weet u uw huidige energielabel niet? Wij zoeken dit graag voor u op aan de hand van uw adresgegevens."
    ]
  }
];

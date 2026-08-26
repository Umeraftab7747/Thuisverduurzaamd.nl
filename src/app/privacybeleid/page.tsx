import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacybeleid & Cookies | Thuisverduurzaamd",
  description: "Privacyverklaring en cookiebeleid van Thuisverduurzaamd conform de Algemene Verordening Gegevensbescherming (AVG / GDPR).",
  alternates: {
    canonical: "/privacybeleid",
  },
};

export default function PrivacyPage() {
  return (
    <section className="pt-28 sm:pt-36 pb-20 bg-[#faf9f5]">
      <div className="container-custom max-w-4xl">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1b633f] hover:text-[#0d2b1d] mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Terug naar home</span>
        </Link>

        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#e2e8e3] space-y-8 text-[#0c1a13]">
          <div className="border-b border-[#e2e8e3] pb-6">
            <h1 className="text-3xl sm:text-4xl font-bold text-[#0d2b1d] tracking-tight">
              Privacybeleid & Cookieverklaring
            </h1>
            <p className="text-xs text-[#4a5c53] mt-2">
              Laatst bijgewerkt: Februari 2025
            </p>
          </div>

          <div className="space-y-6 text-sm sm:text-base text-[#4a5c53] leading-relaxed">
            <section className="space-y-3">
              <h2 className="text-xl font-bold text-[#0d2b1d]">
                1. Wie zijn wij?
              </h2>
              <p>
                Thuisverduurzaamd treedt op als adviseur en bemiddelaar tussen Nederlandse woningeigenaren en gecertificeerde isolatie-uitvoerders, en begeleidt bij subsidieaanvragen. Wij respecteren uw privacy en handelen in overeenstemming met de Algemene Verordening Gegevensbescherming (AVG).
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-[#0d2b1d]">
                2. Welke persoonsgegevens verwerken wij?
              </h2>
              <p>
                Wanneer u de woningcheck invult of contact met ons opneemt, verwerken wij uitsluitend gegevens die noodzakelijk zijn voor het beoordelen van uw woning en het opstellen van een passend advies:
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Adresgegevens (postcode, straatnaam, huisnummer)</li>
                <li>Contactgegevens (telefoonnummer, e-mailadres)</li>
                <li>Woningkenmerken (geschatte WOZ-waarde, energielabel, type isolatiewens)</li>
                <li>Eventuele technische opmerkingen over uw woning</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-[#0d2b1d]">
                3. Doeleinden van de gegevensverwerking
              </h2>
              <p>
                Wij gebruiken uw gegevens uitsluitend voor:
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Het uitvoeren van de vrijblijvende woningcheck</li>
                <li>Het telefonisch of per e-mail contact opnemen om uw aanvraag te bespreken</li>
                <li>Het doorsturen van relevante gegevens naar de uitvoerende vakpartij na uw akkoord</li>
                <li>Het ondersteunen bij de aanvraag van subsidies zoals de landelijke ISDE-regeling</li>
              </ul>
            </section>

            <section id="cookies" className="space-y-3 pt-4 border-t border-[#e2e8e3]">
              <h2 className="text-xl font-bold text-[#0d2b1d]">
                4. Cookiebeleid
              </h2>
              <p>
                Thuisverduurzaamd maakt gebruik van functionele en geanonimiseerde analytische cookies om de werking en gebruiksvriendelijkheid van de website te waarborgen. Wij verzenden géén direct herleidbare persoonsgegevens (zoals uw telefoonnummer of e-mail) naar advertentienetwerken.
              </p>
            </section>

            <section id="voorwaarden" className="space-y-3 pt-4 border-t border-[#e2e8e3]">
              <h2 className="text-xl font-bold text-[#0d2b1d]">
                5. Uw rechten
              </h2>
              <p>
                U heeft te allen tijde het recht om uw persoonsgegevens in te zien, te corrigeren of te laten verwijderen. Neem hiervoor gerust contact met ons op via info@thuisverduurzaamd.nl.
              </p>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}

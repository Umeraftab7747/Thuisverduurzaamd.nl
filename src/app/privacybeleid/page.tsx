import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, ArrowLeft } from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacybeleid & Cookies | Thuis Verduurzaamd",
  description: "Privacyverklaring en cookiebeleid van Thuis Verduurzaamd conform de Algemene Verordening Gegevensbescherming (AVG / GDPR).",
  alternates: {
    canonical: "/privacybeleid",
  },
};

export default function PrivacyPage() {
  return (
    <section className="pt-28 sm:pt-36 pb-20 bg-cream">
      <div className="container-custom max-w-4xl">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-green-brand hover:text-forest mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Terug naar home</span>
        </Link>

        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-subtle space-y-8 text-ink">
          <div className="border-b border-subtle pb-6">
            <h1 className="text-3xl sm:text-4xl font-bold text-forest tracking-tight">
              Privacybeleid & Cookieverklaring
            </h1>
            <p className="text-xs text-muted-custom mt-2">
              Laatst bijgewerkt: Februari 2025
            </p>
          </div>

          <div className="space-y-6 text-sm sm:text-base text-muted-custom leading-relaxed">
            <section className="space-y-3">
              <h2 className="text-xl font-bold text-forest">
                1. Wie zijn wij?
              </h2>
              <p>
                Thuis Verduurzaamd treedt op als adviseur en bemiddelaar tussen Nederlandse woningeigenaren en gecertificeerde isolatie-uitvoerders, en begeleidt bij subsidieaanvragen. Wij respecteren uw privacy en handelen in overeenstemming met de Algemene Verordening Gegevensbescherming (AVG).
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-forest">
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
              <h2 className="text-xl font-bold text-forest">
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

            <section id="cookies" className="space-y-3 pt-4 border-t border-subtle">
              <h2 className="text-xl font-bold text-forest">
                4. Cookiebeleid
              </h2>
              <p>
                Thuis Verduurzaamd maakt gebruik van functionele en geanonimiseerde analytische cookies om de werking en gebruiksvriendelijkheid van de website te waarborgen. Wij verzenden géén direct herleidbare persoonsgegevens (zoals uw telefoonnummer of e-mail) naar advertentienetwerken.
              </p>
            </section>

            <section id="voorwaarden" className="space-y-3 pt-4 border-t border-subtle">
              <h2 className="text-xl font-bold text-forest">
                5. Uw rechten
              </h2>
              <p>
                U heeft te allen tijde het recht om uw persoonsgegevens in te zien, te corrigeren of te laten verwijderen. Neem hiervoor gerust contact met ons op via {siteConfig.email}.
              </p>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}

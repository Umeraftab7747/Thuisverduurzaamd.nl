import React from "react";
import Image from "next/image";

const certifications = [
  {
    src: "/images/certifications/insula.svg",
    alt: "Insula gecertificeerd",
    width: 160,
    height: 72,
  },
  {
    src: "/images/certifications/natuurvriendelijk.svg",
    alt: "Natuurvriendelijk isoleren",
    width: 200,
    height: 72,
  },
  {
    src: "/images/certifications/pifpro.svg",
    alt: "Gecertificeerd PIF Pro",
    width: 120,
    height: 72,
  },
] as const;

export const CertificationStrip: React.FC = () => {
  return (
    <section
      className="border-y border-subtle bg-white py-6 sm:py-8"
      aria-label="Certificeringen en keurmerken"
    >
      <div className="container-custom">
        <ul className="flex flex-wrap items-center justify-center gap-8 sm:gap-10 md:gap-14 lg:gap-16">
          {certifications.map((logo) => (
            <li key={logo.src} className="flex shrink-0 items-center justify-center">
              <Image
                src={logo.src}
                alt={logo.alt}
                width={logo.width}
                height={logo.height}
                className="h-12 w-auto max-w-[min(100%,200px)] object-contain sm:h-14 md:h-16"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

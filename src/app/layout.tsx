import { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { GoogleTagManagerBody, gtmHeadScript } from "@/components/analytics/GoogleTagManager";
import { siteConfig } from "@/config/site";

const poppins = Poppins({
  subsets: ["latin", "latin-ext"],
  variable: "--font-display",
  display: "swap",
  weight: ["600", "700"],
});

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: {
    default: "Woningisolatie & Subsidiebegeleiding | Thuis Verduurzaamd",
    template: "%s | Thuis Verduurzaamd",
  },
  description: siteConfig.description,
  metadataBase: new URL(siteConfig.url),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Woningisolatie & Subsidiebegeleiding | Thuis Verduurzaamd",
    description: "Slimmer Wonen, Beter Leven. Vakkundige woningisolatie en professionele subsidiebegeleiding voor Nederlandse woningeigenaren.",
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: "nl_NL",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/Logo/fav.png" },
      { url: "/favicon.png" },
      { url: "/favicon.ico" }
    ],
    apple: [
      { url: "/Logo/fav.png" }
    ]
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Thuis Verduurzaamd",
    "url": siteConfig.url,
    "logo": `${siteConfig.url}/logo.svg`,
    "description": siteConfig.description,
    "areaServed": {
      "@type": "Country",
      "name": "Nederland"
    },
    "knowsAbout": [
      "Woningisolatie",
      "Vloerisolatie",
      "Spouwmuurisolatie",
      "Dakisolatie",
      "Zolder- of vlieringvloerisolatie",
      "Gevelisolatie",
      "ISDE Subsidie",
      "Bodemisolatie",
      "Glasisolatie"
    ]
  };

  return (
    <html lang="nl-NL" className={`${poppins.variable} ${inter.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: gtmHeadScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-cream font-sans text-ink antialiased">
        <GoogleTagManagerBody />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}

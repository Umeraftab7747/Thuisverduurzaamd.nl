import { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { siteConfig } from "@/config/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Woningisolatie & Subsidiebegeleiding | Thuisverduurzaamd",
    template: "%s | Thuisverduurzaamd",
  },
  description: siteConfig.description,
  metadataBase: new URL(siteConfig.url),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Woningisolatie & Subsidiebegeleiding | Thuisverduurzaamd",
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
    "name": "Thuisverduurzaamd",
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
      "Gevelisolatie",
      "ISDE Subsidie",
      "Bodemisolatie",
      "Glasisolatie"
    ]
  };

  return (
    <html lang="nl-NL" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}

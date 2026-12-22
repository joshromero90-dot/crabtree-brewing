import type { Metadata } from "next";
import { Inter, Jost } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AgeGate } from "@/components/layout/AgeGate";
import { StructuredData } from "@/components/layout/StructuredData";
import { site } from "@/lib/site-config";

const jost = Jost({
  variable: "--font-jost",
  weight: "700",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const SITE_URL = "https://crabtreebrewing.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${site.name} | ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "Crabtree Brewing",
    "Greeley brewery",
    "breweries in Greeley",
    "Greeley taproom",
    "Colorado craft beer",
    "Greeley Colorado beer",
    "brewery near me",
    "pumpkin beer",
    "events in Greeley",
    "things to do in Greeley",
  ],
  authors: [{ name: site.name }],
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: site.name,
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    images: [
      {
        url: "/gallery/hero-beers.jpg",
        width: 1600,
        height: 1067,
        alt: "Crabtree Brewing Company beers on tap",
      },
    ],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    images: ["/gallery/hero-beers.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${jost.variable} ${inter.variable} h-full scroll-smooth antialiased`}
    >
      <body className="flex min-h-full flex-col bg-ink text-cream">
        <StructuredData />
        <AgeGate />
        <Header />
        <main className="flex-1 bg-[#102f43] sm:px-6 sm:py-8">
          <div className="mx-auto max-w-[1180px] bg-ink shadow-xl">{children}</div>
        </main>
        <Footer />
      </body>
    </html>
  );
}

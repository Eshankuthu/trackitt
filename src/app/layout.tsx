import type { Metadata } from "next";
import { Playfair_Display, Outfit } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Trackitt | USCIS Visa Bulletin, H1B Tracker, I-140, H4 EAD & Green Card",
  description:
    "Trackitt alternative — track USCIS visa bulletins, H1B status, I-140 approvals, H4 EAD processing, and green card priority dates with Visa Bulletin AI. The best Trackitt replacement for immigration tracking.",
  keywords: [
    "trackitt",
    "trackitt USCIS",
    "trackitt forum",
    "trackitt H4 EAD",
    "trackitt visa bulletin",
    "trackitt i140",
    "trackitt H1B tracker",
    "trackitt visa tracker",
    "trackitt green card tracker",
    "trackitt alternative",
    "trackitt replacement",
    "trackitt immigration",
    "USCIS tracker",
    "visa bulletin tracker",
    "H1B tracker",
    "I-140 tracker",
    "H4 EAD tracker",
    "green card tracker",
    "visa tracker",
    "immigration tracker",
    "USCIS visa bulletin",
    "immigration forum",
    "priority date tracker",
    "visa bulletin AI",
    "H1B visa tracking",
    "I-140 processing time",
    "H4 EAD processing time",
    "green card priority date",
    "EB2 priority date",
    "EB3 priority date",
    "employment based green card",
    "USCIS case tracker",
  ],
  alternates: {
    canonical: "https://trackitt.org",
  },
  openGraph: {
    title:
      "Trackitt | USCIS Visa Bulletin, H1B Tracker, I-140, H4 EAD & Green Card",
    description:
      "Trackitt alternative — track USCIS visa bulletins, H1B, I-140, H4 EAD, and green card priority dates with Visa Bulletin AI.",
    url: "https://trackitt.org",
    siteName: "Trackitt.org",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Trackitt | USCIS Visa Bulletin, H1B, I-140, H4 EAD & Green Card Tracker",
    description:
      "Trackitt alternative — track USCIS visa bulletins, H1B, I-140, H4 EAD, and green card priority dates with AI-powered insights.",
  },
  verification: {
    google: "VtrLDUThPy71VGDsMs0vj20931xah2oofjjwHy5hXmU",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-white text-brand-navy">
        {children}
      </body>
    </html>
  );
}

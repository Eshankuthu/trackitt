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
  title: "Looking for Immigration Tracking? Try Visa Bulletin AI",
  description:
    "Track visa bulletins, run eligibility evaluators, and get AI-powered immigration insights with Visa Bulletin AI. Available on web, iOS, and Android.",
  keywords: [
    "visa bulletin",
    "visa bulletin ai",
    "immigration tracker",
    "green card tracker",
    "priority date",
    "USCIS",
  ],
  openGraph: {
    title: "Looking for Immigration Tracking? Try Visa Bulletin AI",
    description:
      "Track visa bulletins, run eligibility evaluators, and get AI-powered immigration insights with Visa Bulletin AI.",
    url: "https://trackitt.org",
    siteName: "Visa Bulletin AI",
    type: "website",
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

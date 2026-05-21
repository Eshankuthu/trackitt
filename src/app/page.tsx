import Image from "next/image";

const WEBSITE_URL = "https://www.visabulletin.ai";
const IOS_APP_URL = "https://apps.apple.com/us/app/visa-bulletin-ai/id6758679813";
const ANDROID_APP_URL =
  "https://play.google.com/store/apps/details?id=com.elkwalk.visabulletin";

const FAQ_ITEMS = [
  {
    q: "What happened to Trackitt? Is Trackitt still available?",
    a: "Trackitt.org now recommends Visa Bulletin AI as the best alternative for immigration tracking. If you used Trackitt for USCIS visa bulletin updates, H1B tracking, or green card discussions, Visa Bulletin AI offers all of that with modern AI-powered analysis on web, iOS, and Android.",
  },
  {
    q: "What is the best Trackitt alternative for USCIS visa bulletin tracking?",
    a: "Visa Bulletin AI is the recommended Trackitt alternative for USCIS visa bulletin tracking. It provides real-time bulletin data with AI-powered analysis, covering all employment-based and family-based categories, final action dates, dates for filing, and historical movement trends.",
  },
  {
    q: "Where can I track H1B status like I did on Trackitt?",
    a: "Visa Bulletin AI replaces the Trackitt H1B tracker experience. Track H1B visa processing times, monitor bulletin movements that affect H1B holders waiting for green cards, and get AI-driven predictions on priority date advancement for EB2 and EB3 categories.",
  },
  {
    q: "Is there a Trackitt replacement for I-140 processing and tracking?",
    a: "Yes — Visa Bulletin AI is the best Trackitt I-140 alternative. It tracks I-140 related visa bulletin data and priority date movements. Monitor how quickly dates are advancing for your category and country of chargeability, helping you plan your immigration timeline after I-140 approval.",
  },
  {
    q: "Where can I track H4 EAD processing like Trackitt H4 EAD forums?",
    a: "Visa Bulletin AI is the modern Trackitt H4 EAD alternative. It helps H4 EAD holders track visa bulletin priority dates that determine green card eligibility timelines. Since H4 EAD status is tied to the primary H1B holder's immigration case, tracking bulletin movements is essential.",
  },
  {
    q: "Is there a Trackitt alternative for green card priority date tracking?",
    a: "Visa Bulletin AI is the top Trackitt green card tracker alternative. It provides detailed priority date tracking across all categories — EB1, EB2, EB3, and family-based. Get historical charts, movement analysis, and AI predictions for when your priority date may become current.",
  },
  {
    q: "Does Trackitt still have visa bulletin updates and forums?",
    a: "Trackitt.org now points to Visa Bulletin AI, which offers real-time visa bulletin data, eligibility evaluators, and AI-powered immigration insights — a more powerful alternative to the traditional Trackitt forum experience. Available on web, iOS, and Android.",
  },
  {
    q: "What is the best Trackitt visa tracker app for mobile?",
    a: "Visa Bulletin AI is available as a free app on both iOS (App Store) and Android (Google Play). It provides everything the Trackitt visa tracker offered — plus AI-powered predictions, eligibility evaluators, and real-time USCIS visa bulletin notifications on your phone.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Trackitt.org — Visa Bulletin AI",
  alternateName: [
    "Trackitt",
    "Trackitt USCIS",
    "Trackitt Visa Tracker",
    "Trackitt H1B Tracker",
  ],
  url: "https://trackitt.org",
  description:
    "Trackitt.org recommends Visa Bulletin AI — track USCIS visa bulletins, H1B status, I-140 approvals, H4 EAD processing, and green card priority dates with AI-powered insights.",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      {/* Nav */}
      <header className="w-full border-b border-brand-border bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="Visa Bulletin AI logo"
              width={40}
              height={40}
              className="rounded-lg"
            />
            <span className="font-serif text-xl font-bold tracking-tight text-brand-navy">
              Visa Bulletin <span className="text-brand-red">AI</span>
            </span>
          </div>
          <a
            href={WEBSITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-brand-navy px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-brand-navy-light hover:shadow-lg"
          >
            Visit Website
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-brand-cream to-white">
        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-brand-red/5 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-brand-navy/5 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute inset-0 opacity-[0.02]">
          <svg width="100%" height="100%">
            <defs>
              <pattern
                id="grid"
                width="40"
                height="40"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 40 0 L 0 0 0 40"
                  fill="none"
                  stroke="#0c2340"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <div className="relative max-w-5xl mx-auto px-6 pt-24 pb-20 text-center">
          {/* Badge */}
          <div className="animate-fade-in-up inline-flex items-center gap-2 rounded-full border border-brand-red/20 bg-brand-red/5 px-4 py-1.5 text-sm font-medium text-brand-red mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-red opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-red" />
            </span>
            Trackitt.org recommends Visa Bulletin AI
          </div>

          <h1 className="animate-fade-in-up font-serif text-5xl sm:text-6xl md:text-7xl font-bold leading-tight tracking-tight mb-6">
            Trackitt users?
            <br />
            <span className="bg-gradient-to-r from-brand-navy to-brand-red bg-clip-text text-transparent">
              Meet Visa Bulletin AI.
            </span>
          </h1>

          <p className="animate-fade-in-up-delay max-w-2xl mx-auto text-lg sm:text-xl text-brand-subtle leading-relaxed mb-12">
            If you used Trackitt for USCIS visa bulletin updates, H1B tracking,
            I&#8209;140 status, H4&nbsp;EAD processing, or green card priority
            dates — <strong className="text-brand-navy">Visa Bulletin AI</strong>{" "}
            is the modern, AI&#8209;powered alternative. Available on web, iOS,
            and Android.
          </p>

          {/* CTA buttons */}
          <div className="animate-fade-in-up-delay-2 flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a
              href={WEBSITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-full bg-brand-navy px-8 py-4 text-base font-semibold text-white shadow-lg shadow-brand-navy/20 transition-all hover:shadow-xl hover:shadow-brand-navy/30 hover:-translate-y-0.5"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                />
              </svg>
              Visit VisaBulletin.ai
              <svg
                className="w-4 h-4 transition-transform group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
          </div>

          {/* App Store Badges */}
          <div className="animate-fade-in-up-delay-3 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={IOS_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-2xl bg-black px-6 py-3 text-white transition-all hover:bg-gray-900 hover:-translate-y-0.5 hover:shadow-lg"
            >
              <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              <div className="text-left">
                <div className="text-[10px] uppercase tracking-wider opacity-80">
                  Download on the
                </div>
                <div className="text-lg font-semibold leading-tight -mt-0.5">
                  App Store
                </div>
              </div>
            </a>

            <a
              href={ANDROID_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-2xl bg-black px-6 py-3 text-white transition-all hover:bg-gray-900 hover:-translate-y-0.5 hover:shadow-lg"
            >
              <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3.18 23.08c.44 0 .81-.36.81-.81V9.68c0-.45-.37-.82-.81-.82a.81.81 0 00-.81.82v12.59c0 .45.36.81.81.81zM20.82.92c-.44 0-.81.36-.81.81v12.59c0 .45.37.82.81.82.45 0 .81-.37.81-.82V1.73c0-.45-.36-.81-.81-.81z" />
                <path d="M17.13 2.15l1.43-2.39a.3.3 0 00-.11-.41.3.3 0 00-.41.11l-1.45 2.42A8.2 8.2 0 0012 .91c-1.67 0-3.22.5-4.59.97L5.96-.51a.3.3 0 00-.41-.11.3.3 0 00-.11.41l1.43 2.39C4.4 3.72 2.84 6.42 2.84 9.5h18.32c0-3.08-1.56-5.78-4.03-7.35zM8.15 6.65a.78.78 0 110-1.56.78.78 0 010 1.56zm7.7 0a.78.78 0 110-1.56.78.78 0 010 1.56z" />
                <path d="M2.84 10.63v9.58c0 .96.78 1.74 1.74 1.74h1.26v3.24c0 .45.37.81.81.81.45 0 .81-.36.81-.81v-3.24h4.08v3.24c0 .45.37.81.81.81.45 0 .81-.36.81-.81v-3.24h1.26c.96 0 1.74-.78 1.74-1.74v-9.58H2.84z" />
              </svg>
              <div className="text-left">
                <div className="text-[10px] uppercase tracking-wider opacity-80">
                  Get it on
                </div>
                <div className="text-lg font-semibold leading-tight -mt-0.5">
                  Google Play
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Why Visa Bulletin AI */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-center text-brand-navy mb-4">
            The Best <span className="text-brand-red">Trackitt Alternative</span>
          </h2>
          <p className="text-center text-brand-subtle text-lg max-w-2xl mx-auto mb-16">
            Everything you loved about Trackitt — USCIS visa bulletin tracking,
            H1B status updates, I-140 monitoring, H4 EAD processing, and green
            card priority dates — now powered by AI.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="group rounded-3xl border-2 border-brand-border bg-white p-8 transition-all hover:border-brand-navy/20 hover:shadow-xl hover:-translate-y-1">
              <div className="w-14 h-14 rounded-2xl bg-brand-navy/5 flex items-center justify-center mb-6 transition-colors group-hover:bg-brand-navy/10">
                <svg
                  className="w-7 h-7 text-brand-navy"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
              </div>
              <h3 className="font-serif text-xl font-bold text-brand-navy mb-3">
                USCIS Visa Bulletin Tracker
              </h3>
              <p className="text-brand-subtle leading-relaxed">
                Real-time USCIS visa bulletin data with historical trends.
                Track EB1, EB2, EB3 priority date movements and filing date
                changes across all countries of chargeability.
              </p>
            </div>

            {/* Card 2 */}
            <div className="group rounded-3xl border-2 border-brand-border bg-white p-8 transition-all hover:border-brand-red/20 hover:shadow-xl hover:-translate-y-1">
              <div className="w-14 h-14 rounded-2xl bg-brand-red/5 flex items-center justify-center mb-6 transition-colors group-hover:bg-brand-red/10">
                <svg
                  className="w-7 h-7 text-brand-red"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
              </div>
              <h3 className="font-serif text-xl font-bold text-brand-navy mb-3">
                H1B &amp; I-140 Tracking
              </h3>
              <p className="text-brand-subtle leading-relaxed">
                AI-powered predictions for H1B holders and I-140 applicants.
                Understand priority date movement patterns and get personalized
                green card timeline insights.
              </p>
            </div>

            {/* Card 3 */}
            <div className="group rounded-3xl border-2 border-brand-border bg-white p-8 transition-all hover:border-brand-navy/20 hover:shadow-xl hover:-translate-y-1">
              <div className="w-14 h-14 rounded-2xl bg-brand-navy/5 flex items-center justify-center mb-6 transition-colors group-hover:bg-brand-navy/10">
                <svg
                  className="w-7 h-7 text-brand-navy"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <h3 className="font-serif text-xl font-bold text-brand-navy mb-3">
                H4 EAD &amp; Green Card Tools
              </h3>
              <p className="text-brand-subtle leading-relaxed">
                Run eligibility evaluators for H4 EAD, employment-based green
                cards, and more. Know exactly where you stand in the
                immigration process across every category.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section className="py-24 bg-gradient-to-b from-brand-cream to-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-navy mb-4">
            Get the Trackitt Alternative — Free
          </h2>
          <p className="text-brand-subtle text-lg mb-12 max-w-xl mx-auto">
            Visa Bulletin AI is available on web, iOS, and Android. Start
            tracking your USCIS visa bulletin, H1B, I-140, and green card
            status today.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {/* Website */}
            <a
              href={WEBSITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-4 rounded-3xl border-2 border-brand-border bg-white p-8 transition-all hover:border-brand-navy hover:shadow-xl hover:-translate-y-1"
            >
              <div className="w-16 h-16 rounded-2xl bg-brand-navy flex items-center justify-center transition-transform group-hover:scale-110">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                  />
                </svg>
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-brand-navy">
                  Website
                </h3>
                <p className="text-sm text-brand-subtle mt-1">
                  visabulletin.ai
                </p>
              </div>
            </a>

            {/* iOS */}
            <a
              href={IOS_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-4 rounded-3xl border-2 border-brand-border bg-white p-8 transition-all hover:border-brand-navy hover:shadow-xl hover:-translate-y-1"
            >
              <div className="w-16 h-16 rounded-2xl bg-brand-navy flex items-center justify-center transition-transform group-hover:scale-110">
                <svg
                  className="w-8 h-8 text-white"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-brand-navy">
                  iOS App
                </h3>
                <p className="text-sm text-brand-subtle mt-1">App Store</p>
              </div>
            </a>

            {/* Android */}
            <a
              href={ANDROID_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-4 rounded-3xl border-2 border-brand-border bg-white p-8 transition-all hover:border-brand-navy hover:shadow-xl hover:-translate-y-1"
            >
              <div className="w-16 h-16 rounded-2xl bg-brand-navy flex items-center justify-center transition-transform group-hover:scale-110">
                <svg
                  className="w-8 h-8 text-white"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M17.13 2.15l1.43-2.39a.3.3 0 00-.11-.41.3.3 0 00-.41.11l-1.45 2.42A8.2 8.2 0 0012 .91c-1.67 0-3.22.5-4.59.97L5.96-.51a.3.3 0 00-.41-.11.3.3 0 00-.11.41l1.43 2.39C4.4 3.72 2.84 6.42 2.84 9.5h18.32c0-3.08-1.56-5.78-4.03-7.35zM8.15 6.65a.78.78 0 110-1.56.78.78 0 010 1.56zm7.7 0a.78.78 0 110-1.56.78.78 0 010 1.56zM2.84 10.63v9.58c0 .96.78 1.74 1.74 1.74h1.26v3.24c0 .45.37.81.81.81.45 0 .81-.36.81-.81v-3.24h4.08v3.24c0 .45.37.81.81.81.45 0 .81-.36.81-.81v-3.24h1.26c.96 0 1.74-.78 1.74-1.74v-9.58H2.84z" />
                </svg>
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-brand-navy">
                  Android App
                </h3>
                <p className="text-sm text-brand-subtle mt-1">Google Play</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* FAQ Section — SEO keyword rich */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-center text-brand-navy mb-4">
            Trackitt &amp; Visa Tracking FAQ
          </h2>
          <p className="text-center text-brand-subtle text-lg max-w-2xl mx-auto mb-16">
            Common questions about Trackitt, USCIS visa bulletin tracking, H1B
            status, I-140 processing, H4 EAD, and green card priority dates.
          </p>

          <div className="space-y-6">
            {FAQ_ITEMS.map((item, i) => (
              <details
                key={i}
                className="group rounded-2xl border-2 border-brand-border bg-white transition-all hover:border-brand-navy/20 open:border-brand-navy/20 open:shadow-lg"
              >
                <summary className="flex items-center justify-between cursor-pointer px-8 py-6 text-lg font-semibold text-brand-navy list-none [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <svg
                    className="w-5 h-5 text-brand-subtle shrink-0 ml-4 transition-transform group-open:rotate-180"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </summary>
                <p className="px-8 pb-6 text-brand-subtle leading-relaxed">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative bg-gradient-to-r from-brand-navy via-brand-navy-light to-brand-navy text-white overflow-hidden">
        {/* Red accent line */}
        <div className="h-1 bg-gradient-to-r from-brand-red via-brand-red-light to-brand-red" />

        {/* Decorative blur orbs */}
        <div className="absolute top-10 left-1/4 w-64 h-64 bg-brand-navy-light/30 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-1/4 w-48 h-48 bg-brand-red/10 rounded-full blur-3xl" />

        <div className="relative max-w-6xl mx-auto px-6 py-16">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex flex-col items-center md:items-start gap-4">
              <div className="flex items-center gap-3">
                <Image
                  src="/logo.png"
                  alt="Visa Bulletin AI logo"
                  width={36}
                  height={36}
                  className="rounded-lg"
                />
                <span className="font-serif text-xl font-bold">
                  Visa Bulletin <span className="text-brand-red">AI</span>
                </span>
              </div>
              <p className="text-white/60 text-sm max-w-xs text-center md:text-left">
                The modern way to track visa bulletins and immigration
                data. This page is not affiliated with the former Trackitt
                website.
              </p>
            </div>

            <div className="flex flex-col items-center md:items-end gap-3">
              <div className="flex items-center gap-4">
                <a
                  href={WEBSITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 hover:text-white transition-colors text-sm"
                >
                  Website
                </a>
                <span className="text-white/20">|</span>
                <a
                  href={IOS_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 hover:text-white transition-colors text-sm"
                >
                  iOS App
                </a>
                <span className="text-white/20">|</span>
                <a
                  href={ANDROID_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 hover:text-white transition-colors text-sm"
                >
                  Android App
                </a>
              </div>
              <a
                href="mailto:support@visabulletin.ai"
                className="text-white/50 hover:text-white/70 transition-colors text-xs"
              >
                support@visabulletin.ai
              </a>
              <p className="text-white/40 text-xs">
                &copy; {new Date().getFullYear()} Elkwalk LLC. All rights
                reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

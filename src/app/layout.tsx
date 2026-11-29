import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Learners Track | Future Ready Career Training Institute Hyderabad",
  description:
    "Live mentor led programs in software, AI, data, security, engineering and business, with placement support from day one. UGC recognised B.Voc partnership with Manipur International University.",
  keywords: [
    "career training institute hyderabad",
    "b voc degree manipur international university",
    "full stack web development",
    "data science course hyderabad",
    "generative ai certification",
    "learners track",
  ],
  authors: [{ name: "Learners Track" }],
  creator: "Learners Track",
  metadataBase: new URL("https://www.learnerstrack.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.learnerstrack.com",
    title: "Learners Track | Future Ready Career Training Institute",
    description:
      "Live mentor led programs in software, AI, data, security, engineering and business, with placement support from day one.",
    siteName: "Learners Track",
  },
  twitter: {
    card: "summary_large_image",
    title: "Learners Track | Future Ready Career Training Institute",
    description:
      "Live mentor led programs in software, AI, data, security, engineering and business, with placement support from day one.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgStructuredData = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "Learners Track",
    url: "https://www.learnerstrack.com",
    logo: "https://www.learnerstrack.com/img/brand/logo.png",
    description:
      "Future ready career training institute providing live mentor led training in software development, AI, data science, engineering, security and business with placement support.",
    address: [
      {
        "@type": "PostalAddress",
        addressLocality: "Hyderabad",
        addressRegion: "Telangana",
        streetAddress: "Banjara Hills",
        addressCountry: "IN",
      },
      {
        "@type": "PostalAddress",
        addressLocality: "Weehawken",
        addressRegion: "New Jersey",
        addressCountry: "US",
      },
    ],
    telephone: "+91-9646362327",
    email: "support@learnerstrack.com",
    sameAs: [
      "https://www.linkedin.com/company/learners-track",
      "https://www.instagram.com/learnerstrack",
    ],
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgStructuredData) }}
        />
      </head>
      <body
        className={`${GeistSans.variable} ${GeistMono.variable} font-sans antialiased bg-surface-subtle text-text-on-light min-h-screen selection:bg-brand-accent selection:text-brand-navy`}
      >
        <ScrollProgressBar />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-brand-accent focus:text-brand-navy focus:font-bold focus:rounded-md focus:shadow-lg focus:outline-none"
        >
          Skip to main content
        </a>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}

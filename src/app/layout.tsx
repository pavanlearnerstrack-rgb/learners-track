import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { TooltipProvider } from "@/components/ui/tooltip";
import { MotionRoot } from "@/components/motion/MotionPrimitives";
import { safeJsonLd } from "@/lib/safeJsonLd";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#040816",
};

export const metadata: Metadata = {
  title: "Learners Track | Future Ready Career Training Institute Hyderabad",
  description:
    "Live mentor led programs in software, AI, data, security, engineering and business, with placement support from day one. UGC recognised B.Voc and Advanced Diploma partnership with Manipur International University.",
  keywords: [
    "career training institute hyderabad",
    "b voc degree manipur international university",
    "advanced diploma programs",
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
      "Future ready career training institute providing live mentor led training in software development, AI, data science, engineering, security, business and science, plus UGC recognised B.Voc degrees and Advanced Diplomas with Manipur International University.",
    address: [
      {
        "@type": "PostalAddress",
        addressLocality: "Hyderabad",
        addressRegion: "Telangana",
        streetAddress: "Flat No. 202, 2nd Floor, Lumbini Amrutha Chambers, 8-2-248/B, Rd Number 3, VST Colony, Banjara Hills",
        postalCode: "500082",
        addressCountry: "IN",
      },
      {
        "@type": "PostalAddress",
        addressLocality: "Weehawken",
        addressRegion: "New Jersey",
        streetAddress: "231 Hackensack Plank Road",
        postalCode: "07086",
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
    <html lang="en-IN" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(orgStructuredData) }}
        />
      </head>
      <body className="font-sans antialiased bg-[#040816] text-[#F8FAFC] min-h-screen selection:bg-[#2F6BFF] selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#215AEF] focus:text-white focus:font-semibold focus:rounded-md focus:shadow-lg focus:outline-none"
        >
          Skip to main content
        </a>
        <MotionRoot>
          <TooltipProvider>{children}</TooltipProvider>
        </MotionRoot>
      </body>
    </html>
  );
}

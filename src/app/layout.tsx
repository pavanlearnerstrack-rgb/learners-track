import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import FloatingHelpers from "@/components/FloatingHelpers";
import { MotionRoot } from "@/components/motion/MotionPrimitives";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#101B35",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.learnerstrack.com"),
  title: {
    default: "Learners Track | Career Training Institute & UGC Recognised B.Voc Programs",
    template: "%s | Learners Track",
  },
  description:
    "Live mentor led technical training across 22 short programs, 13 MIU Advanced Diplomas, and 12 UGC recognised B.Voc degrees with 1 year LMS access and 200+ hiring partners.",
  keywords: [
    "Learners Track",
    "Full Stack Web Development Hyderabad",
    "Data Science Course",
    "Generative AI Course",
    "Manipur International University B.Voc",
    "Advanced Diploma India",
    "career training institute",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.learnerstrack.com",
    siteName: "Learners Track",
    title: "Learners Track | Learn Today. Lead Tomorrow.",
    description:
      "Industry focused education, practical learning and career development across 47 programs and UGC recognised B.Voc degrees with Manipur International University.",
    images: ["/img/site/hero-classroom.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Learners Track | Learn Today. Lead Tomorrow.",
    description:
      "22 short programs, 13 MIU Advanced Diplomas, and 12 UGC recognised B.Voc degrees with 200+ hiring partners.",
    images: ["/img/site/hero-classroom.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className={inter.variable}>
      <body className="font-sans antialiased bg-[#FFFFFF] text-[#101B35] selection:bg-[#2855C5] selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-[#101B35] focus:text-white focus:font-semibold focus:shadow-lg"
        >
          Skip to main content
        </a>
        <MotionRoot>
          {children}
          <FloatingHelpers />
        </MotionRoot>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mythronpharma.in"),
  title: {
    default: "Mythron Pharma | Specialty Gynecology & Pharmaceutical Formulations",
    template: "%s | Mythron Pharma",
  },
  description:
    "Mythron Pharma Private Limited is a specialty pharmaceutical company in Hyderabad offering WHO-GMP certified gynecology formulations including MYTHCLAV LB 625, FERMYTH-XT, MYTHCAL-XT, and GESTHRON-SR 200.",
  keywords: [
    "Mythron Pharma",
    "Mythron Pharma Private Limited",
    "mythronpharma.in",
    "Gynecology medicines India",
    "MYTHCLAV LB 625",
    "FERMYTH-XT",
    "MYTHCAL-XT",
    "GESTHRON-SR 200",
    "Pharmaceutical company Hyderabad",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://mythronpharma.in",
    siteName: "Mythron Pharma",
    title: "Mythron Pharma | Specialty Gynecology & Pharmaceutical Formulations",
    description:
      "WHO-GMP certified gynecology and specialty pharmaceutical formulations by Mythron Pharma Private Limited, Hyderabad.",
    images: [
      {
        url: "/mythron-logo.png",
        width: 1200,
        height: 630,
        alt: "Mythron Pharma",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mythron Pharma | Specialty Gynecology & Pharmaceutical Formulations",
    description:
      "WHO-GMP certified gynecology and specialty pharmaceutical formulations by Mythron Pharma Private Limited.",
    images: ["/mythron-logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/mythron-logo.png",
    shortcut: "/mythron-logo.png",
    apple: "/mythron-logo.png",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Mythron Pharma Private Limited",
  url: "https://mythronpharma.in",
  logo: "https://mythronpharma.in/mythron-logo.png",
  email: "business@mythronpharma.in",
  telephone: "+91-40-4859-2900",
  address: {
    "@type": "PostalAddress",
    streetAddress: "PLOT NO.373, HOUSE. NO. 2-23-358, HMT HILLS, OPP JNTU, KUKATPALLY",
    addressLocality: "Hyderabad",
    postalCode: "500085",
    addressCountry: "IN",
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
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="font-sans antialiased bg-white text-gray-900 overflow-x-hidden min-h-screen flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

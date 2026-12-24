import type { Metadata, Viewport } from "next";
import "@fontsource/barlow-condensed/600.css";
import "@fontsource/barlow-condensed/700.css";
import "@fontsource/barlow-condensed/800.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/600.css";
import "./globals.css";
import {
  COMPANY_INFO,
  GOOGLE_BUSINESS_URL,
  PHONE_DISPLAY,
  SITE_URL,
} from "@/data/site";

export const viewport: Viewport = {
  themeColor: "#102A43",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title:
    "INDHU ENTERPRISES • Rajakal | Heavy Structural Steel Fabrication & Erection Works",
  description:
    "INDHU ENTERPRISES • Rajakal in Kallari Mount, Rajakal, Tamil Nadu delivers heavy structural steel fabrication, structural steel erection, industrial steel structures, steel framework works, and roofing & structural works.",
  keywords: [
    "INDHU ENTERPRISES • Rajakal",
    "INDHU ENTERPRISES",
    "Heavy Structural Steel Fabrication",
    "Structural Steel Erection",
    "Industrial Steel Structures",
    "Steel Framework Works",
    "Roofing and Structural Works",
    "Rajakal Tamil Nadu",
    "Structural Steel Contractors Tamil Nadu",
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/indhu enterprices logo.png",
    apple: "/indhu enterprices logo.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: COMPANY_INFO.name,
    title:
      "INDHU ENTERPRISES • Rajakal | Heavy Structural Steel Fabrication & Erection Works",
    description:
      "Delivering Heavy Structural Steel Fabrication & Erection Works in Kallari Mount, Rajakal, Tamil Nadu with a commitment to quality and precision.",
    images: [
      {
        url: "/projects/project-20.webp",
        width: 1280,
        height: 960,
        alt: "INDHU ENTERPRISES • Rajakal — Heavy Structural Steel Framework Project",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "INDHU ENTERPRISES • Rajakal | Heavy Structural Steel Fabrication & Erection",
    description:
      "Heavy Structural Steel Fabrication & Erection Works based in Kallari Mount, Rajakal, Tamil Nadu, India.",
    images: ["/projects/project-20.webp"],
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

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#localbusiness`,
  name: COMPANY_INFO.name,
  description:
    "Heavy Structural Steel Fabrication & Erection Works specializing in industrial steel structures, steel framework works, and roofing & structural works.",
  url: SITE_URL,
  telephone: PHONE_DISPLAY,
  image: `${SITE_URL}/projects/project-20.webp`,
  logo: `${SITE_URL}/indhu%20enterprices%20logo.png`,
  hasMap: GOOGLE_BUSINESS_URL,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Kallari Mount, Rajakal",
    addressLocality: "Rajakal",
    addressRegion: "Tamil Nadu",
    postalCode: "635808",
    addressCountry: "IN",
  },
  areaServed: {
    "@type": "State",
    name: "Tamil Nadu",
  },
  knowsAbout: [
    "Heavy Structural Steel Fabrication",
    "Structural Steel Erection",
    "Industrial Steel Structures",
    "Steel Framework Works",
    "Roofing & Structural Works",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-white text-[#102A43]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        {children}
      </body>
    </html>
  );
}

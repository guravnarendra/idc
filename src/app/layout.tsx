import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

// ─── SEO Metadata ──────────────────────────────────────────────
export const metadata: Metadata = {
  title: "IDécorCo — Total Interior Construction Solutions | Since 1983",
  description:
    "International Decor Co. LLC (IDC) — UAE's leading interior construction specialist with 40+ years of experience. Expert services in interior fit-outs, drylining & partitioning, and suspended ceilings across Abu Dhabi & Dubai.",
  keywords: [
    "interior construction UAE",
    "fit-out contractor Abu Dhabi",
    "suspended ceilings Dubai",
    "drylining partitioning",
    "interior design construction",
    "IDécorCo",
    "IDC",
    "International Decor Co",
  ],
  authors: [{ name: "International Decor Co. LLC" }],
  openGraph: {
    title: "IDécorCo — International Decor Co. LLC (Since 1983)",
    description:
      "Commitment to bringing knowledge, experience, efficiency and resource utilization together ethically to provide quality service and solutions.",
    url: "https://idecorco.com/",
    siteName: "IDécorCo",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "IDécorCo — Total Interior Construction Solutions",
    description:
      "UAE's leading interior construction specialist with 40+ years of experience.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://idecorco.com/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        {/* Schema.org Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "International Decor Co. LLC",
              alternateName: "IDécorCo",
              url: "https://idecorco.com",
              telephone: "+971 2 626 9860",
              email: "idecorco@eim.ae",
              foundingDate: "1983",
              description:
                "UAE-based interior construction specialist with over four decades of proven experience in interior fit-outs, drylining, partitioning, and suspended ceilings.",
              address: [
                {
                  "@type": "PostalAddress",
                  streetAddress:
                    "Majed Al Tanaf Building, Building No. 13, Mezzanine Floor, MO1/MO2, Muroor Street",
                  addressLocality: "Abu Dhabi",
                  addressCountry: "AE",
                  postalCode: "2292",
                },
                {
                  "@type": "PostalAddress",
                  streetAddress:
                    "Al Manara Tower, Office 1605, Business Bay",
                  addressLocality: "Dubai",
                  addressCountry: "AE",
                  postalCode: "117219",
                },
              ],
              openingHoursSpecification: {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: [
                  "Saturday",
                  "Sunday",
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                ],
                opens: "08:00",
                closes: "17:30",
              },
              areaServed: {
                "@type": "GeoCircle",
                geoMidpoint: {
                  "@type": "GeoCoordinates",
                  latitude: 24.4539,
                  longitude: 54.3773,
                },
                geoRadius: "500000",
              },
              sameAs: ["https://idecorco.com"],
            }),
          }}
        />
      </head>
      <body className="min-h-screen antialiased" style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
        {/* Skip to content link for accessibility */}
        <a href="#home" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}

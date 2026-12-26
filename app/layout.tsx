import type { Metadata, Viewport } from "next";
import { DM_Sans, Manrope } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-dm-sans",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-manrope",
});

const siteUrl = "https://sharjeeljamal.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Sharjeel Jamal | IT Product Support Specialist",
    template: "%s | Sharjeel Jamal",
  },
  description:
    "Sharjeel Jamal is an IT Product Support Specialist in Karachi, Pakistan, with experience in enterprise IT support, product troubleshooting, field operations and technical support.",
  applicationName: "Sharjeel Jamal Portfolio",
  authors: [{ name: "Sharjeel Jamal", url: siteUrl }],
  creator: "Sharjeel Jamal",
  keywords: ["Sharjeel Jamal", "IT Product Support Specialist", "IT Product Support", "Product Support Specialist", "Enterprise IT Support", "Technical Support", "IT Support Karachi", "Field Operations Engineer", "Karachi Pakistan"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Sharjeel Jamal | IT Product Support Specialist",
    description:
      "IT Product Support Specialist in Karachi, Pakistan. Explore experience in enterprise IT support, product troubleshooting and technical operations.",
    siteName: "Sharjeel Jamal",
    locale: "en_PK",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sharjeel Jamal | IT Product Support Specialist",
    description:
      "IT Product Support Specialist in Karachi, Pakistan, with experience in enterprise IT support and product troubleshooting.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f4f3ef",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${manrope.variable}`}>
      <head>
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Person",
                  "@id": `${siteUrl}/#person`,
                  name: "Sharjeel Jamal",
                  jobTitle: "IT Product Support Specialist",
                  url: siteUrl,
                  sameAs: [
                    "https://www.linkedin.com/in/sharjeel-jamal-020a4a221/",
                    "https://www.instagram.com/sharjeel034",
                    "https://www.facebook.com/sharjeel.shah.174303",
                  ],
                  address: {
                    "@type": "PostalAddress",
                    addressLocality: "Karachi",
                    addressCountry: "PK",
                  },
                },
                {
                  "@type": "WebSite",
                  "@id": `${siteUrl}/#website`,
                  url: siteUrl,
                  name: "Sharjeel Jamal | IT Product Support Specialist",
                  description:
                    "Professional portfolio of Sharjeel Jamal, an IT Product Support Specialist covering enterprise technology, product troubleshooting and field operations.",
                  inLanguage: "en-PK",
                  publisher: { "@id": `${siteUrl}/#person` },
                },
              ],
            }),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

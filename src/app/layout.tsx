import type { Metadata } from "next";
import Script from "next/script";
import { headers } from "next/headers";
import { inter } from "./fonts";
import { config } from "@/lib/config";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(config.siteUrl),
  title: {
    default: "Shankar Adhikary | Cybersecurity",
    template: "%s | Shankar Adhikary"
  },
  description: "Portfolio of Shankar Adhikary, a cybersecurity student focused on offensive security, OSINT, open source, and software development.",
  keywords: ["Cybersecurity", "Offensive Security", "OSINT", "Dark Web Research", "DevSecOps", "Shankar Adhikary"],
  authors: [{ name: "Shankar Adhikary" }],
  creator: "Shankar Adhikary",
  openGraph: {
    title: "Shankar Adhikary | Cybersecurity",
    description: "Cybersecurity portfolio of Shankar Adhikary.",
    url: "/",
    siteName: "Shankar Adhikary",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Shankar Adhikary - Cybersecurity student",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shankar Adhikary | Cybersecurity",
    description: "Cybersecurity portfolio of Shankar Adhikary",
    images: ["/og-image.png"],
    creator: "@adhikaryxshankar",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "32x32" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Shankar Adhikary",
    jobTitle: "Cybersecurity student",
    url: config.siteUrl,
    sameAs: [
      "https://medium.com/@adhikaryshankar04",
      "https://tryhackme.com/p/Omega0504",
      "https://linkedin.com/in/adhikaryxshankar",
      config.siteUrl,
    ],
    description: "Cybersecurity student focused on offensive security, OSINT, dark web research, digital investigations, and national security.",
    image: new URL("/og-image.png", config.siteUrl).toString(),
    knowsAbout: ["Offensive Security", "OSINT", "Dark Web Research", "Digital Investigations", "DevSecOps", "Critical Infrastructure Protection", "National Security"],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <Script
          id="refresh-scroll-reset"
          src="/scroll-reset.js"
          strategy="beforeInteractive"
          nonce={nonce}
        />
        <script
          type="application/ld+json"
          nonce={nonce}
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${inter.variable} font-sans antialiased`}
        data-clarity-id={process.env.NEXT_PUBLIC_CLARITY_ID || undefined}
      >
        {process.env.NEXT_PUBLIC_CLARITY_ID && (
          <Script
            id="clarity-init"
            src="/clarity-init.js"
            strategy="afterInteractive"
            nonce={nonce}
          />
        )}
        {children}
      </body>
    </html>
  );
}

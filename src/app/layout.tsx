import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/constants";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Merostay - Find Your Perfect Stay",
    template: "%s | Merostay",
  },
  description:
    "Merostay is your trusted platform for discovering rooms, flats, and hostels. Find accommodations with transparent details and direct owner messaging.",
  keywords: [
    "accommodation",
    "rooms",
    "flats",
    "hostels",
    "property discovery",
    "rental",
    "student housing",
  ],
  authors: [{ name: "Merostay" }],
  creator: "Merostay",
  publisher: "Merostay",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Merostay",
    title: "Merostay - Find Your Perfect Stay",
    description:
      "Merostay is your trusted platform for discovering rooms, flats, and hostels with transparent details and direct chat.",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Merostay - Find Your Perfect Stay",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Merostay - Find Your Perfect Stay",
    description:
      "Merostay is your trusted platform for discovering rooms, flats, and hostels.",
    images: ["/og-image.svg"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon-16x16.svg",
    apple: "/apple-touch-icon.svg",
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#0F172A" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`} data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}

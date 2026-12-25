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
    default: "Merostay — Find your next home in Nepal",
    template: "%s | Merostay",
  },
  description:
    "Explore rooms, flats and hostels across Nepal in the Merostay Android app. Compare monthly rent, check the map and message owners directly.",
  keywords: [
    "Merostay",
    "Nepal accommodation",
    "rooms in Nepal",
    "flats in Nepal",
    "hostels in Nepal",
    "Butwal rooms",
    "rental discovery",
    "student housing Nepal",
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
    title: "Merostay — Find your next home in Nepal",
    description:
      "Explore rooms, flats and hostels across Nepal in the Merostay Android app. Compare monthly rent, check the map and message owners directly.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Merostay — Find your next home in Nepal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Merostay — Find your next home in Nepal",
    description:
      "Rooms, flats and hostels across Nepal on the Merostay Android app.",
    images: ["/og-image.png"],
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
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
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
      data-scroll-behavior="smooth"
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        {children}
      </body>
    </html>
  );
}

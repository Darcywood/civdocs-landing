import type { Metadata } from "next";
import { Inter } from "next/font/google";
import CookieNotice from "@/components/legal/CookieNotice";
import AdvertisingPixels from "@/components/marketing/AdvertisingPixels";
import SignupAttributionCapture from "@/components/marketing/SignupAttributionCapture";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.civdocs.com.au'),
  title: "CivDocs - Construction Management Software for Civil",
  description: "Pre-starts, timesheets, plant logbooks, and real-time cost tracking — all in one system. Built for civil contractors.",
  icons: {
    icon: '/favicon.ico',
    apple: '/favicon.ico',
  },
  openGraph: {
    title: "CivDocs - Construction Management Software for Civil",
    description: "Pre-starts, timesheets, plant logbooks, and real-time cost tracking — all in one system.",
    type: "website",
    siteName: "CivDocs",
    images: [
      {
        url: "https://www.civdocs.com.au/og/homepage.png",
        width: 1200,
        height: 627,
        alt: "CivDocs homepage on desktop and phone",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CivDocs - Construction Management Software for Civil",
    description: "Pre-starts, timesheets, plant logbooks, and real-time cost tracking — all in one system.",
    images: ["https://www.civdocs.com.au/og/homepage.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} font-sans antialiased`}
      >
        <AdvertisingPixels />
        <SignupAttributionCapture />
        {children}
        <CookieNotice />
      </body>
    </html>
  );
}

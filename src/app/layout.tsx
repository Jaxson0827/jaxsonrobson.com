import type { Metadata } from "next";
import { Source_Sans_3 } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getSiteUrl } from "@/lib/site";

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-sans",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Jaxson Robson",
  description:
    "Emerging operations leader focused on building systems, improving execution, and driving practical business outcomes.",
  keywords: [
    "operations",
    "process improvement",
    "business systems",
    "execution leadership",
    "workflow optimization",
    "strategy",
    "leadership",
  ],
  authors: [{ name: "Jaxson Robson", url: siteUrl }],
  creator: "Jaxson Robson",
  openGraph: {
    title: "Jaxson Robson",
    description:
      "Emerging operations leader focused on building systems, improving execution, and driving practical business outcomes.",
    url: siteUrl,
    siteName: "Jaxson Robson",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jaxson Robson",
    description:
      "Emerging operations leader focused on building systems, improving execution, and driving practical business outcomes.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={sourceSans.variable}>
      <body className="min-h-screen bg-background text-foreground antialiased font-sans">
        <Header />
        <main id="main-content" className="max-w-6xl mx-auto px-6 md:px-8" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

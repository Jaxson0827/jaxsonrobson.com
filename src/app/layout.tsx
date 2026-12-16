import type { Metadata } from "next";
import { Source_Sans_3 } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getSiteUrl } from "@/lib/site";
import { profile } from "@/content/profile";

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-sans",
});

const siteUrl = getSiteUrl();

const description = `${profile.name} — ${profile.headline}. Experience in customer engagement, sales, and team leadership. Download my resume or get in touch.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${profile.name} — ${profile.headline}`,
  description,
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  alternates: { canonical: siteUrl },
  openGraph: {
    title: profile.name,
    description,
    url: siteUrl,
    siteName: profile.name,
    type: "profile",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: profile.name,
    description,
  },
  robots: { index: true, follow: true },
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
        <main id="main-content" className="mx-auto max-w-3xl px-6" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

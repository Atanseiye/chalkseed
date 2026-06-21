import type { Metadata } from "next";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  metadataBase: new URL("https://chalkseedinitiative.org"),
  title: {
    default: "ChalkSeed Initiative | Learning Support for Underserved Children",
    template: "%s | ChalkSeed Initiative"
  },
  description:
    "ChalkSeed Initiative helps children in underserved communities access basic education, reading support, mentorship, learning materials, and safe community learning opportunities.",
  keywords: [
    "ChalkSeed Initiative",
    "education nonprofit",
    "children learning support",
    "underserved communities",
    "reading support",
    "volunteer tutoring",
    "Nigeria education"
  ],
  icons: {
    icon: "/favicon.svg"
  },
  openGraph: {
    title: "ChalkSeed Initiative",
    description:
      "Planting learning where opportunity is scarce through community education support.",
    url: "https://chalkseedinitiative.org",
    siteName: "ChalkSeed Initiative",
    images: [
      {
        url: "/images/chalkseed-hero.png",
        width: 1800,
        height: 900,
        alt: "Children learning with a volunteer mentor in a community classroom"
      }
    ],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "ChalkSeed Initiative",
    description:
      "Learning support, reading clubs, mentorship, and materials for children in underserved communities.",
    images: ["/images/chalkseed-hero.png"]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}

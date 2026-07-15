import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = "https://dealski.co.uk";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Dealski — The CRM that follows your customer",
  description:
    "Dealski is the customer-driven CRM for dealers. Every touchpoint, every silence, every buying signal — worked automatically, in the customer's own timing.",
  openGraph: {
    title: "Dealski — The CRM that follows your customer",
    description:
      "Dealski is the customer-driven CRM for dealers. Every touchpoint, every silence, every buying signal — worked automatically, in the customer's own timing.",
    url: siteUrl,
    siteName: "Dealski",
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dealski — The CRM that follows your customer",
    description:
      "Dealski is the customer-driven CRM for dealers. Every touchpoint, every silence, every buying signal — worked automatically, in the customer's own timing.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}

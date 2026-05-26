import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Influence Signature",
  description:
    "Transforme ton influence en signature digitale premium.",
  keywords: [
    "link in bio",
    "creator",
    "influence",
    "branding",
    "digital identity",
    "influence signature",
  ],

  metadataBase: new URL(
    "https://influence-signature.vercel.app",
  ),

  openGraph: {
    title: "Influence Signature",
    description:
      "Transforme ton influence en signature digitale premium.",
    siteName: "Influence Signature",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Influence Signature",
    description:
      "Transforme ton influence en signature digitale premium.",
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
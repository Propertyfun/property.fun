import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "@/config";
import "./globals.css";

const fredoka = localFont({
  src: "./fonts/fredoka.woff2",
  weight: "400 700",
  variable: "--font-fredoka",
});

export const metadata: Metadata = {
  // Next adds the base path to image URLs itself, so only the origin goes here
  metadataBase: new URL(new URL(site.url).origin),
  title: site.title,
  description: site.description,
  alternates: { canonical: site.url },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: site.title,
    locale: "en_GB",
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0044ac",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fredoka.variable}>
      <body className="bg-ground font-sans text-white">{children}</body>
    </html>
  );
}

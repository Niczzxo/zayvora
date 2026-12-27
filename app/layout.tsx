import "@/_app/styles/globals.css";
import { Inter } from "next/font/google";
import type { Metadata } from "next";

import { AppProviders } from "@/_app";
import { fetchCategoryTree } from "@/entities/category/index.server";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Zayvora | Products from top brands all in one place for you",
  description:
    "A modern full-stack eCommerce platform built with Next.js, Express, MongoDB and TypeScript.",
  openGraph: {
    title: "Zayvora | Products from top brands all in one place for you",
    description:
      "A modern full-stack eCommerce platform built with Next.js, Express, MongoDB and TypeScript.",
    url: "https://zayvora-client.vercel.app/",
    siteName: "Zayvora",
    images: [
      {
        url: "https://zayvora-client.vercel.app/og-image.webp",
        width: 1200,
        height: 630,
        alt: "Zayvora OG Image",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zayvora | Products from top brands all in one place for you",
    description: "A modern full-stack eCommerce platform.",
    images: ["https://zayvora-client.vercel.app/og-image.webp"],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const result = await fetchCategoryTree();

  // Graceful fallback: site must render even if API server is unavailable
  // (e.g. placeholder NEXT_PUBLIC_SERVER during first deploy).
  const categoryTree =
    result && !("isError" in result) ? result.categoryTree ?? [] : [];

  return (
    <html lang="en">
      <body
        className={`${inter.className} ${inter.variable}`}
        suppressHydrationWarning
      >
        <AppProviders categoryTree={categoryTree}>
          {children}
        </AppProviders>
      </body>
    </html>
  );
}

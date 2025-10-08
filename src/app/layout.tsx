import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: 'swap',
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Serenity Cove Resort | Luxury Boutique Hotel | Where Luxury Meets Tranquility",
  description: "Experience unparalleled luxury at Serenity Cove Resort. A boutique hotel offering world-class amenities, stunning ocean views, and exceptional service where luxury meets tranquility.",
  keywords: "luxury hotel, boutique resort, ocean view, spa, fine dining, serenity cove",
  openGraph: {
    title: "Serenity Cove Resort - Where Luxury Meets Tranquility",
    description: "Experience unparalleled luxury at our boutique resort with stunning ocean views and world-class amenities.",
    type: "website",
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
        className={`${playfair.variable} ${inter.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

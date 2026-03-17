import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const poppins = Poppins({
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700"],
  variable: "--font-heading",
});

export const metadata: Metadata = {
  title: "Cleancare Dry Cleaners | Premium Laundry & Dry Cleaning in Kaura, Abuja",
  description:
    "Professional dry cleaning, laundry, pickup, delivery, and express garment care for homes and offices in Prince and Princess Estate, Kaura, Abuja.",
  keywords: [
    "dry cleaners Abuja",
    "laundry service Kaura Abuja",
    "dry cleaning Prince and Princess Estate",
    "pickup laundry Abuja",
    "aso-ebi dry cleaning Abuja",
  ],
  openGraph: {
    title: "Cleancare Dry Cleaners",
    description:
      "Premium garment care, pickup convenience, and professional dry cleaning service in Kaura, Abuja.",
    type: "website",
    locale: "en_NG",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${poppins.variable} font-sans text-slate-900`}>
        {children}
      </body>
    </html>
  );
}

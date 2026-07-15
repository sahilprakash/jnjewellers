import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://jnjewellers.com"),
  title: {
    default: "JN Jewellers | Gold, Diamond & Silver Jewellery Online",
    template: "%s | JN Jewellers",
  },
  description:
    "Shop certified gold, diamond, platinum and silver jewellery at JN Jewellers. Free insured shipping, BIS hallmark, easy exchange. Rings, necklaces, earrings, mangalsutra & more.",
  keywords: [
    "jewellery online",
    "gold jewellery",
    "diamond rings",
    "JN Jewellers",
    "jnjewellers",
    "mangalsutra",
    "BIS hallmarked",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://jnjewellers.com",
    siteName: "JN Jewellers",
    title: "JN Jewellers | Gold, Diamond & Silver Jewellery Online",
    description:
      "India's trusted online jewellery store. Certified pieces, marketplace-easy shopping.",
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "https://jnjewellers.com" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} h-full antialiased`}
    >
      <body id="top" className="flex min-h-full flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

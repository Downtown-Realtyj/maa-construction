import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import { SiteHeader } from '../components/Navbar';
import { SiteFooter } from '../components/Footer';

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Maa Construction",
  description: "Maa Construction, based in Patna, delivers civil construction, roads and bridges, power and electrical infrastructure, and skilled and unskilled manpower supply.",
   keywords: [
    'Maa Construction',
    'Maa Construction Patna',

    'construction company in Patna',
    'infrastructure company in Patna',
    'construction company in Bihar',
    'infrastructure development company in Bihar',
    'civil contractor in Patna',

    'civil construction company',
    'civil engineering contractor',
    'building construction contractor',
    'road construction company in Bihar',
    'bridge construction contractor',

    'power infrastructure contractor',
    'power generation infrastructure',
    'transmission line contractor',
    'electrical substation construction',
    'electrical infrastructure contractor',

    'manpower supply company in Patna',
    'manpower supply in Bihar',
    'skilled manpower supplier',
    'unskilled manpower supplier',
    'construction manpower services',
  ],
  openGraph: {
    title: "Maa Construction - Infrastructure built with purpose",
    description: "Looking for property in Patna, Bihar? Explore verified residential plots, commercial spaces, and luxury 2BHK/3BHK flats across Bihar & Delhi NCR. Best real estate services.",
    url: "https://maaconstruction.net",
    siteName: "Maa Construction",
    images: [ 
      {
        url: "https://maaconstruction.net/og-image.png",
        width: 1200,
        height: 630,
        alt: "Maa Construction - Infrastructure built with purpose"
      }
    ],
    locale: "en",
    type: "website"
  },
  icons: {
    icon: [
      {
        rel: "icon",
        type: "image/x-icon",
        url: "/favicon.ico",
      }
    ]
  },
  alternates: {
    canonical: 'https://maaconstruction.net',
  },
};


export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased font-sans`}
    >
      <body className="min-h-full flex flex-col">
        <SiteHeader />
        <main className="w-full min-h-screen">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}

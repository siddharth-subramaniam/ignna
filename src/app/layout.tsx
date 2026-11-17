import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import SmoothScroll from '@/components/SmoothScroll';
import './globals.css';

const cormorant = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: '--font-jakarta',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://ignna.in'),
  title: 'IGNNA | Cocktail Bar & Rooftop Restaurant · Nungambakkam, Chennai',
  description:
    'Terracotta Walls. Draped Skies. Crafted Pours. Experience artisanal mixology and Moroccan-Mediterranean dining on Sterling Road, Nungambakkam, Chennai.',
  keywords: [
    'IGNNA',
    'IGNNA Chennai',
    'Cocktail Bar Chennai',
    'Rooftop Restaurant Nungambakkam',
    'Sterling Road Chennai',
    'Artisanal Mixology Chennai',
    'Terracotta Rooftop Bar',
  ],
  openGraph: {
    title: 'IGNNA Cocktail Bar & Rooftop Restaurant',
    description: 'Terracotta Walls. Draped Skies. Crafted Pours. Sterling Road, Nungambakkam, Chennai.',
    url: 'https://ignna.in',
    siteName: 'IGNNA',
    images: [
      {
        url: '/images/hero-rooftop.jpg',
        width: 1790,
        height: 1060,
        alt: 'IGNNA Rooftop Bar & Lounge',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${cormorant.variable} ${plusJakarta.variable} font-sans bg-[#120E0C] text-[#F4EFE6] antialiased selection:bg-[#C96D4B]/30 selection:text-[#F4EFE6]`}
      >
        <div className="film-grain" aria-hidden="true" />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}

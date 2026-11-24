import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: "THE CYBER INDIA — India's Cyber Intelligence Platform",
  description: 'LEARN • INVESTIGATE • PROTECT. Sovereign cyber intelligence, Call Detail Record (CDR) analysis, IPDR session forensics, OSINT reconnaissance, and lawful digital investigation platform. Founded by Hariom Singh.',
  keywords: [
    'The Cyber India',
    'Cyber Intelligence Platform',
    'CDR Analyzer',
    'IPDR Analyzer',
    'OSINT India',
    'Digital Forensics',
    'Cybercrime Investigation',
    'Hariom Singh',
    'Cyber Cell Support',
  ],
  authors: [{ name: 'Hariom Singh', url: 'https://thecyberindia.me' }],
  creator: 'Hariom Singh',
  publisher: 'The Cyber India',
  metadataBase: new URL('https://thecyberindia.me'),
  openGraph: {
    title: "THE CYBER INDIA — India's Cyber Intelligence Platform",
    description: 'Autonomous cyber intelligence, telecom CDR/IPDR forensics, and defense engineering. Founded by Hariom Singh.',
    url: 'https://thecyberindia.me',
    siteName: 'The Cyber India',
    images: [
      {
        url: '/media/cyber_warrior_poster.jpg',
        width: 1280,
        height: 720,
        alt: 'The Cyber India — Anonymous Cyber Warrior',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "THE CYBER INDIA — India's Cyber Intelligence Platform",
    description: 'LEARN • INVESTIGATE • PROTECT. Telecom forensics, OSINT, and digital investigation.',
    images: ['/media/cyber_warrior_poster.jpg'],
    creator: '@thecyberindia',
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export const viewport: Viewport = {
  themeColor: '#020408',
  width: 'device-width',
  initialScale: 1,
};

import Providers from '@/components/Providers';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body suppressHydrationWarning className="bg-[#07111F] text-[#F1F5F9] antialiased selection:bg-[#38BDF8]/30 selection:text-white">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

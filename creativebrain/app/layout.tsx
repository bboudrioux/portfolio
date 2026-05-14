import type { Metadata } from 'next';
import { Syne, Inter, JetBrains_Mono } from 'next/font/google';
import { AppProvider } from '@/context/AppContext';
import './globals.css';

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'CreativeBrain — Brian Boudrioux · Ingénieur DevOps',
  description: 'Ingénieur DevOps freelance depuis Paris. Kubernetes, AWS, Terraform, React, Next.js.',
  openGraph: {
    title: 'CreativeBrain — Brian Boudrioux',
    description: 'Infrastructure DevOps, Cloud et développement fullstack.',
    url: 'https://creativebrain.fr',
    siteName: 'CreativeBrain',
    locale: 'fr_FR',
    type: 'website',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CreativeBrain — Brian Boudrioux',
    description: 'Ingénieur DevOps & développeur fullstack. Kubernetes, AWS, Next.js.',
    images: ['/og-image.jpg'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${syne.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
      <body>
        <AppProvider>
          {children}
        </AppProvider>
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import './globals.css';
import { Inter } from 'next/font/google';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { LanguageProvider } from '@/components/LanguageProvider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'AICA — Central Asian Association for Artificial Intelligence',
    template: '%s | AICA'
  },
  description:
    'AICA is the regional institute for responsible AI research, talent development, and cross-border collaboration.',
  openGraph: {
    title: 'AICA — Central Asian Association for Artificial Intelligence',
    description:
      'Advancing AI research, residency, and ecosystem development across Central Asia.',
    type: 'website'
  },
  metadataBase: new URL('https://aica.uz')
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <LanguageProvider>
          <a href="#main" className="skip-link">
            Skip to content
          </a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import { Inter, Cinzel } from 'next/font/google';
import './globals.css'; // Global styles
import { LanguageProvider } from '@/localization/LanguageContext';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-serif',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Bangladesh Gold | Gold Testing & Hallmark Verification Center',
  description: 'Trusted Gold Testing & Hallmark Verification Center in Narayanganj, Bangladesh, utilizing advanced XRF spectrometry for precise, non-destructive precious metal analysis.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn" className={`${inter.variable} ${cinzel.variable}`}>
      <body suppressHydrationWarning className="bg-[#0A0A0A] text-gray-100 font-sans min-h-screen">
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}

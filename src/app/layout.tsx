import type { Metadata } from 'next';
import { JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import { SmoothScroll } from '@/components/providers/SmoothScroll';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  variable: '--font-plus-jakarta',
  subsets: ['latin'],
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Farhan Zaman Aurko | Software Developer',
    template: '%s | Farhan Zaman Aurko',
  },
  description:
    'Computer Science and Engineering undergraduate at GSTU, Bangladesh. Interested in systems programming, backend engineering, Linux, and cybersecurity fundamentals.',
  openGraph: {
    title: 'Farhan Zaman Aurko | Software Developer',
    description:
      'Computer Science and Engineering undergraduate interested in systems programming, backend engineering, and foundational software.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary',
    title: 'Farhan Zaman Aurko | Software Developer',
    description:
      'Computer Science and Engineering undergraduate interested in systems programming, backend engineering, and foundational software.',
  },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--bg)] text-[var(--fg)]">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}

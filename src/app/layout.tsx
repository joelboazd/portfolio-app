import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Joel Boaz D | Web WordPress Developer',
  description:
    'Portfolio of Joel Boaz D — Web WordPress Developer with 4 years of experience in WordPress development, basic & on-page SEO, frontend engineering, and cross-platform apps.',
  openGraph: {
    title: 'Joel Boaz D | Web WordPress Developer',
    description:
      '4 years of experience across WordPress development, basic & on-page SEO, frontend engineering, and cross-platform mobile apps.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#0b0f17',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased selection:bg-sky-400/30 selection:text-sky-100">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-0 focus:top-0 focus:z-[2000] focus:rounded-br-xl focus:bg-sky-400 focus:px-5 focus:py-2.5 focus:font-bold focus:text-slate-950"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}

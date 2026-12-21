import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, Fraunces, Space_Grotesk } from 'next/font/google';
import './globals.css';

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-bricolage',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-fraunces',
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
  themeColor: '#0C0F17',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolageGrotesque.variable} ${spaceGrotesk.variable} ${fraunces.variable}`}
    >
      <body className="antialiased selection:bg-accent/30 selection:text-text-primary">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-0 focus:top-0 focus:z-2000 focus:rounded-br-xl focus:bg-accent focus:px-5 focus:py-2.5 focus:font-bold focus:text-bg-primary"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}

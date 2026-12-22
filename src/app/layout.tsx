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
  metadataBase: new URL('https://joelboazd.github.io/portfolio-app/'),
  title: 'Joel Boaz D | Web WordPress Website Developer & SEO',
  description:
    'Portfolio of Joel Boaz D — Web WordPress Website Developer & SEO specialist in Kannur, Kerala with 4 years of experience in WordPress development, basic & on-page SEO, React, Next.js, and Flutter apps.',
  keywords: [
    'Web WordPress Website Developer',
    'Web WordPress Website Developer / SEO',
    'WordPress Website Developer SEO',
    'Joel Boaz D',
    'WordPress Developer Kannur',
    'WordPress Developer Kerala',
    'WordPress SEO Specialist',
    'On-Page SEO Setup',
    'Elementor Developer',
    'React Next.js Developer',
    'Flutter Developer India',
    'Freelance WordPress Developer',
  ],
  authors: [{ name: 'Joel Boaz D', url: 'https://joelboazd.github.io/portfolio-app/' }],
  creator: 'Joel Boaz D',
  publisher: 'Joel Boaz D',
  alternates: {
    canonical: './',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  openGraph: {
    title: 'Joel Boaz D | Web WordPress Website Developer & SEO',
    description:
      'Web WordPress Website Developer / SEO with 4 years of experience across WordPress development, basic & on-page SEO, React/Next.js frontend engineering, and Flutter apps.',
    url: 'https://joelboazd.github.io/portfolio-app/',
    siteName: 'Joel Boaz D — Web WordPress Website Developer & SEO',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: 'og-image.png',
        width: 1200,
        height: 630,
        alt: 'Joel Boaz D — Web WordPress Website Developer / SEO Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Joel Boaz D | Web WordPress Website Developer & SEO',
    description:
      'Web WordPress Website Developer / SEO with 4 years of experience in WordPress, basic & on-page SEO, React, Next.js, and Flutter apps.',
    images: ['og-image.png'],
  },
};

export const viewport: Viewport = {
  themeColor: '#0C0F17',
};

const themeInitScript = `(function(){try{var k='portfolio-palette';var t=localStorage.getItem(k);var ok=['blue','emerald','violet','amber','light'];if(t&&ok.indexOf(t)!==-1){document.documentElement.setAttribute('data-theme',t);}var colors={blue:'#0C0F17',emerald:'#08110E',violet:'#0D0B16',amber:'#110E0A',light:'#F8FAFC'};var m=document.querySelector('meta[name="theme-color"]');if(m&&colors[t]){m.setAttribute('content',colors[t]);}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${bricolageGrotesque.variable} ${spaceGrotesk.variable} ${fraunces.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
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

import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/react';
import './globals.css';
import { dmMono, timelessSans, timelessSerif } from '@/app/fonts';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { siteConfig } from '@/data/site';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: siteConfig.seoTitle,
    template: `%s | ${siteConfig.fullName}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.seoTitle,
  authors: [{ name: siteConfig.fullName, url: siteConfig.siteUrl }],
  creator: siteConfig.fullName,
  keywords: [
    'Systems Developer',
    'Full-Stack Developer',
    'T-SQL',
    'VB.NET',
    'SQL Server',
    'TypeScript',
    'Next.js',
    'React',
    'Test Automation',
    'Financial Reporting Systems',
  ],
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/toucan.png', type: 'image/png' },
    ],
    shortcut: '/icon.svg',
    apple: '/toucan.png',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.siteUrl,
    title: siteConfig.seoTitle,
    description: siteConfig.description,
    siteName: siteConfig.seoTitle,
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.seoTitle,
    description: siteConfig.description,
    creator: siteConfig.twitterHandle,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${timelessSans.variable} ${timelessSerif.variable} ${dmMono.variable}`}
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var m=window.matchMedia('(prefers-color-scheme: dark)');var s=localStorage.getItem('color-scheme');var d=s?s==='dark':m.matches;if(d){document.documentElement.classList.add('dark');}else{document.documentElement.classList.remove('dark');}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col bg-negative text-positive antialiased selection:bg-positive selection:text-negative transition-colors">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-positive focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-negative"
        >
          {siteConfig.skipLinkLabel}
        </a>
        <Header />
        <main
          id="content"
          tabIndex={-1}
          className="mx-auto w-full max-w-7xl flex-1 border-x border-prism-border focus:outline-none"
        >
          {children}
        </main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}

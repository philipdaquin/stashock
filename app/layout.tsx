import './globals.css';
import type { Metadata, Viewport } from 'next';
import { Manrope } from 'next/font/google';
import { SWRConfig } from 'swr';
import { getFirebaseSession } from '@/lib/auth/session-firebase';

const manrope = Manrope({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'Your SaaS - Build Faster, Scale Better',
    template: '%s | Your SaaS',
  },
  description: 'Launch your SaaS product in record time with our comprehensive boilerplate. Built with Next.js, Firebase Auth, Stripe, Resend, and Drizzle ORM.',
  keywords: [
    'SaaS',
    'Next.js',
    'React',
    'Firebase',
    'Stripe',
    'Drizzle ORM',
    'PostgreSQL',
    'Resend',
    'Boilerplate',
    'Starter',
  ],
  authors: [{ name: 'Your Name' }],
  creator: 'Your Company',
  publisher: 'Your Company',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: process.env.BASE_URL || 'https://your-saas.com',
    siteName: 'Your SaaS',
    title: 'Your SaaS - Build Faster, Scale Better',
    description: 'Launch your SaaS product in record time with our comprehensive boilerplate.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Your SaaS',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Your SaaS - Build Faster, Scale Better',
    description: 'Launch your SaaS product in record time with our comprehensive boilerplate.',
    images: ['/og-image.png'],
    creator: '@yourhandle',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'google-site-verification-code',
  },
};

export const viewport: Viewport = {
  maximumScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a172a' },
  ],
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Get session for potential user-specific rendering
  const session = await getFirebaseSession();

  return (
    <html
      lang="en"
      className={`bg-white dark:bg-gray-950 text-black dark:text-white ${manrope.className}`}
    >
      <body className="min-h-[100dvh] bg-gray-50">
        <SWRConfig
          value={{
            fallback: {
              '/api/auth/session': session || {},
            },
          }}
        >
          {children}
        </SWRConfig>
      </body>
    </html>
  );
}

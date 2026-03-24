import './globals.css';
import type { Metadata, Viewport } from 'next';
import { SWRConfig } from 'swr';
import { getFirebaseSession } from '@/lib/auth/session-firebase';

const siteUrl = process.env.BASE_URL || 'http://localhost:3000';

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'LaunchKit',
  url: siteUrl,
  logo: `${siteUrl}/og-image.png`,
  sameAs: [
    'https://twitter.com/launchkit',
    'https://github.com/philipdaquin/launchkit',
  ],
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'LaunchKit',
  url: siteUrl,
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${siteUrl}/?q={search_term_string}`,
    },
    'query-input': 'required name=search_term_string',
  },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: "What's included in the free plan?",
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The free plan includes everything you need to start: up to 1,000 users, basic analytics, community support, and standard deployment. No credit card required.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I customize the code?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Absolutely! The entire codebase is yours. Modify anything you want - the theming, features, integrations, or workflow. It\'s your project.',
      },
    },
    {
      '@type': 'Question',
      name: 'How does deployment work?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'One-click deployment to Vercel is included. Just connect your GitHub repository and we\'ll handle the rest. Custom deployments also supported.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is this production-ready?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes! LaunchKit is used by thousands of production applications. It includes TypeScript, error handling, testing setup, and follows best practices.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you offer refunds?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, we offer a 30-day money-back guarantee. If you\'re not satisfied, contact us for a full refund - no questions asked.',
      },
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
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
    url: siteUrl,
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
      className="bg-white dark:bg-gray-950 text-black dark:text-white"
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </head>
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

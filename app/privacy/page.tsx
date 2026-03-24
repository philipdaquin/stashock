import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Learn how LaunchKit collects, uses, and protects your personal information. Our commitment to your privacy and data security.',
  alternates: {
    canonical: '/privacy',
  },
};

export default function PrivacyPage() {
  return (
    <main className="min-h-[100dvh] bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-200">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-orange-500">
          Privacy Policy
        </p>
        <h1 className="mt-3 text-4xl font-semibold text-gray-900">Starter privacy policy</h1>
        <p className="mt-4 text-sm leading-7 text-gray-600">
          This placeholder exists so the scaffold includes the legal surface
          most SaaS apps need before launch. Replace this copy with reviewed
          legal language before going live.
        </p>

        <div className="mt-8 space-y-8 text-sm leading-7 text-gray-600">
          <section>
            <h2 className="text-lg font-semibold text-gray-900">What we collect</h2>
            <p className="mt-2">
              Account details, billing metadata, authentication events, and the
              minimum product usage information needed to operate the service.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-gray-900">Why we collect it</h2>
            <p className="mt-2">
              To provide your service, secure accounts, process payments, and
              improve the product over time.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-gray-900">How to customize this</h2>
            <p className="mt-2">
              Update this page once you know your data processors, retention
              policy, sub-processors, and regional compliance requirements.
            </p>
          </section>
        </div>

        <div className="mt-10">
          <Link href="/" className="text-sm font-medium text-orange-600 hover:text-orange-500">
            Return to home
          </Link>
        </div>
      </div>
    </main>
  );
}

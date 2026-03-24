import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Read the terms and conditions for using LaunchKit. Understand your rights, our obligations, and the guidelines for using our SaaS boilerplate.',
  alternates: {
    canonical: '/terms',
  },
};

export default function TermsPage() {
  return (
    <main className="min-h-[100dvh] bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-200">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-orange-500">
          Terms of Service
        </p>
        <h1 className="mt-3 text-4xl font-semibold text-gray-900">Starter terms page</h1>
        <p className="mt-4 text-sm leading-7 text-gray-600">
          This is a scaffold page for your future terms. It gives the starter a
          complete legal footprint while making it obvious that real legal copy
          still needs to be added before launch.
        </p>

        <div className="mt-8 space-y-8 text-sm leading-7 text-gray-600">
          <section>
            <h2 className="text-lg font-semibold text-gray-900">Use of service</h2>
            <p className="mt-2">
              Users may access the application subject to your acceptable use,
              billing, and account security rules.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-gray-900">Billing and subscriptions</h2>
            <p className="mt-2">
              Paid access, renewals, upgrades, and cancellations should reflect
              the Stripe logic configured in your product.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-gray-900">Liability and changes</h2>
            <p className="mt-2">
              Add the limits, warranties, governing law, and notice terms your
              business requires once you are ready for production.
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

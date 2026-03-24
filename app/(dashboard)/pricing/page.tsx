import { checkoutAction } from '@/lib/payments/actions';
import { Check } from 'lucide-react';
import { getStripePrices, getStripeProducts } from '@/lib/payments/stripe';
import { SubmitButton } from './submit-button';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Simple, transparent pricing for LaunchKit. Start free, upgrade when you\'re ready. No hidden fees, cancel anytime.',
  alternates: {
    canonical: '/pricing',
  },
};

const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'LaunchKit',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  offers: [
    {
      '@type': 'Offer',
      name: 'Base',
      price: '8',
      priceCurrency: 'USD',
      priceValidUntil: '2026-12-31',
      url: '/pricing',
    },
    {
      '@type': 'Offer',
      name: 'Plus',
      price: '12',
      priceCurrency: 'USD',
      priceValidUntil: '2026-12-31',
      url: '/pricing',
    },
  ],
  description: 'Production-ready SaaS boilerplate with authentication, payments, and dashboard.',
};

// Prices are fresh for one hour max
export const revalidate = 3600;

export default async function PricingPage() {
  const isStripeConfigured = Boolean(process.env.STRIPE_SECRET_KEY);
  const [prices, products] = await Promise.all([getStripePrices(), getStripeProducts()]);

  const basePlan = products.find((product) => product.name === 'Base');
  const plusPlan = products.find((product) => product.name === 'Plus');

  const basePrice = prices.find((price) => price.productId === basePlan?.id);
  const plusPrice = prices.find((price) => price.productId === plusPlan?.id);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <div className="mx-auto mb-10 max-w-2xl text-center">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-orange-500">
          Pricing
        </p>
        <h1 className="mt-3 text-4xl font-semibold text-gray-900">
          Simple plans for a simple SaaS starter
        </h1>
        <p className="mt-3 text-base text-gray-600">
          These cards are intentionally lightweight so you can swap real
          products, usage tiers, or annual plans in without redesigning the
          whole billing UI.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
        <PricingCard
          name={basePlan?.name || 'Base'}
          price={basePrice?.unitAmount || 800}
          interval={basePrice?.interval || 'month'}
          trialDays={basePrice?.trialPeriodDays || 7}
          features={[
            'Unlimited Usage',
            'Unlimited Workspace Members',
            'Email Support',
          ]}
          priceId={basePrice?.id}
          disabled={!isStripeConfigured || !basePrice?.id}
        />
        <PricingCard
          name={plusPlan?.name || 'Plus'}
          price={plusPrice?.unitAmount || 1200}
          interval={plusPrice?.interval || 'month'}
          trialDays={plusPrice?.trialPeriodDays || 7}
          features={[
            'Everything in Base, and:',
            'Early Access to New Features',
            '24/7 Support + Slack Access',
          ]}
          priceId={plusPrice?.id}
          disabled={!isStripeConfigured || !plusPrice?.id}
        />
      </div>
      {!isStripeConfigured && (
        <p className="mx-auto mt-8 max-w-xl text-center text-sm text-gray-500">
          Stripe keys are not configured yet, so checkout is disabled. The page
          still renders as part of the scaffold and is safe to customize before
          wiring live billing.
        </p>
      )}
    </main>
  );
}

function PricingCard({
  name,
  price,
  interval,
  trialDays,
  features,
  priceId,
  disabled = false,
}: {
  name: string;
  price: number;
  interval: string;
  trialDays: number;
  features: string[];
  priceId?: string;
  disabled?: boolean;
}) {
  return (
    <div className="pt-6">
      <h2 className="text-2xl font-medium text-gray-900 mb-2">{name}</h2>
      <p className="text-sm text-gray-600 mb-4">
        with {trialDays} day free trial
      </p>
      <p className="text-4xl font-medium text-gray-900 mb-6">
        ${price / 100}{' '}
        <span className="text-xl font-normal text-gray-600">
          per user / {interval}
        </span>
      </p>
      <ul className="space-y-4 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start">
            <Check className="h-5 w-5 text-orange-500 mr-2 mt-0.5 flex-shrink-0" />
            <span className="text-gray-700">{feature}</span>
          </li>
        ))}
      </ul>
      <form action={checkoutAction}>
        <input type="hidden" name="priceId" value={priceId} />
        <SubmitButton disabled={disabled} />
      </form>
    </div>
  );
}

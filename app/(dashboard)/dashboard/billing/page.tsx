'use client';

import Link from 'next/link';
import { useState } from 'react';
import useSWR from 'swr';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CreditCard, CheckCircle2, Loader2, Sparkles, Receipt, ArrowRight } from 'lucide-react';
import { customerPortalAction } from '@/lib/payments/actions';
import { Team } from '@/lib/db/schema';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

const billingFeatures = [
  'Stripe checkout starter wired into the scaffold',
  'Portal handoff for self-serve plan changes',
  'Clear upgrade surface for future entitlement logic'
];

export default function BillingPage() {
  const { data: billing } = useSWR<Team>('/api/team', fetcher);
  const [isPortalPending, setIsPortalPending] = useState(false);

  const statusLabel =
    billing?.subscriptionStatus === 'active'
      ? 'Active subscription'
      : billing?.subscriptionStatus === 'trialing'
      ? 'Trial in progress'
      : 'No paid plan yet';

  return (
    <section className="flex-1 p-4 lg:p-8">
      <div className="mb-8 max-w-3xl">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-orange-500">
          Billing
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-gray-900">
          Subscription UI that feels ready on day one
        </h1>
        <p className="mt-3 text-base text-gray-600">
          Keep billing simple in the starter: current plan, upgrade path,
          customer portal access, and room to grow into invoices, usage, or
          entitlements later.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card className="border-gray-200">
          <CardHeader>
            <div className="flex items-center gap-3">
              <CreditCard className="h-10 w-10 rounded-2xl bg-orange-50 p-2 text-orange-600" />
              <div>
                <CardTitle>{billing?.planName || 'Free'} plan</CardTitle>
                <CardDescription>{statusLabel}</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="rounded-2xl border border-gray-200 bg-gray-50 p-4">
              <p className="text-sm font-medium text-gray-900">Starter billing checklist</p>
              <ul className="mt-4 space-y-3">
                {billingFeatures.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-gray-600">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-3">
              {billing?.stripeCustomerId ? (
                <form action={customerPortalAction} onSubmit={() => setIsPortalPending(true)}>
                  <Button type="submit" variant="outline" disabled={isPortalPending}>
                    {isPortalPending ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Opening portal...
                      </>
                    ) : (
                      <>
                        <Receipt className="mr-2 h-4 w-4" />
                        Manage billing
                      </>
                    )}
                  </Button>
                </form>
              ) : (
                <Button asChild className="bg-orange-500 text-white hover:bg-orange-600">
                  <Link href="/pricing">
                    Upgrade plan
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              )}

              <Button asChild variant="ghost">
                <Link href="/pricing">View pricing</Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="border-gray-200">
          <CardHeader>
            <div className="flex items-center gap-3">
              <Sparkles className="h-10 w-10 rounded-2xl bg-orange-50 p-2 text-orange-600" />
              <div>
                <CardTitle>What to add next</CardTitle>
                <CardDescription>Good defaults for a basic SaaS build</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-gray-600">
            <p>Add invoice history once you have real customers.</p>
            <p>Gate premium features from `subscriptionStatus` and `planName`.</p>
            <p>Introduce metering only when your product actually needs usage billing.</p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

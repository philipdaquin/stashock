import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { CheckCircle2, ArrowRight, CreditCard } from 'lucide-react';
import { syncCheckoutSession } from '@/lib/payments/checkout';

export default async function BillingSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const params = await searchParams;
  const sessionId = params.session_id;

  if (!sessionId) {
    redirect('/billing/cancel');
  }

  let result: Awaited<ReturnType<typeof syncCheckoutSession>> | null = null;

  try {
    result = await syncCheckoutSession(sessionId);
  } catch (error) {
    console.error('Unable to finalize billing success page:', error);
    redirect('/billing/cancel');
  }

  return (
    <main className="min-h-[100dvh] bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl">
        <Card className="border-gray-200">
          <CardHeader className="text-center">
            <CheckCircle2 className="mx-auto h-14 w-14 text-green-600" />
            <CardTitle className="mt-4 text-3xl">Billing updated successfully</CardTitle>
            <CardDescription className="text-base">
              Your subscription is now connected to the starter and ready for
              plan-based feature work.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="rounded-2xl border border-gray-200 bg-gray-50 p-4">
              <div className="flex items-center gap-3">
                <CreditCard className="h-5 w-5 text-orange-500" />
                <div>
                  <p className="font-medium text-gray-900">{result?.planName || 'Plan activated'}</p>
                  <p className="text-sm text-gray-600">
                    Status: {result?.subscriptionStatus || 'active'}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild className="bg-orange-500 text-white hover:bg-orange-600">
                <Link href="/dashboard/billing">
                  Go to billing
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/dashboard">Return to dashboard</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

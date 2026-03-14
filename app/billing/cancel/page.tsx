import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { AlertCircle, CreditCard } from 'lucide-react';

export default function BillingCancelPage() {
  return (
    <main className="min-h-[100dvh] bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl">
        <Card className="border-gray-200">
          <CardHeader className="text-center">
            <AlertCircle className="mx-auto h-14 w-14 text-amber-500" />
            <CardTitle className="mt-4 text-3xl">Checkout was canceled</CardTitle>
            <CardDescription className="text-base">
              No worries. Your starter stays on the current plan until you are
              ready to try checkout again.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="rounded-2xl border border-gray-200 bg-gray-50 p-4 text-sm leading-6 text-gray-600">
              This page is useful in a real SaaS starter because it gives you a
              clean place for win-back copy, FAQs, alternate plans, or support
              contact without dumping users back into pricing abruptly.
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild className="bg-orange-500 text-white hover:bg-orange-600">
                <Link href="/pricing">
                  <CreditCard className="mr-2 h-4 w-4" />
                  Return to pricing
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/dashboard/billing">Go to billing</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

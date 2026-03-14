'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Loader2, MailCheck, AlertCircle } from 'lucide-react';
import { verifyEmailActionCode } from '@/lib/auth/firebase-client';

export default function VerifyEmailPage() {
  const searchParams = useSearchParams();
  const code = useMemo(
    () => searchParams.get('oobCode') || searchParams.get('token'),
    [searchParams]
  );

  const [status, setStatus] = useState<'loading' | 'success' | 'error' | 'idle'>(
    code ? 'loading' : 'idle'
  );
  const [error, setError] = useState('');

  useEffect(() => {
    if (!code) {
      return;
    }

    let active = true;
    const actionCode = code;

    async function verify() {
      try {
        await verifyEmailActionCode(actionCode);
        if (active) {
          setStatus('success');
        }
      } catch (err: any) {
        if (active) {
          setStatus('error');
          setError(err.message || 'This verification link is invalid or has expired.');
        }
      }
    }

    verify();

    return () => {
      active = false;
    };
  }, [code]);

  return (
    <div className="min-h-[100dvh] bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-md rounded-2xl bg-white p-8 text-center shadow-sm ring-1 ring-gray-200">
        {status === 'loading' && (
          <>
            <Loader2 className="mx-auto h-12 w-12 animate-spin text-orange-500" />
            <h1 className="mt-4 text-2xl font-semibold text-gray-900">Verifying your email</h1>
            <p className="mt-2 text-sm leading-6 text-gray-600">
              Hold tight while we confirm your address.
            </p>
          </>
        )}

        {status === 'success' && (
          <>
            <CheckCircle2 className="mx-auto h-12 w-12 text-green-600" />
            <h1 className="mt-4 text-2xl font-semibold text-gray-900">Email verified</h1>
            <p className="mt-2 text-sm leading-6 text-gray-600">
              Your email has been confirmed successfully. You can head back into
              the product and continue onboarding.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <Button asChild className="bg-orange-500 text-white hover:bg-orange-600">
                <Link href="/dashboard">Go to dashboard</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/onboarding">Open onboarding</Link>
              </Button>
            </div>
          </>
        )}

        {status === 'error' && (
          <>
            <AlertCircle className="mx-auto h-12 w-12 text-red-500" />
            <h1 className="mt-4 text-2xl font-semibold text-gray-900">Verification failed</h1>
            <p className="mt-2 text-sm leading-6 text-gray-600">{error}</p>
            <div className="mt-6">
              <Button asChild variant="outline" className="w-full">
                <Link href="/sign-in">Return to sign in</Link>
              </Button>
            </div>
          </>
        )}

        {status === 'idle' && (
          <>
            <MailCheck className="mx-auto h-12 w-12 text-orange-500" />
            <h1 className="mt-4 text-2xl font-semibold text-gray-900">Verify your email</h1>
            <p className="mt-2 text-sm leading-6 text-gray-600">
              This page is ready for Firebase or custom email verification links.
              Open it from a verification email to complete the flow.
            </p>
            <div className="mt-6">
              <Button asChild className="w-full bg-orange-500 text-white hover:bg-orange-600">
                <Link href="/dashboard/security">Review security settings</Link>
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

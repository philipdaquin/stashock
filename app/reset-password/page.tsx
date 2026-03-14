'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Loader2,
  ArrowLeft,
  Lock,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import {
  completePasswordReset,
  validatePasswordResetCode
} from '@/lib/auth/firebase-client';

export default function ResetPasswordPage() {
  const searchParams = useSearchParams();
  const code = useMemo(
    () => searchParams.get('oobCode') || searchParams.get('token'),
    [searchParams]
  );

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function validate() {
      if (!code) {
        setError('This password reset link is missing a valid reset code.');
        setLoading(false);
        return;
      }

      try {
        const resolvedEmail = await validatePasswordResetCode(code);
        if (active) {
          setEmail(resolvedEmail);
        }
      } catch (err: any) {
        if (active) {
          setError(err.message || 'This password reset link is invalid or has expired.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    validate();
    return () => {
      active = false;
    };
  }, [code]);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!code) return;

    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    try {
      setSubmitting(true);
      setError('');
      await completePasswordReset(code, password);
      setSuccess(true);
    } catch (err: any) {
      setError(err.message || 'Unable to reset your password.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-[100dvh] bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-md">
        <div className="text-center">
          <h1 className="text-3xl font-semibold text-gray-900">Create a new password</h1>
          <p className="mt-2 text-sm text-gray-600">
            <Link
              href="/sign-in"
              className="inline-flex items-center gap-1 font-medium text-orange-600 hover:text-orange-500"
            >
              <ArrowLeft className="h-3 w-3" />
              Back to sign in
            </Link>
          </p>
        </div>

        <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
          {loading ? (
            <div className="flex items-center justify-center py-12 text-gray-500">
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Validating reset link...
            </div>
          ) : success ? (
            <div className="space-y-4 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-green-600" />
              <h2 className="text-xl font-semibold text-gray-900">Password updated</h2>
              <p className="text-sm leading-6 text-gray-600">
                Your password has been reset successfully. You can sign in with
                your new password now.
              </p>
              <Button asChild className="w-full bg-orange-500 text-white hover:bg-orange-600">
                <Link href="/sign-in">Return to sign in</Link>
              </Button>
            </div>
          ) : error ? (
            <div className="space-y-4 text-center">
              <AlertCircle className="mx-auto h-12 w-12 text-red-500" />
              <h2 className="text-xl font-semibold text-gray-900">Reset link unavailable</h2>
              <p className="text-sm leading-6 text-gray-600">{error}</p>
              <Button asChild variant="outline" className="w-full">
                <Link href="/forgot-password">Request another email</Link>
              </Button>
            </div>
          ) : (
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-600">
                Resetting password for <span className="font-medium text-gray-900">{email}</span>
              </div>
              <div>
                <Label htmlFor="password" className="mb-2">
                  New password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-9"
                    minLength={8}
                    required
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="confirmPassword" className="mb-2">
                  Confirm password
                </Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  minLength={8}
                  required
                />
              </div>
              {error && <p className="text-sm text-red-500">{error}</p>}
              <Button
                type="submit"
                className="w-full bg-orange-500 text-white hover:bg-orange-600"
                disabled={submitting}
              >
                {submitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Updating password...
                  </>
                ) : (
                  'Save new password'
                )}
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

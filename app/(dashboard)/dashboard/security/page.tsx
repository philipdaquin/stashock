'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Lock, Trash2, Loader2, ShieldCheck, MailCheck } from 'lucide-react';
import { useActionState, useState } from 'react';
import { updatePassword, deleteAccount } from '@/app/(login)/actions';
import { User } from '@/lib/db/schema';
import useSWR from 'swr';
import { sendVerificationEmailToCurrentUser } from '@/lib/auth/firebase-client';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

type PasswordState = {
  currentPassword?: string;
  newPassword?: string;
  confirmPassword?: string;
  error?: string;
  success?: string;
};

type DeleteState = {
  confirm?: string;
  error?: string;
  success?: string;
};

export default function SecurityPage() {
  const { data: user } = useSWR<User>('/api/user', fetcher);
  const [verifyLoading, setVerifyLoading] = useState(false);
  const [verifyMessage, setVerifyMessage] = useState('');
  const [verifyError, setVerifyError] = useState('');

  const [passwordState, passwordAction, isPasswordPending] = useActionState<PasswordState, FormData>(
    updatePassword,
    {}
  );

  const [deleteState, deleteAction, isDeletePending] = useActionState<DeleteState, FormData>(
    deleteAccount,
    {}
  );

  const hasPassword = Boolean(user?.passwordHash);
  const isFirebaseUser = user?.authProvider === 'firebase' && !hasPassword;

  async function handleSendVerification() {
    try {
      setVerifyLoading(true);
      setVerifyError('');
      setVerifyMessage('');
      await sendVerificationEmailToCurrentUser();
      setVerifyMessage('Verification email sent. Check your inbox for the secure link.');
    } catch (err: any) {
      setVerifyError(err.message || 'Unable to send verification email right now.');
    } finally {
      setVerifyLoading(false);
    }
  }

  return (
    <section className="flex-1 p-4 lg:p-8">
      <h1 className="text-lg lg:text-2xl font-medium text-gray-900 mb-6">
        Security & Access
      </h1>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Email verification</CardTitle>
          <CardDescription>
            This wires the verification flow into the live account UI instead of leaving it as a standalone route.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-start gap-3 rounded-lg border border-gray-200 bg-gray-50 p-4">
            <MailCheck className={`mt-0.5 h-5 w-5 shrink-0 ${user?.emailVerified ? 'text-green-600' : 'text-orange-500'}`} />
            <div>
              <p className="text-sm font-medium text-gray-900">
                {user?.emailVerified ? 'Email verified' : 'Email verification pending'}
              </p>
              <p className="text-sm text-gray-600">
                {user?.emailVerified
                  ? 'This account is already verified.'
                  : 'Send a verification email to test the full confirmation flow right now.'}
              </p>
            </div>
          </div>

          {!user?.emailVerified && (
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                type="button"
                className="bg-orange-500 hover:bg-orange-600 text-white"
                disabled={verifyLoading}
                onClick={handleSendVerification}
              >
                {verifyLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  'Send verification email'
                )}
              </Button>
              <Button asChild variant="outline">
                <Link href="/verify-email">Open verification page</Link>
              </Button>
            </div>
          )}

          {verifyMessage && <p className="text-sm text-green-600">{verifyMessage}</p>}
          {verifyError && <p className="text-sm text-red-500">{verifyError}</p>}
        </CardContent>
      </Card>

      {/* Password Section */}
      {hasPassword ? (
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Change Password</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" action={passwordAction}>
              <div>
                <Label htmlFor="current-password" className="mb-2">
                  Current Password
                </Label>
                <Input
                  id="current-password"
                  name="currentPassword"
                  type="password"
                  autoComplete="current-password"
                  required
                  minLength={8}
                  maxLength={100}
                  defaultValue={passwordState.currentPassword}
                />
              </div>
              <div>
                <Label htmlFor="new-password" className="mb-2">
                  New Password
                </Label>
                <Input
                  id="new-password"
                  name="newPassword"
                  type="password"
                  autoComplete="new-password"
                  required
                  minLength={8}
                  maxLength={100}
                  defaultValue={passwordState.newPassword}
                />
              </div>
              <div>
                <Label htmlFor="confirm-password" className="mb-2">
                  Confirm New Password
                </Label>
                <Input
                  id="confirm-password"
                  name="confirmPassword"
                  type="password"
                  required
                  minLength={8}
                  maxLength={100}
                  defaultValue={passwordState.confirmPassword}
                />
              </div>
              {passwordState.error && (
                <p className="text-red-500 text-sm">{passwordState.error}</p>
              )}
              {passwordState.success && (
                <p className="text-green-500 text-sm">{passwordState.success}</p>
              )}
              <Button
                type="submit"
                className="bg-orange-500 hover:bg-orange-600 text-white"
                disabled={isPasswordPending}
              >
                {isPasswordPending ? (
                  <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Updating...</>
                ) : (
                  <><Lock className="mr-2 h-4 w-4" />Update Password</>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      ) : (
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Password</CardTitle>
            <CardDescription>
              {isFirebaseUser
                ? 'Your account uses Google / social sign-in.'
                : 'Loading security settings…'}
            </CardDescription>
          </CardHeader>
          {isFirebaseUser && (
            <CardContent>
              <div className="flex items-center gap-3 text-sm text-gray-600 bg-blue-50 border border-blue-100 rounded-lg p-4">
                <ShieldCheck className="h-5 w-5 text-blue-500 shrink-0" />
                <span>
                  Your account is secured through Google Sign-In. Password management
                  is handled by your identity provider.
                </span>
              </div>
            </CardContent>
          )}
        </Card>
      )}

      {/* Delete Account Section */}
      <Card className="border-red-200">
        <CardHeader>
          <CardTitle className="text-red-600">Delete Account</CardTitle>
          <CardDescription>
            Permanently delete your account and all associated data. This cannot be undone.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={deleteAction} className="space-y-4">
            <div>
              <Label htmlFor="confirm-delete" className="mb-2">
                Type <span className="font-mono font-bold">DELETE</span> to confirm
              </Label>
              <Input
                id="confirm-delete"
                name="confirm"
                type="text"
                placeholder="DELETE"
                required
                defaultValue={deleteState.confirm}
                className="font-mono max-w-xs"
              />
            </div>
            {deleteState.error && (
              <p className="text-red-500 text-sm">{deleteState.error}</p>
            )}
            <Button
              type="submit"
              variant="destructive"
              className="bg-red-600 hover:bg-red-700"
              disabled={isDeletePending}
            >
              {isDeletePending ? (
                <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Deleting…</>
              ) : (
                <><Trash2 className="mr-2 h-4 w-4" />Delete My Account</>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </section>
  );
}

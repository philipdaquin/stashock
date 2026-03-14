'use client';

import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { customerPortalAction } from '@/lib/payments/actions';
import { useState } from 'react';
import { Team, User } from '@/lib/db/schema';
import useSWR from 'swr';
import { Suspense } from 'react';
import {
  Loader2,
  Settings,
  Shield,
  Activity,
  CreditCard,
  CheckCircle2,
  AlertCircle,
  CircleDashed,
  Sparkles,
  ArrowRight,
  UserCircle2,
  Rocket
} from 'lucide-react';
import Link from 'next/link';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

function WelcomeCard() {
  const { data: user } = useSWR<User>('/api/user', fetcher);
  const { data: billing } = useSWR<Team>('/api/team', fetcher);

  const initials = ((user?.name || user?.email) ?? '')
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const planName = billing?.planName || 'Free';
  const isActive =
    billing?.subscriptionStatus === 'active' ||
    billing?.subscriptionStatus === 'trialing';

  return (
    <Card className="mb-6 overflow-hidden border-gray-200">
      <CardContent className="relative pt-6">
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-r from-orange-100 via-amber-50 to-transparent" />
        <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <Avatar className="size-16 border border-white shadow-sm">
            <AvatarImage src={user?.photoURL || ''} alt={user?.name || ''} />
            <AvatarFallback className="text-xl">{initials}</AvatarFallback>
          </Avatar>
          <div>
            <h2 className="text-2xl font-semibold text-gray-900">
              Welcome back{user?.name ? `, ${user.name}` : ''}!
            </h2>
            <p className="text-gray-500">{user?.email}</p>
            <div className="flex items-center gap-2 mt-1">
              {isActive ? (
                <CheckCircle2 className="h-4 w-4 text-green-500" />
              ) : (
                <AlertCircle className="h-4 w-4 text-gray-400" />
              )}
              <span className="text-sm text-gray-600">
                {planName} plan
                {billing?.subscriptionStatus === 'trialing' && ' (trial)'}
              </span>
            </div>
          </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-gray-200 bg-white/80 px-4 py-3 shadow-sm">
              <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                Account
              </p>
              <p className="mt-1 text-sm font-medium text-gray-900">
                {user?.emailVerified ? 'Verified and ready to ship' : 'Needs verification flow'}
              </p>
            </div>
            <div className="rounded-2xl border border-gray-200 bg-white/80 px-4 py-3 shadow-sm">
              <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                Scaffold
              </p>
              <p className="mt-1 text-sm font-medium text-gray-900">
                Billing, security, and settings are in place
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function QuickActions() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 mb-6">
      <Link href="/dashboard/billing">
        <Card className="cursor-pointer hover:border-orange-300 hover:shadow-sm transition-all">
          <CardContent className="pt-6 pb-4 flex flex-col items-center text-center gap-2">
            <CreditCard className="h-6 w-6 text-orange-500" />
            <span className="text-sm font-medium">Billing</span>
          </CardContent>
        </Card>
      </Link>
      <Link href="/onboarding">
        <Card className="cursor-pointer hover:border-orange-300 hover:shadow-sm transition-all">
          <CardContent className="pt-6 pb-4 flex flex-col items-center text-center gap-2">
            <Rocket className="h-6 w-6 text-orange-500" />
            <span className="text-sm font-medium">Onboarding</span>
          </CardContent>
        </Card>
      </Link>
      <Link href="/dashboard/settings">
        <Card className="cursor-pointer hover:border-orange-300 hover:shadow-sm transition-all">
          <CardContent className="pt-6 pb-4 flex flex-col items-center text-center gap-2">
            <Sparkles className="h-6 w-6 text-orange-500" />
            <span className="text-sm font-medium">Settings Hub</span>
          </CardContent>
        </Card>
      </Link>
      <Link href="/dashboard/general">
        <Card className="cursor-pointer hover:border-orange-300 hover:shadow-sm transition-all">
          <CardContent className="pt-6 pb-4 flex flex-col items-center text-center gap-2">
            <UserCircle2 className="h-6 w-6 text-orange-500" />
            <span className="text-sm font-medium">Profile</span>
          </CardContent>
        </Card>
      </Link>
      <Link href="/dashboard/security">
        <Card className="cursor-pointer hover:border-orange-300 hover:shadow-sm transition-all">
          <CardContent className="pt-6 pb-4 flex flex-col items-center text-center gap-2">
            <Shield className="h-6 w-6 text-orange-500" />
            <span className="text-sm font-medium">Security</span>
          </CardContent>
        </Card>
      </Link>
      <Link href="/dashboard/activity">
        <Card className="cursor-pointer hover:border-orange-300 hover:shadow-sm transition-all">
          <CardContent className="pt-6 pb-4 flex flex-col items-center text-center gap-2">
            <Activity className="h-6 w-6 text-orange-500" />
            <span className="text-sm font-medium">Activity</span>
          </CardContent>
        </Card>
      </Link>
    </div>
  );
}

function SubscriptionCard() {
  const { data: billing } = useSWR<Team>('/api/team', fetcher);
  const [isPortalPending, setIsPortalPending] = useState(false);

  return (
    <Card className="mb-6 border-gray-200">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CreditCard className="h-5 w-5" />
          Billing snapshot
        </CardTitle>
        <CardDescription>
          The essentials a basic SaaS app usually needs before feature gating.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <p className="font-medium text-lg">
              {billing?.planName || 'Free'} Plan
            </p>
            <p className="text-sm text-gray-500">
              {billing?.subscriptionStatus === 'active'
                ? 'Active subscription'
                : billing?.subscriptionStatus === 'trialing'
                ? 'Free trial active'
                : 'No active subscription'}
            </p>
          </div>
          <div className="flex gap-2">
            {billing?.stripeCustomerId ? (
              <form action={customerPortalAction} onSubmit={() => setIsPortalPending(true)}>
                <Button type="submit" variant="outline" disabled={isPortalPending}>
                  {isPortalPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Opening...
                    </>
                  ) : (
                    'Manage Billing'
                  )}
                </Button>
              </form>
              ) : (
              <Button asChild className="bg-orange-500 hover:bg-orange-600 text-white">
                <Link href="/pricing">
                  Upgrade Plan
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function BuildNextCard() {
  const checkpoints = [
    'Wire your product entities into the dashboard overview',
    'Protect premium routes with the existing subscription fields',
    'Extend settings only when real customer workflows demand it'
  ];

  return (
    <Card className="border-gray-200">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CircleDashed className="h-5 w-5" />
          What to build next
        </CardTitle>
        <CardDescription>
          A lighter scaffold means fewer opinionated screens to undo later.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {checkpoints.map((item) => (
            <li key={item} className="flex items-start gap-3 text-sm text-gray-600">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

export default function DashboardPage() {
  return (
    <section className="flex-1 p-4 lg:p-8 max-w-4xl">
      <Suspense fallback={<div className="h-32 bg-gray-100 rounded-lg animate-pulse mb-6" />}>
        <WelcomeCard />
      </Suspense>
      <QuickActions />
      <Suspense fallback={<div className="h-28 bg-gray-100 rounded-lg animate-pulse mb-6" />}>
        <SubscriptionCard />
      </Suspense>
      <Suspense fallback={<div className="h-40 bg-gray-100 rounded-lg animate-pulse" />}>
        <BuildNextCard />
      </Suspense>
    </section>
  );
}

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
import { useActionState, useState } from 'react';
import { TeamDataWithMembers, User } from '@/lib/db/schema';
import { removeTeamMember, inviteTeamMember } from '@/app/(login)/actions';
import useSWR from 'swr';
import { Suspense } from 'react';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import {
  Loader2,
  PlusCircle,
  Settings,
  Shield,
  Activity,
  CreditCard,
  CheckCircle2,
  AlertCircle,
  Users
} from 'lucide-react';
import Link from 'next/link';

type ActionState = {
  error?: string;
  success?: string;
};

const fetcher = (url: string) => fetch(url).then((res) => res.json());

function WelcomeCard() {
  const { data: user } = useSWR<User>('/api/user', fetcher);
  const { data: teamData } = useSWR<TeamDataWithMembers>('/api/team', fetcher);

  const initials = ((user?.name || user?.email) ?? '')
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const planName = teamData?.planName || 'Free';
  const isActive =
    teamData?.subscriptionStatus === 'active' ||
    teamData?.subscriptionStatus === 'trialing';

  return (
    <Card className="mb-6">
      <CardContent className="pt-6">
        <div className="flex items-center gap-4">
          <Avatar className="size-16">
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
                {teamData?.subscriptionStatus === 'trialing' && ' (trial)'}
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function QuickActions() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
      <Link href="/dashboard/general">
        <Card className="cursor-pointer hover:border-orange-300 hover:shadow-sm transition-all">
          <CardContent className="pt-6 pb-4 flex flex-col items-center text-center gap-2">
            <Settings className="h-6 w-6 text-orange-500" />
            <span className="text-sm font-medium">Edit Profile</span>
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
      <Link href="/pricing">
        <Card className="cursor-pointer hover:border-orange-300 hover:shadow-sm transition-all">
          <CardContent className="pt-6 pb-4 flex flex-col items-center text-center gap-2">
            <CreditCard className="h-6 w-6 text-orange-500" />
            <span className="text-sm font-medium">Upgrade</span>
          </CardContent>
        </Card>
      </Link>
    </div>
  );
}

function SubscriptionCard() {
  const { data: teamData } = useSWR<TeamDataWithMembers>('/api/team', fetcher);
  const [isPortalPending, setIsPortalPending] = useState(false);

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CreditCard className="h-5 w-5" />
          Subscription
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <p className="font-medium text-lg">
              {teamData?.planName || 'Free'} Plan
            </p>
            <p className="text-sm text-gray-500">
              {teamData?.subscriptionStatus === 'active'
                ? 'Active subscription'
                : teamData?.subscriptionStatus === 'trialing'
                ? 'Free trial active'
                : 'No active subscription'}
            </p>
          </div>
          <div className="flex gap-2">
            {teamData?.stripeCustomerId ? (
              <form action={customerPortalAction} onSubmit={() => setIsPortalPending(true)}>
                <Button type="submit" variant="outline" disabled={isPortalPending}>
                  {isPortalPending ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    'Manage Billing'
                  )}
                </Button>
              </form>
            ) : (
              <Button asChild className="bg-orange-500 hover:bg-orange-600 text-white">
                <Link href="/pricing">Upgrade Plan</Link>
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function TeamMembersCard() {
  const { data: teamData } = useSWR<TeamDataWithMembers>('/api/team', fetcher);
  const { data: user } = useSWR<User>('/api/user', fetcher);
  const [removeState, removeAction, isRemovePending] = useActionState<ActionState, FormData>(
    removeTeamMember,
    {}
  );
  const [inviteState, inviteAction, isInvitePending] = useActionState<ActionState, FormData>(
    inviteTeamMember,
    {}
  );

  const isOwner = user?.role === 'owner';

  const getUserDisplayName = (u: Pick<User, 'id' | 'name' | 'email'>) =>
    u.name || u.email || 'Unknown User';

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="h-5 w-5" />
          Team Members
        </CardTitle>
        <CardDescription>
          {teamData?.teamMembers?.length || 0} member
          {teamData?.teamMembers?.length !== 1 ? 's' : ''}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {teamData?.teamMembers?.length ? (
          <ul className="space-y-3 mb-6">
            {teamData.teamMembers.map((member, index) => (
              <li key={member.id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="size-8">
                    <AvatarFallback className="text-xs">
                      {getUserDisplayName(member.user)
                        .split(' ')
                        .map((n) => n[0])
                        .join('')
                        .toUpperCase()
                        .slice(0, 2)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium">{getUserDisplayName(member.user)}</p>
                    <p className="text-xs text-gray-500 capitalize">{member.role}</p>
                  </div>
                </div>
                {index > 0 && isOwner && (
                  <form action={removeAction}>
                    <input type="hidden" name="memberId" value={member.id} />
                    <Button type="submit" variant="outline" size="sm" disabled={isRemovePending}>
                      Remove
                    </Button>
                  </form>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-gray-500 mb-4">No team members yet.</p>
        )}

        {removeState?.error && (
          <p className="text-red-500 text-sm mb-4">{removeState.error}</p>
        )}

        {isOwner && (
          <form action={inviteAction} className="space-y-3 border-t pt-4">
            <p className="text-sm font-medium">Invite a Member</p>
            <Input name="email" type="email" placeholder="Email address" required />
            <RadioGroup defaultValue="member" name="role" className="flex gap-4">
              <div className="flex items-center gap-2">
                <RadioGroupItem value="member" id="member" />
                <Label htmlFor="member" className="text-sm">Member</Label>
              </div>
              <div className="flex items-center gap-2">
                <RadioGroupItem value="owner" id="owner" />
                <Label htmlFor="owner" className="text-sm">Owner</Label>
              </div>
            </RadioGroup>
            {inviteState?.error && <p className="text-red-500 text-sm">{inviteState.error}</p>}
            {inviteState?.success && <p className="text-green-500 text-sm">{inviteState.success}</p>}
            <Button
              type="submit"
              className="bg-orange-500 hover:bg-orange-600 text-white"
              disabled={isInvitePending}
            >
              {isInvitePending ? (
                <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Inviting...</>
              ) : (
                <><PlusCircle className="mr-2 h-4 w-4" />Send Invite</>
              )}
            </Button>
          </form>
        )}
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
        <TeamMembersCard />
      </Suspense>
    </section>
  );
}

'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Settings, Shield, Activity, ArrowRight } from 'lucide-react';

const sections = [
  {
    href: '/dashboard/general',
    icon: Settings,
    title: 'Profile & preferences',
    description:
      'Update your display name, email, and the key account information most SaaS products need.'
  },
  {
    href: '/dashboard/security',
    icon: Shield,
    title: 'Security & access',
    description:
      'Change passwords, review sign-in posture, and manage account deletion from one place.'
  },
  {
    href: '/dashboard/activity',
    icon: Activity,
    title: 'Activity & audit trail',
    description:
      'Review recent account events so teams can later extend this into full compliance logging.'
  }
];

export default function SettingsPage() {
  return (
    <section className="flex-1 p-4 lg:p-8">
      <div className="mb-8 max-w-3xl">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-orange-500">
          Settings
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-gray-900">
          A clean place to grow account management later
        </h1>
        <p className="mt-3 text-base text-gray-600">
          This scaffold keeps the essentials visible without dragging in extra
          workspace complexity. Each section is ready to expand as your product
          grows.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {sections.map((section) => (
          <Card key={section.href} className="border-gray-200">
            <CardHeader className="space-y-4">
              <section.icon className="h-9 w-9 rounded-xl bg-orange-50 p-2 text-orange-600" />
              <div>
                <CardTitle>{section.title}</CardTitle>
                <CardDescription className="mt-2 text-sm leading-6 text-gray-600">
                  {section.description}
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <Button asChild variant="outline" className="w-full justify-between">
                <Link href={section.href}>
                  Open section
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

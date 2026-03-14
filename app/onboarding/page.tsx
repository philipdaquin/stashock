import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Rocket, CreditCard, Settings, Shield, ArrowRight, CheckCircle2 } from 'lucide-react';

const steps = [
  {
    title: 'Complete your profile',
    description: 'Add your name and email preferences so the account area feels real from the start.',
    href: '/dashboard/general',
    icon: Settings
  },
  {
    title: 'Review billing',
    description: 'Make sure plan, portal access, and upgrade paths are ready before launching paid features.',
    href: '/dashboard/billing',
    icon: CreditCard
  },
  {
    title: 'Set security basics',
    description: 'Confirm password and sign-in flows before inviting real customers into your product.',
    href: '/dashboard/security',
    icon: Shield
  }
];

export default function OnboardingPage() {
  return (
    <main className="min-h-[calc(100dvh-68px)] bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-orange-500">
            Onboarding
          </p>
          <h1 className="mt-3 text-4xl font-semibold text-gray-900">
            A simple first-run checklist for any SaaS starter
          </h1>
          <p className="mt-4 text-base leading-7 text-gray-600">
            This keeps new accounts from landing in a blank dashboard. It is a
            lightweight scaffold you can later replace with product-specific
            setup steps, imports, or activation milestones.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4">
            {steps.map((step, index) => (
              <Card key={step.href} className="border-gray-200">
                <CardContent className="flex items-start gap-4 p-6">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-orange-50 text-orange-600">
                    <step.icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-500">Step {index + 1}</p>
                    <h2 className="mt-1 text-lg font-semibold text-gray-900">{step.title}</h2>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{step.description}</p>
                  </div>
                  <Button asChild variant="outline">
                    <Link href={step.href}>
                      Open
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="border-gray-200">
            <CardHeader>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-orange-600">
                <Rocket className="h-6 w-6" />
              </div>
              <CardTitle className="mt-4">Starter launch notes</CardTitle>
              <CardDescription>
                Useful defaults before you plug in your actual domain logic.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-gray-600">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                <span>Keep onboarding short until you know what activation really means for users.</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                <span>Add product-specific setup later instead of hard-coding a generic wizard now.</span>
              </div>
              <div className="pt-4">
                <Button asChild className="w-full bg-orange-500 text-white hover:bg-orange-600">
                  <Link href="/dashboard">Go to dashboard</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}

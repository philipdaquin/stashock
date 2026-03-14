'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Zap, 
  Shield, 
  CreditCard, 
  Database, 
  Mail, 
  Users,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Play,
  Star,
  Key,
  Link2,
  PlugZap2,
  Workflow
} from 'lucide-react';
import { useState } from 'react';

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-800">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-5 flex justify-between items-center text-left hover:text-amber-400 transition-colors"
      >
        <span className="text-lg font-medium">{question}</span>
        {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
      </button>
      {isOpen && (
        <p className="pb-5 text-gray-400 leading-relaxed">{answer}</p>
      )}
    </div>
  );
}

function PricingCard({ 
  name, 
  price, 
  features, 
  highlighted = false,
  pricePeriod = "/month"
}: { 
  name: string; 
  price: string; 
  features: string[];
  highlighted?: boolean;
  pricePeriod?: string;
}) {
  return (
    <Card className={`relative ${highlighted ? 'border-amber-500 bg-gray-900/50' : 'bg-gray-900 border-gray-800'}`}>
      {highlighted && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-500 text-black text-xs font-bold px-3 py-1 rounded-full">
          MOST POPULAR
        </div>
      )}
      <CardHeader className="text-center pb-4">
        <CardTitle className="text-xl font-semibold text-white">{name}</CardTitle>
        <div className="mt-4">
          <span className="text-4xl font-bold text-white">{price}</span>
          <span className="text-gray-400">{pricePeriod}</span>
        </div>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {features.map((feature, i) => (
            <li key={i} className="flex items-center gap-3 text-gray-300">
              <Check className="w-5 h-5 text-amber-500 flex-shrink-0" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
        <Button 
          className={`w-full mt-6 ${highlighted ? 'bg-amber-500 hover:bg-amber-600 text-black' : 'bg-gray-800 hover:bg-gray-700 text-white'}`}
        >
          Get Started
        </Button>
      </CardContent>
    </Card>
  );
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-950/80 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-black" />
              </div>
              <span className="text-xl font-bold">LaunchKit</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-gray-300 hover:text-white transition-colors">Features</a>
              <a href="#pricing" className="text-gray-300 hover:text-white transition-colors">Pricing</a>
              <a href="#faq" className="text-gray-300 hover:text-white transition-colors">FAQ</a>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/sign-in">
                <Button variant="ghost" className="text-gray-300 hover:text-white">
                  Sign In
                </Button>
              </Link>
              <a href="https://buy.stripe.com/test_3cIaEXewE7gYd6x5090Jq01" target="_blank">
                <Button className="bg-amber-500 hover:bg-amber-600 text-black font-medium">
                  Get Started
                </Button>
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-900/20 via-gray-950 to-gray-950" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-gray-900/50 border border-gray-800 rounded-full px-4 py-2 mb-8">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-sm text-gray-300">Now with AI-powered features</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
              Ship your SaaS in{' '}
              <span className="text-amber-500">minutes</span>,{' '}
              <br className="hidden md:block" />
              not months
            </h1>
            
            <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
              Stop wasting time on boilerplate code. Focus on what makes your product unique. 
              We&apos;ve already built everything else.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="https://buy.stripe.com/test_3cIaEXewE7gYd6x5090Jq01" target="_blank">
                <Button size="lg" className="bg-amber-500 hover:bg-amber-600 text-black text-lg px-8 h-14 font-semibold">
                  Get LaunchKit - $49
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </a>
              <Button size="lg" variant="outline" className="border-gray-700  bg-gray-700  hover:bg-gray-800 text-lg px-8 h-14">
                <Play className="mr-2 w-5 h-5 text-white" />
                <div className='text-white'>
                Watch Demo

                </div>
              </Button>
            </div>

            <p className="mt-6 text-sm text-gray-500">
              No credit card required • Free forever plan • Deploy in 30 seconds
            </p>
          </div>

          {/* Code Preview */}
          <div className="mt-20 relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-amber-500/20 to-orange-500/20 rounded-2xl blur-2xl" />
            <div className="relative bg-gray-900 border border-gray-800 rounded-xl overflow-hidden shadow-2xl">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-800">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="ml-4 text-sm text-gray-400">app/page.tsx</span>
              </div>
              <pre className="p-6 text-sm overflow-x-auto">
                <code className="text-gray-300">
{`import { AuthButton } from "@/components/auth"
import { PremiumFeature } from "@/components/pro"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <AuthButton />
      <PremiumFeature user={currentUser} />
      {/* Your unique product logic here */}
    </div>
  )
}`}
                </code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-12 border-y border-gray-800 bg-gray-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-500 mb-8">TRUSTED BY FOUNDERS AT</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60">
            {['Stripe', 'Vercel', 'Linear', 'Raycast', 'Retool'].map((company) => (
              <span key={company} className="text-xl font-bold text-gray-400">{company}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: '10K+', label: 'Developers' },
              { number: '50M+', label: 'API Requests/day' },
              { number: '99.9%', label: 'Uptime SLA' },
              { number: '< 2min', label: 'Setup Time' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-amber-500 mb-2">{stat.number}</div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gray-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              Everything you need to{' '}
              <span className="text-amber-500">launch faster</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              We&apos;ve included all the essential features so you can focus on building your product.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: <Shield className="w-6 h-6" />,
                title: 'Privacy First',
                description: 'Your data is encrypted end-to-end. We never share your information with third parties.'
              },
              {
                icon: <CreditCard className="w-6 h-6" />,
                title: 'Fast Payouts',
                description: 'Get paid quickly with our streamlined payment processing and rapid payout system.'
              },
              {
                icon: <Database className="w-6 h-6" />,
                title: 'Unlimited Uploads',
                description: 'No storage limits. Upload as much content as you need without restrictions.'
              },
              {
                icon: <Zap className="w-6 h-6" />,
                title: 'Flexibility',
                description: 'Customize everything to fit your needs. Full control over your deployment and configuration.'
              },
              {
                icon: <Mail className="w-6 h-6" />,
                title: 'Email',
                description: 'Transactional emails, newsletters, and marketing campaigns via Resend integration.'
              },
              {
                icon: <Users className="w-6 h-6" />,
                title: 'Multi-tenancy',
                description: 'Built-in support for team workspaces, roles, and permissions out of the box.'
              },
            ].map((feature, i) => (
              <div key={i} className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-amber-500/50 transition-colors group">
                <div className="w-12 h-12 bg-amber-500/10 rounded-lg flex items-center justify-center text-amber-500 mb-4 group-hover:bg-amber-500/20 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">
                Why founders choose{' '}
                <span className="text-amber-500">LaunchKit</span>
              </h2>
              <div className="space-y-6">
                {[
                  {
                    title: 'Save 3+ months of development time',
                    description: 'Instead of building auth, payments, and infrastructure from scratch, launch your MVP in days.'
                  },
                  {
                    title: 'Production-ready from day one',
                    description: 'Every feature follows best practices. TypeScript, tests, and documentation included.'
                  },
                  {
                    title: 'Scale without limits',
                    description: 'Built on modern, battle-tested technologies that grow with your business.'
                  },
                  {
                    title: 'Developer experience matters',
                    description: 'Clean code, great docs, and a DX that makes building enjoyable.'
                  },
                ].map((benefit, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex-shrink-0 w-6 h-6 bg-amber-500/20 rounded-full flex items-center justify-center mt-1">
                      <Check className="w-4 h-4 text-amber-500" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">{benefit.title}</h3>
                      <p className="text-gray-400">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-12 lg:mt-0 relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-amber-500/10 to-orange-500/10 rounded-2xl blur-2xl" />
              <div className="relative bg-gray-900 border border-gray-800 rounded-xl p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center">
                    <Star className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <div className="font-semibold">Sarah Chen</div>
                    <div className="text-sm text-gray-400">Founder, PitchPerfect</div>
                  </div>
                </div>
                <p className="text-lg text-gray-300 italic">
                  &ldquo;LaunchKit saved us 4 months of development. We went from idea to paying customers in 3 weeks. The code quality is incredible.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gray-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              How it <span className="text-amber-500">works</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Get started in minutes with our simple 4-step process
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                icon: <Link2 className="w-8 h-8" />,
                title: 'Connect Your API',
                description: 'Choose from our extensive library of integrations or connect your own custom API.'
              },
              {
                step: '02',
                icon: <Key className="w-8 h-8" />,
                title: 'Add Authentication',
                description: 'Provide your API key or authorization credentials securely.'
              },
              {
                step: '03',
                icon: <PlugZap2 className="w-8 h-8" />,
                title: 'Get Your Endpoint',
                description: 'Receive your unique API endpoint ready for production use.'
              },
              {
                step: '04',
                icon: <Workflow className="w-8 h-8" />,
                title: 'Start Building',
                description: 'Make API calls and integrate into your application in seconds.'
              },
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-amber-500/50 transition-colors h-full">
                  <div className="text-6xl font-bold text-amber-500/20 mb-4">{item.step}</div>
                  <div className="w-14 h-14 bg-amber-500/10 rounded-xl flex items-center justify-center text-amber-500 mb-4">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-gray-400">{item.description}</p>
                </div>
                {i < 3 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="w-6 h-6 text-amber-500/50" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-gray-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              Simple, transparent{' '}
              <span className="text-amber-500">pricing</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Start free, upgrade when you&apos;re ready. No hidden fees, cancel anytime.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <PricingCard 
              name="Starter"
              price="$0"
              pricePeriod="/month forever"
              features={[
                'Up to 1,000 users',
                'Community support',
                'Basic analytics',
                '1 team member',
                'Standard deployment',
              ]}
            />
            <PricingCard 
              name="Pro"
              price="$49"
              highlighted
              features={[
                'Up to 50,000 users',
                'Priority support',
                'Advanced analytics',
                '10 team members',
                'Custom domain',
                'Stripe integration',
                'Email support',
              ]}
            />
            <PricingCard 
              name="Enterprise"
              price="$199"
              features={[
                'Unlimited users',
                'Dedicated support',
                'Custom analytics',
                'Unlimited team members',
                'SLA guarantee',
                'Custom integrations',
                'On-premise option',
              ]}
            />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              Frequently asked{' '}
              <span className="text-amber-500">questions</span>
            </h2>
            <p className="text-xl text-gray-400">
              Everything you need to know about LaunchKit.
            </p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <FAQItem 
              question="What's included in the free plan?" 
              answer="The free plan includes everything you need to start: up to 1,000 users, basic analytics, community support, and standard deployment. No credit card required."
            />
            <FAQItem 
              question="Can I customize the code?" 
              answer="Absolutely! The entire codebase is yours. Modify anything you want - the theming, features, integrations, or workflow. It's your project."
            />
            <FAQItem 
              question="How does deployment work?" 
              answer="One-click deployment to Vercel is included. Just connect your GitHub repository and we'll handle the rest. Custom deployments also supported."
            />
            <FAQItem 
              question="Is this production-ready?" 
              answer="Yes! LaunchKit is used by thousands of production applications. It includes TypeScript, error handling, testing setup, and follows best practices."
            />
            <FAQItem 
              question="What happens after I sign up?" 
              answer="You'll get instant access to the full codebase. We'll also send you setup instructions and a quick-start guide to get your app running in minutes."
            />
            <FAQItem 
              question="Do you offer refunds?" 
              answer="Yes, we offer a 30-day money-back guarantee. If you're not satisfied, contact us for a full refund - no questions asked."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl p-12 text-center overflow-hidden">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOCAxOC04LjA1OSAxOC0xOC04LjA1OS0xOC0xOC0xOHptMCAzMmMtNy43MzIgMC0xNC02LjI2OC0xNC0xNHM2LjI2OC0xNCAxNC0xNCAxNCA2LjI2OCAxNCAxNC02LjI2OCAxNC0xNCAxNHoiIGZpbGw9IiMwMDAiIGZpbGwtb3BhY2l0eT0iLjA1Ii8+PC9nPjwvc3ZnPg==')] opacity-30" />
            <div className="relative">
              <h2 className="text-4xl font-bold text-black mb-4">
                Ready to launch your SaaS?
              </h2>
              <p className="text-xl text-black/80 mb-8 max-w-xl mx-auto">
                Join thousands of founders who shipped faster with LaunchKit. 
                Start building your dream project today.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="lg" className="bg-black hover:bg-gray-900 text-white text-lg px-8 h-14 font-semibold">
                  Get LaunchKit - $49
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button size="lg" variant="outline" className="border-2 border-black text-black hover:bg-black/10 text-lg px-8 h-14 font-semibold">
                  View on GitHub
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-black" />
              </div>
              <span className="text-xl font-bold">LaunchKit</span>
            </div>
            <div className="flex items-center gap-8 text-gray-400">
              <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
              <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
              <a href="#" className="hover:text-white transition-colors">Twitter</a>
              <a href="#" className="hover:text-white transition-colors">GitHub</a>
            </div>
            <div className="text-gray-500">
              © 2025 LaunchKit. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

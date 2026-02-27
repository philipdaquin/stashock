import Stripe from 'stripe';
import { redirect } from 'next/navigation';
import { Team } from '@/lib/db/schema';
import {
  getTeamByStripeCustomerId,
  getUser,
  updateTeamSubscription
} from '@/lib/db/queries';

const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
const missingStripeEnvError = new Error(
  'STRIPE_SECRET_KEY environment variable is not set'
);

export const stripe = stripeSecretKey
  ? new Stripe(stripeSecretKey, {
      apiVersion: '2025-08-27.basil'
    })
  : (new Proxy(
      {},
      {
        get() {
          throw missingStripeEnvError;
        }
      }
    ) as Stripe);

// Checkout session types
export type CheckoutMode = 'subscription' | 'payment';

export interface CreateCheckoutParams {
  team: Team | null;
  priceId: string;
  mode?: CheckoutMode;
  metadata?: Record<string, string>;
}

export async function createCheckoutSession({
  team,
  priceId,
  mode = 'subscription',
  metadata = {}
}: CreateCheckoutParams) {
  const user = await getUser();

  if (!user) {
    redirect(`/sign-up?redirect=checkout&priceId=${priceId}`);
  }

  const baseParams: Omit<
    Stripe.Checkout.SessionCreateParams,
    'mode' | 'subscription_data' | 'payment_intent_data'
  > = {
    payment_method_types: ['card'],
    line_items: [
      {
        price: priceId,
        quantity: 1
      }
    ],
    success_url: `${process.env.BASE_URL}/api/stripe/checkout?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.BASE_URL}/pricing`,
    customer: team?.stripeCustomerId || undefined,
    client_reference_id: user.id.toString(),
    allow_promotion_codes: true,
  };

  let session: Stripe.Checkout.Session;

  if (mode === 'subscription') {
    // Subscription checkout
    session = await stripe.checkout.sessions.create({
      ...baseParams,
      mode: 'subscription',
      subscription_data: {
        trial_period_days: 14,
        metadata: {
          teamId: team?.id?.toString() || '',
          userId: user.id.toString(),
          ...metadata,
        },
      },
    });
  } else {
    // One-time payment checkout
    session = await stripe.checkout.sessions.create({
      ...baseParams,
      mode: 'payment',
      payment_intent_data: {
        metadata: {
          teamId: team?.id?.toString() || '',
          userId: user.id.toString(),
          ...metadata,
        },
      },
    });
  }

  redirect(session.url!);
}

export async function createOneTimePayment({
  team,
  priceId,
  metadata = {}
}: Omit<CreateCheckoutParams, 'mode'>) {
  return createCheckoutSession({
    team,
    priceId,
    mode: 'payment',
    metadata,
  });
}

export async function createCustomerPortalSession(team: Team) {
  if (!team.stripeCustomerId || !team.stripeProductId) {
    redirect('/pricing');
  }

  let configuration: Stripe.BillingPortal.Configuration;
  const configurations = await stripe.billingPortal.configurations.list();

  if (configurations.data.length > 0) {
    configuration = configurations.data[0];
  } else {
    const product = await stripe.products.retrieve(team.stripeProductId);
    if (!product.active) {
      throw new Error("Team's product is not active in Stripe");
    }

    const prices = await stripe.prices.list({
      product: product.id,
      active: true
    });
    if (prices.data.length === 0) {
      throw new Error("No active prices found for the team's product");
    }

    configuration = await stripe.billingPortal.configurations.create({
      business_profile: {
        headline: 'Manage your subscription'
      },
      features: {
        subscription_update: {
          enabled: true,
          default_allowed_updates: ['price', 'quantity', 'promotion_code'],
          proration_behavior: 'create_prorations',
          products: [
            {
              product: product.id,
              prices: prices.data.map((price) => price.id)
            }
          ]
        },
        subscription_cancel: {
          enabled: true,
          mode: 'at_period_end',
          cancellation_reason: {
            enabled: true,
            options: [
              'too_expensive',
              'missing_features',
              'switched_service',
              'unused',
              'other'
            ]
          }
        },
        payment_method_update: {
          enabled: true
        }
      }
    });
  }

  return stripe.billingPortal.sessions.create({
    customer: team.stripeCustomerId,
    return_url: `${process.env.BASE_URL}/dashboard`,
    configuration: configuration.id
  });
}

export async function handleSubscriptionChange(
  subscription: Stripe.Subscription
) {
  const customerId = subscription.customer as string;
  const subscriptionId = subscription.id;
  const status = subscription.status;

  const team = await getTeamByStripeCustomerId(customerId);

  if (!team) {
    console.error('Team not found for Stripe customer:', customerId);
    return;
  }

  if (status === 'active' || status === 'trialing') {
    const plan = subscription.items.data[0]?.plan;
    await updateTeamSubscription(team.id, {
      stripeSubscriptionId: subscriptionId,
      stripeProductId: plan?.product as string,
      planName: (plan?.product as Stripe.Product).name,
      subscriptionStatus: status
    });
  } else if (status === 'canceled' || status === 'unpaid') {
    await updateTeamSubscription(team.id, {
      stripeSubscriptionId: null,
      stripeProductId: null,
      planName: null,
      subscriptionStatus: status
    });
  }
}

// Handle one-time payment webhooks
export async function handlePaymentIntentSucceeded(
  paymentIntent: Stripe.PaymentIntent
) {
  const { metadata } = paymentIntent;
  console.log('Payment succeeded:', {
    paymentIntentId: paymentIntent.id,
    amount: paymentIntent.amount,
    metadata,
  });
  
  // Add your custom logic here (e.g., grant access, send product, etc.)
}

export async function getStripePrices(type: 'recurring' | 'one_time' | 'both' = 'recurring') {
  if (!stripeSecretKey) {
    return [];
  }

  const prices = await stripe.prices.list({
    expand: ['data.product'],
    active: true,
    type: type === 'both' ? undefined : type,
  });

  return prices.data.map((price) => ({
    id: price.id,
    productId:
      typeof price.product === 'string' ? price.product : price.product.id,
    unitAmount: price.unit_amount,
    currency: price.currency,
    interval: price.recurring?.interval,
    trialPeriodDays: price.recurring?.trial_period_days,
    type: price.type,
  }));
}

export async function getStripeProducts() {
  if (!stripeSecretKey) {
    return [];
  }

  const products = await stripe.products.list({
    active: true,
    expand: ['data.default_price']
  });

  return products.data.map((product) => ({
    id: product.id,
    name: product.name,
    description: product.description,
    defaultPriceId:
      typeof product.default_price === 'string'
        ? product.default_price
        : product.default_price?.id
  }));
}

import Stripe from 'stripe';
import { teamRepository } from '@/lib/repositories/team-repository';
import { userRepository } from '@/lib/repositories/user-repository';
import { stripe } from '@/lib/payments/stripe';

export async function syncCheckoutSession(sessionId: string) {
  const session = await stripe.checkout.sessions.retrieve(sessionId, {
    expand: ['customer', 'subscription'],
  });

  if (!session.customer || typeof session.customer === 'string') {
    throw new Error('Invalid customer data from Stripe.');
  }

  const customerId = session.customer.id;
  const subscriptionId =
    typeof session.subscription === 'string'
      ? session.subscription
      : session.subscription?.id;

  if (!subscriptionId) {
    throw new Error('No subscription found for this session.');
  }

  const subscription = await stripe.subscriptions.retrieve(subscriptionId, {
    expand: ['items.data.price.product'],
  });

  const plan = subscription.items.data[0]?.price;

  if (!plan) {
    throw new Error('No plan found for this subscription.');
  }

  const product = plan.product as Stripe.Product;
  const productId = product.id;

  if (!productId) {
    throw new Error('No product ID found for this subscription.');
  }

  const userId = session.client_reference_id;
  if (!userId) {
    throw new Error("No user ID found in session's client_reference_id.");
  }

  const user = await userRepository.findById(Number(userId));

  if (!user) {
    throw new Error('User not found in database.');
  }

  const userTeam = await teamRepository.findByUserId(user.id);

  if (!userTeam || !userTeam.team) {
    throw new Error('User is not associated with any team.');
  }

  await teamRepository.updateById(userTeam.team.id, {
    stripeCustomerId: customerId,
    stripeSubscriptionId: subscriptionId,
    stripeProductId: productId,
    planName: product.name,
    subscriptionStatus: subscription.status,
    updatedAt: new Date(),
  });

  return {
    customerId,
    subscriptionId,
    planName: product.name,
    subscriptionStatus: subscription.status,
  };
}
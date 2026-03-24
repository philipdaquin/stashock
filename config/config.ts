import dotenv from 'dotenv';
import { resolve } from 'path';

dotenv.config({ path: resolve(__dirname, '../.env') });

function env(key: string): string {
  const value = process.env[key];
  if (!value || value.length === 0) {
    throw new Error(`Missing ${key} env var.`);
  }
  return value;
}

function envOptional(key: string): string | undefined {
  const value = process.env[key];
  return value && value.length > 0 ? value : undefined;
}

export class Env {
  static get isProd(): boolean {
    const value = envOptional('ENV') || envOptional('NODE_ENV') || 'development';
    return value === 'production';
  }

  static get isDevelopment(): boolean {
    return !Env.isProd;
  }

  static get baseUrl(): string {
    return envOptional('BASE_URL') || 'http://localhost:3000';
  }

  static get authSecret(): string {
    return env('AUTH_SECRET');
  }

  static get resendApiKey(): string | undefined {
    return envOptional('RESEND_API_KEY');
  }

  static get emailFrom(): string {
    return envOptional('EMAIL_FROM') || 'Your SaaS <onboarding@resend.dev>';
  }

  static get stripeSecretKey(): string | undefined {
    return envOptional('STRIPE_SECRET_KEY');
  }

  static get stripeWebhookSecret(): string {
    return env('STRIPE_WEBHOOK_SECRET');
  }

  static get isStripeConfigured(): boolean {
    return Boolean(Env.stripeSecretKey);
  }

  static get firebaseServiceAccount(): { project_id: string; client_email: string; private_key: string } {
    const raw = env('FIREBASE_SERVICE_ACCOUNT');
    const parsed = JSON.parse(raw);
    return {
      project_id: parsed.project_id,
      client_email: parsed.client_email,
      private_key: parsed.private_key.replace(/\\n/g, '\n'),
    };
  }

  static get firebasePublicConfig() {
    return {
      apiKey: envOptional('NEXT_PUBLIC_FIREBASE_API_KEY'),
      authDomain: envOptional('NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN'),
      projectId: envOptional('NEXT_PUBLIC_FIREBASE_PROJECT_ID'),
      storageBucket: envOptional('NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET'),
      messagingSenderId: envOptional('NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID'),
      appId: envOptional('NEXT_PUBLIC_FIREBASE_APP_ID'),
      measurementId: envOptional('NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID'),
    };
  }

  static get replicateApiToken(): string | undefined {
    return envOptional('REPLICATE_API_KEY') || envOptional('REPLICATE_API_TOKEN');
  }

  static get databaseUrl(): string {
    if (Env.isProd) {
      return envOptional('DATABASE_URL_PROD') || envOptional('POSTGRES_URL') || env('DATABASE_URL');
    }
    return envOptional('DATABASE_URL') || env('DATABASE_URL_LOCAL');
  }

  static get bypassDbCreditChecks(): boolean {
    return Env.isDevelopment || envOptional('BYPASS_DB_CREDIT_CHECKS') === 'true';
  }
}

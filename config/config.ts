import dotenv from 'dotenv';
import { resolve } from 'path';

dotenv.config({ path: resolve(__dirname, '../.env') });

type DatabaseTarget = 'local' | 'production';
type AppEnv = 'development' | 'production';

type FirebaseServiceAccount = {
  type: string;
  project_id: string;
  private_key_id: string;
  private_key: string;
  client_email: string;
  client_id: string;
  auth_uri: string;
  token_uri: string;
  auth_provider_x509_cert_url: string;
  client_x509_cert_url: string;
  universe_domain: string;
};

function optionalEnv(key: string): string | undefined {
  const value = process.env[key];
  return value && value.length > 0 ? value : undefined;
}

function requiredEnv(key: string): string {
  const value = optionalEnv(key);
  if (!value) {
    throw new Error(`Missing ${key} env var.`);
  }
  return value;
}

export class Env {
  static get appEnv(): AppEnv {
    const value = optionalEnv('ENV') || optionalEnv('APP_ENV') || process.env.NODE_ENV || 'development';

    if (value === 'production' || value === 'prod') {
      return 'production';
    }

    if (value === 'development' || value === 'dev' || value === 'local') {
      return 'development';
    }

    throw new Error(
      `Invalid ENV "${value}". Expected development or production.`
    );
  }

  static get nodeEnv(): string {
    return process.env.NODE_ENV || 'development';
  }

  static get isProduction(): boolean {
    return Env.appEnv === 'production';
  }

  static get baseUrl(): string {
    return optionalEnv('BASE_URL') || optionalEnv('NEXT_PUBLIC_APP_URL') || 'http://localhost:3000';
  }

  static get publicAppUrl(): string {
    return optionalEnv('NEXT_PUBLIC_APP_URL') || Env.baseUrl;
  }

  static get authSecret(): string {
    return requiredEnv('AUTH_SECRET');
  }

  static get resendApiKey(): string | undefined {
    return optionalEnv('RESEND_API_KEY');
  }

  static get emailFrom(): string {
    return optionalEnv('EMAIL_FROM') || 'Your SaaS <onboarding@resend.dev>';
  }

  static get stripeSecretKey(): string | undefined {
    return optionalEnv('STRIPE_SECRET_KEY');
  }

  static get stripeWebhookSecret(): string {
    return requiredEnv('STRIPE_WEBHOOK_SECRET');
  }

  static get isStripeConfigured(): boolean {
    return Boolean(Env.stripeSecretKey);
  }

  static get firebaseServiceAccountRaw(): string {
    return requiredEnv('FIREBASE_SERVICE_ACCOUNT');
  }

  static get firebaseServiceAccount(): FirebaseServiceAccount {
    return JSON.parse(Env.firebaseServiceAccountRaw) as FirebaseServiceAccount;
  }

  static get firebasePublicConfig() {
    return {
      apiKey: optionalEnv('NEXT_PUBLIC_FIREBASE_API_KEY'),
      authDomain: optionalEnv('NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN'),
      projectId: optionalEnv('NEXT_PUBLIC_FIREBASE_PROJECT_ID'),
      storageBucket: optionalEnv('NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET'),
      messagingSenderId: optionalEnv('NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID'),
      appId: optionalEnv('NEXT_PUBLIC_FIREBASE_APP_ID'),
      measurementId: optionalEnv('NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID'),
    };
  }

  static get firebaseProjectId(): string {
    return requiredEnv('FIREBASE_PROJECT_ID');
  }

  static get firebaseClientEmail(): string {
    return requiredEnv('FIREBASE_CLIENT_EMAIL');
  }

  static get firebasePrivateKey(): string {
    const key = requiredEnv('FIREBASE_PRIVATE_KEY');
    return key.replace(/\\n/g, '\n');
  }

  static get replicateApiToken(): string | undefined {
    return optionalEnv('REPLICATE_API_KEY') || optionalEnv('REPLICATE_API_TOKEN');
  }

  static get hasReplicateApiToken(): boolean {
    return Boolean(Env.replicateApiToken);
  }

  static get bypassDbCreditChecks(): boolean {
    return Env.nodeEnv === 'development' || optionalEnv('BYPASS_DB_CREDIT_CHECKS') === 'true';
  }

  static get databaseTarget(): DatabaseTarget | undefined {
    const target = optionalEnv('DATABASE_TARGET');

    if (!target) {
      return undefined;
    }

    if (target === 'local' || target === 'production') {
      return target;
    }

    throw new Error(
      `Invalid DATABASE_TARGET "${target}". Expected one of: local, production.`
    );
  }

  static get databaseUrl(): string | undefined {
    return Env.resolveDatabaseUrl(Env.effectiveDatabaseTarget);
  }

  static get databaseUrlLocal(): string | undefined {
    return optionalEnv('DATABASE_URL_LOCAL') || optionalEnv('DATABASE_URL');
  }

  static get databaseUrlProduction(): string | undefined {
    return (
      optionalEnv('DATABASE_URL_PROD') ||
      optionalEnv('DATABASE_URL') ||
      optionalEnv('POSTGRES_URL')
    );
  }

  static requireDatabaseUrl(target = Env.databaseTarget, consumer = 'database'): string {
    const url = Env.resolveDatabaseUrl(target ?? Env.effectiveDatabaseTarget);

    if (url) {
      return url;
    }

    const targetLabel = target ? ` for "${target}"` : '';

    throw new Error(
      `Missing database URL${targetLabel} for ${consumer}. Set DATABASE_URL, or define DATABASE_URL_LOCAL / DATABASE_URL_PROD and optionally DATABASE_TARGET.`
    );
  }

  private static resolveDatabaseUrl(target = Env.databaseTarget): string | undefined {
    if (target === 'local') {
      return Env.databaseUrlLocal;
    }

    if (target === 'production') {
      return Env.databaseUrlProduction;
    }

    return (
      optionalEnv('DATABASE_URL') ||
      optionalEnv('POSTGRES_URL') ||
      optionalEnv('DATABASE_URL_LOCAL') ||
      optionalEnv('DATABASE_URL_PROD')
    );
  }

  private static get effectiveDatabaseTarget(): DatabaseTarget {
    if (Env.databaseTarget) {
      return Env.databaseTarget;
    }

    return Env.appEnv === 'production' ? 'production' : 'local';
  }
}

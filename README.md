# 🚀 LaunchKit - SaaS Boilerplate

A production-ready SaaS starter template built with **Next.js**, featuring authentication, payments, and a comprehensive dashboard for managing users and subscriptions.

**Demo: [https://getlaunchkit.vercel.app/](https://getlaunchkit.vercel.app)**
**Repository:** [https://github.com/philipdaquin/launchkit](https://github.com/philipdaquin/launchkit)

---

## ✨ Features

- **Marketing Landing Page** (`/`) - Beautiful landing page with animated Terminal element
- **Pricing Page** (`/pricing`) - Connects to Stripe Checkout for subscriptions
- **Authentication** - Email/password, Google, and Apple sign-in via Firebase
- **Dashboard** - Full CRUD operations on users and teams
- **RBAC** - Role-based access control with Owner and Member roles
- **Team Invitations** - Invite members via email with role assignment
- **Subscriptions** - Stripe Customer Portal for subscription management
- **Email Notifications** - Transactional emails via Resend
- **Activity Logging** - Track user events and activities
- **Middleware Protection** - Global middleware to protect logged-in routes
- **Server Actions** - Local middleware for Server Action validation with Zod schemas

---

## 📐 Architecture

Detailed architecture documentation is available in the [`architecture/`](architecture/README.md) folder, including:

- High-level system diagrams
- Database schema and ERD
- Use case and activity diagrams
- API design documentation
- Frontend component hierarchy
- State diagrams for authentication and subscriptions
- Data flow diagrams

Run `open architecture/README.md` to view the full documentation.

---

## 🛠 Tech Stack

| Category | Technology |
|----------|------------|
| **Framework** | [Next.js](https://nextjs.org/) 14+ (App Router) |
| **Language** | [TypeScript](https://www.typescriptlang.org/) |
| **Database** | [Neon](https://neon.tech/) (PostgreSQL) |
| **ORM** | [Drizzle ORM](https://orm.drizzle.team/) |
| **Authentication** | [Firebase Auth](https://firebase.google.com/products/auth) |
| **Payments** | [Stripe](https://stripe.com/) |
| **Email** | [Resend](https://resend.com/) |
| **UI Components** | [shadcn/ui](https://ui.shadcn.com/) |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) |
| **Forms** | [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/) |
| **Deployment** | [Vercel](https://vercel.com/) |

---

## 📋 Required Services & Keys

Before running the project, you'll need to set up accounts and obtain API keys from the following services:

### 1. Firebase (Authentication)

1. Go to [firebase.google.com](https://firebase.google.com) and create a new project
2. Enable **Authentication** in the Firebase Console:
   - Sign-in method: **Email/Password**
   - Sign-in method: **Google** (enable and configure OAuth consent)
   - Sign-in method: **Apple** (if needed)
3. Get your config from: **Project Settings → General → Your apps**
4. Create OAuth credentials in **Project Settings → Integrations**:
   - **Google**: Create credentials in Google Cloud Console
   - **Apple**: Create credentials in Apple Developer Portal

**Required Environment Variables:**
```
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
FIREBASE_GOOGLE_CLIENT_ID=
FIREBASE_GOOGLE_CLIENT_SECRET=
FIREBASE_APPLE_CLIENT_ID=
FIREBASE_APPLE_CLIENT_SECRET=
```

### 2. Stripe (Payments)

1. Go to [stripe.com](https://stripe.com) and create an account
2. Get your API keys from: **Developers → API keys**
3. Create products and prices in **Products → Products**
4. Set up webhooks in **Developers → Webhooks**

**Required Environment Variables:**
```
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
```

### 3. Resend (Email)

1. Go to [resend.com](https://resend.com) and sign up
2. Get your API key from the dashboard
3. Verify your domain for production emails (optional for development)

**Required Environment Variables:**
```
RESEND_API_KEY=
```

### 4. Neon (Database)

1. Go to [neon.tech](https://neon.tech) and sign up
2. Create a new project
3. Copy your connection string from **Connection Details**

**Required Environment Variables:**
```
DATABASE_URL=
```

---

## 🔧 Environment Variables

Create a `.env` file in the root directory with the following variables:

```bash
# ===========================================
# Firebase (Authentication)
# ===========================================
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=1:your_app_id:web:your_app_id
FIREBASE_GOOGLE_CLIENT_ID=your_google_client_id
FIREBASE_GOOGLE_CLIENT_SECRET=your_google_client_secret
FIREBASE_APPLE_CLIENT_ID=your_apple_client_id
FIREBASE_APPLE_CLIENT_SECRET=your_apple_client_secret

# ===========================================
# Stripe (Payments)
# ===========================================
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...

# ===========================================
# Resend (Email)
# ===========================================
RESEND_API_KEY=re_...

# ===========================================
# Database
# ===========================================
DATABASE_URL=postgres://user:password@host.neon.tech/db?sslmode=require

# ===========================================
# App Config
# ===========================================
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## 🏃 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/philipdaquin/launchkit.git
cd launchkit
```

### 2. Install Dependencies

```bash
pnpm install
```

### 3. Set Up Environment Variables

Copy the example environment file and fill in your credentials:

```bash
cp .env.example .env
```

### 4. Set Up the Database

Run the database setup script to create your schema and seed data:

```bash
pnpm db:setup
```

Or run migrations and seeding separately:

```bash
pnpm db:migrate
pnpm db:seed
```

This will create a default user and team:
- **Email:** `test@test.com`
- **Password:** `admin123`

### 5. Run Locally

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 6. Stripe Webhooks (Development)

To test payment flows locally, use the Stripe CLI:

```bash
# Install Stripe CLI if you haven't
# https://docs.stripe.com/stripe-cli

# Login to your Stripe account
stripe login

# Forward webhooks to your local server
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

Copy the webhook signing secret output by the command and add it to your `.env` file as `STRIPE_WEBHOOK_SECRET`.

---

## 🧪 Testing Payments

Use Stripe's test card details to simulate payments:

| Field | Value |
|-------|-------|
| Card Number | `4242 4242 4242 4242` |
| Expiration | Any future date (e.g., `12/30`) |
| CVC | Any 3 digits (e.g., `123`) |
| ZIP | Any valid ZIP code |

---

## 🚀 Deployment

### Deploy to Vercel

1. **Push your code to GitHub:**
   ```bash
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/philipdaquin/launchkit.git
   git push -u origin main
   ```

2. **Connect to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Vercel will automatically detect Next.js

3. **Configure Environment Variables:**
   Add all environment variables in the Vercel dashboard:
   - Go to **Settings → Environment Variables**
   - Add each variable from your `.env` file

4. **Deploy:**
   - Click **Deploy** and wait for the build to complete

### Production Stripe Webhook

1. Go to [Stripe Dashboard → Developers → Webhooks](https://dashboard.stripe.com/test/webhooks)
2. Add endpoint: `https://your-domain.com/api/stripe/webhook`
3. Select events:
   - `checkout.session.completed`
   - `customer.subscription.created`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
   - `invoice.payment_succeeded`
   - `invoice.payment_failed`
4. Copy the **Signing Secret** and add it to Vercel as `STRIPE_WEBHOOK_SECRET`

### Database Migration (Production)

Run migrations on your production database:

```bash
pnpm db:migrate
```

Or use Neon's branch-based workflow for safer deployments.

---

## 📁 Project Structure

```
launchkit/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Auth routes (sign-in, sign-up)
│   ├── (dashboard)/       # Protected dashboard routes
│   ├── (marketing)/       # Public marketing pages
│   ├── api/               # API routes
│   └── layout.tsx         # Root layout
├── architecture/          # Architecture documentation
├── components/            # React components
│   ├── ui/                # shadcn/ui components
│   └── ...                # Feature-specific components
├── lib/                   # Utility functions
│   ├── db/                # Drizzle database client
│   ├── auth/              # Firebase authentication
│   ├── payments/          # Stripe integration
│   ├── email/             # Resend email service
│   └── services/          # Business logic services
└── public/                # Static assets
```

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

## 📄 License

MIT License - feel free to use this project for your own SaaS applications.

---

## 🙏 Acknowledgments

This project builds upon the excellent [Next.js SaaS Starter](https://github.com/nextjs-saas-starter) template.

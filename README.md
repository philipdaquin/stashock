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

## 🔍 SEO & Search Engine Indexing

LaunchKit comes with a comprehensive SEO setup to help your SaaS get indexed and rank well on search engines.

### What's Included

| Feature | Description |
|---------|-------------|
| **Dynamic Sitemap** | Auto-generated at `/sitemap.xml` listing all public pages |
| **Robots.txt** | Configured in `/public/robots.txt` to guide crawlers |
| **Metadata** | Page-specific titles, descriptions, and canonical URLs |
| **OpenGraph & Twitter Cards** | Rich social previews when links are shared |
| **JSON-LD Structured Data** | Organization, WebSite, FAQ, and SoftwareApplication schemas |
| **PWA Manifest** | Installable as an app with `/public/manifest.json` |

### JSON-LD Schemas Added

- **Organization** - Your brand identity for search results
- **WebSite** with SearchAction - Enables site search in Google
- **FAQPage** - FAQ rich results on the landing page
- **SoftwareApplication** - Pricing page rich results in Google

### What You Need to Do

1. **Create an OG Image** - Add your branded image at `/public/og-image.png` (1200x630px)
   - This appears when links are shared on social media
   - Use the design tool of your choice (Figma, Canva, etc.)

2. **Update Organization Details** - Edit these in `/app/layout.tsx`:
   - Replace `LaunchKit` with your product name
   - Update social media links in the `sameAs` array
   - Update the `BASE_URL` environment variable for production

3. **Add Google Search Console Verification** - Replace the placeholder in `/app/layout.tsx`:
   ```
   verification: {
     google: 'your-google-site-verification-code',
   }
   ```
   Get your verification code from [Google Search Console](https://search.google.com/search-console).

4. **Update Social Handles** - Update Twitter creator in `/app/layout.tsx`:
   ```
   twitter: {
     creator: '@yourhandle',
   }
   ```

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

### 5. Start the Database with Docker

Before running the app, you need Docker running on your machine. This starts the local services (like PostgreSQL) that the app depends on:

```bash
docker-compose up -d
```

### 6. Initialize the Database

Run the database setup script to create your schema and seed data:

```bash
pnpm db:setup
```

This script creates your database tables and adds some initial test data.

### 7. Run Locally

```bash
pnpm build
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🐳 First Time Setup (Step-by-Step)

If you're new to SaaS development and have never worked with a codebase before, follow this guide in order. It helps you set everything up properly before touching any production services.

### Step 1: Set Up Firebase Authentication

Firebase handles user authentication (signing in with Google, Apple, or email).

1. Go to [firebase.google.com](https://firebase.google.com) and create a new project
2. In the left sidebar, click **Build → Authentication**, then click **Get started**
3. Enable these sign-in methods:
   - **Email/Password** (toggle to ON)
   - **Google** (toggle to ON, then configure OAuth consent)
   - **Apple** (if you want Apple sign-in)
4. Go to **Project Settings → General → Your apps** and copy your Firebase config
5. Create OAuth credentials:
   - **Google**: Go to [Google Cloud Console](https://console.cloud.google.com/) → APIs & Services → Credentials
   - **Apple**: Go to [Apple Developer Portal](https://developer.apple.com/)
   - rename the firebase credentials as firebase-crendentials.json and make sure this is on .gitignore (THIS IS important for security)

Add all these Firebase values to your `.env` file (see the Environment Variables section above).

### Step 2: Start Docker

Docker runs the local database and other services. Make sure Docker Desktop is installed and running on your computer, then:

```bash
docker-compose up -d
```

This starts all the services your app needs in the background.

### Step 3: Initialize the Database

The database needs to be set up before you can use the app. Run:

```bash
pnpm db:setup
```

This creates all the necessary tables and seed data. 

The other scripts in the `db-scripts` folder are for **production migrations only** - don't run those locally unless you know what you're doing.

### Step 4: Build and Run the App

```bash
pnpm build
pnpm dev
```

Your app is now running at `http://localhost:3000`.

---

## 💳 Testing Stripe Checkout

To test payments on your local machine:

1. Get your Stripe API keys from [stripe.com](https://stripe.com) → Developers → API keys
2. Add them to your `.env`:
   ```
   STRIPE_SECRET_KEY=sk_test_...
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
   ```
3. Install the Stripe CLI and forward webhooks to your local machine:
   ```bash
   stripe login
   stripe listen --forward-to localhost:3000/api/stripe/webhook
   ```
4. Copy the webhook signing secret (looks like `whsec_...`) and add it to your `.env` as `STRIPE_WEBHOOK_SECRET`

Use Stripe's test card: `4242 4242 4242 4242` with any future expiry and any 3-digit CVC.

---

## 🗃️ Migrating Your Database Schema

When you make changes to the database structure (adding tables, modifying columns, etc.), you need to "migrate" those changes to your database.

### Migrating Locally

1. Make your schema changes in the `lib/db/schema` folder
2. Generate the migration:
   ```bash
   pnpm db:generate
   ```
3. Apply the migration:
   ```bash
   pnpm db:setup
   ```

### Migrating to Production

After you've tested your changes locally, you can apply them to your live production database. There are two scripts for this:

1. **`migrate-prod-seq.sh`** - Runs migrations **sequentially** from oldest to latest. Use this if you have multiple migration files and need to apply them in order.

2. **`migrate-to-prod.sh`** - Applies only the **latest** migration to your production database.

**Important:** Before running either script, open it and replace the `DATABASE_URL` placeholder with your **real production database URL** from Neon.

NEVER run database migrations without a backup! Neon provides branching so you can test migrations safely before applying them to your main branch.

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

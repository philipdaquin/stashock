# UX Documentation

## Information Architecture

### Site Structure Overview

```
app/
├── (marketing)/                    # Public marketing pages
│   └── page.tsx                  # Landing page
├── (login)/                       # Authentication flows
│   ├── sign-in/page.tsx          # Firebase sign in
│   ├── sign-up/page.tsx          # Firebase sign up  
│   └── firebase-login.tsx        # Shared Firebase auth component
├── (dashboard)/                   # Protected app pages
│   ├── dashboard/                # Dashboard section
│   │   ├── page.tsx             # Dashboard overview
│   │   ├── layout.tsx           # Dashboard layout with sidebar
│   │   ├── general/page.tsx      # Profile settings
│   │   ├── security/page.tsx     # Security settings
│   │   ├── billing/page.tsx      # Subscription management
│   │   ├── settings/page.tsx     # Team settings
│   │   └── activity/page.tsx     # Activity logs
│   ├── pricing/page.tsx          # Pricing page
│   └── terminal.tsx              # Terminal component
├── billing/                       # Billing callback pages
│   ├── success/page.tsx          # Checkout success
│   └── cancel/page.tsx           # Checkout cancel
├── api/                          # API routes
│   ├── auth/                    # Auth API routes
│   ├── stripe/                  # Stripe API routes
│   ├── team/                    # Team API routes
│   └── user/                    # User API routes
├── page.tsx                      # Root landing page (marketing)
├── layout.tsx                   # Root layout
├── error/page.tsx               # Error page
├── not-found.tsx                # 404 page
├── verify-email/page.tsx        # Email verification
├── reset-password/page.tsx       # Password reset
└── forgot-password/page.tsx      # Forgot password
```

---

## User Flows

### 1. Authentication Flow

```mermaid
flowchart TD
    Start([Landing Page]) --> SignIn{Sign In?}
    
    SignIn -->|Yes| SignInPage[/sign-in]
    SignIn -->|No| SignUpPage[/sign-up]
    
    SignInPage --> FirebaseAuth[Firebase Login]
    SignUpPage --> FirebaseAuth
    
    FirebaseAuth -->|Email/Password| EmailForm[Enter email + password]
    FirebaseAuth -->|Google| GoogleAuth[Google OAuth]
    FirebaseAuth -->|Apple| AppleAuth[Apple OAuth]
    
    EmailForm -->|Success| SetSession[Set session via /api/auth/login]
    GoogleAuth --> SetSession
    AppleAuth --> SetSession
    
    SetSession -->|Has team| Dashboard[/dashboard]
    SetSession -->|New user| Onboarding[/onboarding]
    
    SignInPage -->|No account| SignUpPage
    SignUpPage -->|Has account| SignInPage
```

### 2. New User Onboarding Flow

```mermaid
flowchart LR
    subgraph Onboarding[/onboarding]
        Step1[Step 1: Complete Profile]
        Step2[Step 2: Review Billing]
        Step3[Step 3: Set Security]
    end
    
    Step1 -->|Open| General[/dashboard/general]
    Step2 -->|Open| Billing[/dashboard/billing]
    Step3 -->|Open| Security[/dashboard/security]
    
    Step1 -.->|Complete| Step2
    Step2 -.->|Complete| Step3
    Step3 -.->|Complete| Dashboard[/dashboard]
    
    General -->|Save| Onboarding
    Billing -->|Save| Onboarding
    Security -->|Save| Onboarding
```

### 3. Checkout Flow (Stripe)

```mermaid
flowchart TD
    Start([User]) --> Pricing[/pricing]
    
    Pricing -->|Select Plan| CheckoutForm[Submit checkout]
    CheckoutForm --> StripeCheckout[Stripe Checkout Session]
    
    StripeCheckout -->|Success| Success[/billing/success]
    StripeCheckout -->|Cancel| Cancel[/billing/cancel]
    
    Success -->|Sync| SyncSession[Sync checkout session]
    SyncSession -->|Update team| DB[(Database)]
    
    Success -->|Go to| Billing[/dashboard/billing]
    Cancel -->|Back to| Pricing
    Cancel -->|Try again| Pricing
```

### 4. Dashboard Navigation Flow

```mermaid
flowchart TD
    Dashboard[/dashboard] --> Sidebar[Dashboard Sidebar]
    
    Sidebar --> Overview[Overview<br/>/dashboard]
    Sidebar --> OnboardingLink[Onboarding<br/>/onboarding]
    Sidebar --> BillingLink[Billing<br/>/dashboard/billing]
    Sidebar --> SettingsLink[Settings<br/>/dashboard/settings]
    Sidebar --> ActivityLink[Activity<br/>/dashboard/activity]
    Sidebar --> SecurityLink[Security<br/>/dashboard/security]
    
    Overview -->|Overview page| Dashboard
    OnboardingLink -->|Onboarding checklist| OnboardingPage[/onboarding]
    BillingLink -->|Subscription UI| BillingPage[/dashboard/billing]
    SettingsLink -->|Team settings| SettingsPage[/dashboard/settings]
    ActivityLink -->|Activity logs| ActivityPage[/dashboard/activity]
    SecurityLink -->|Security settings| SecurityPage[/dashboard/security]
    
    BillingPage -->|Manage| Portal[Customer Portal]
    BillingPage -->|Upgrade| Pricing[/pricing]
```

### 5. Password Reset Flow

```mermaid
flowchart TD
    Start([Login Page]) -->|Forgot password| ForgotPassword[/forgot-password]
    
    ForgotPassword -->|Submit email| SendReset[Send reset email<br/>via Resend]
    SendReset -->|Email sent| CheckEmail[Check email]
    
    CheckEmail -->|Click link| ResetPassword[/reset-password]
    ResetPassword -->|Enter new password| SavePassword[Save new password]
    SavePassword -->|Redirect| SignIn[/sign-in]
    
    CheckEmail -->|No email| ForgotPassword
```

---

## Page Map

### Public Pages (No Auth Required)

| Page | Path | Purpose | Links To |
|------|------|---------|----------|
| Landing | `/` | Marketing homepage | `/sign-in`, `/sign-up`, `/pricing`, `/privacy`, `/terms` |
| Sign In | `/sign-in` | Firebase authentication | `/sign-up`, `/dashboard`, `/forgot-password` |
| Sign Up | `/sign-up` | Firebase registration | `/sign-in`, `/dashboard`, `/onboarding` |
| Pricing | `/pricing` | Plan selection | `/sign-in` (checkout) |
| Privacy | `/privacy` | Privacy policy | `/` |
| Terms | `/terms` | Terms of service | `/` |
| Forgot Password | `/forgot-password` | Password recovery | `/reset-password` |
| Reset Password | `/reset-password` | New password entry | `/sign-in` |
| Verify Email | `/verify-email` | Email verification | `/dashboard` |
| Billing Success | `/billing/success` | Post-checkout success | `/dashboard/billing` |
| Billing Cancel | `/billing/cancel` | Post-checkout cancel | `/pricing` |

### Protected Pages (Auth Required via Middleware)

| Page | Path | Purpose | Links To |
|------|------|---------|----------|
| Dashboard | `/dashboard` | Main dashboard | All dashboard sub-pages |
| Dashboard General | `/dashboard/general` | Profile settings | `/onboarding` |
| Dashboard Billing | `/dashboard/billing` | Subscription management | `/pricing`, `/dashboard` |
| Dashboard Settings | `/dashboard/settings` | Team settings | `/dashboard` |
| Dashboard Activity | `/dashboard/activity` | Activity logs | `/dashboard` |
| Dashboard Security | `/dashboard/security` | Security settings | `/dashboard` |
| Onboarding | `/onboarding` | New user checklist | `/dashboard/general`, `/dashboard/billing`, `/dashboard/security` |

---

## Navigation Connections

### Landing Page Navigation

```
/ (Landing Page)
├── Navbar
│   ├── Sign In → /sign-in
│   └── Get Started → /pricing (external Stripe link)
├── Hero Section
│   ├── Get Started → /pricing
│   └── Watch Demo → (external)
├── Features → (scroll to #features)
├── Pricing → (scroll to #pricing)
├── FAQ → (scroll to #faq)
└── Footer
    ├── Privacy → /privacy
    └── Terms → /terms
```

### Sign In/Sign Up Navigation

```
/sign-in and /sign-up
├── Firebase Auth Component
│   ├── Continue with Google → OAuth → /dashboard or /onboarding
│   ├── Continue with Apple → OAuth → /dashboard or /onboarding
│   └── Email/Password → /dashboard or /onboarding
├── Toggle Link
│   ├── "New to platform?" → /sign-up
│   └── "Already have account?" → /sign-in
└── Forgot Password (sign-in only)
    └── → /forgot-password
```

### Dashboard Sidebar Navigation

```
/dashboard layout (sidebar)
├── Overview → /dashboard
├── Onboarding → /onboarding
├── Billing → /dashboard/billing
├── Settings → /dashboard/settings
├── Activity → /dashboard/activity
└── Security → /dashboard/security
```

### Billing Flow Navigation

```
/pricing
└── Select Plan → Stripe Checkout → 
    ├── Success → /billing/success → /dashboard/billing
    └── Cancel → /billing/cancel → /pricing

/dashboard/billing
├── Manage Billing → Customer Portal (Stripe)
└── Upgrade Plan → /pricing
```

---

## Page Hierarchy

```mermaid
graph TD
    Root[app/layout.tsx]
    
    Root --> Marketing[Marketing]
    Root --> Auth[Auth]
    Root --> Protected[Protected App]
    Root --> PublicUtility[Public Utility]
    
    Marketing --> Landing[/]
    
    Auth --> SignIn[/sign-in]
    Auth --> SignUp[/sign-up]
    Auth --> ForgotPassword[/forgot-password]
    Auth --> ResetPassword[/reset-password]
    Auth --> VerifyEmail[/verify-email]
    
    Protected --> DashboardLayout[Dashboard Layout]
    Protected --> Onboarding[/onboarding]
    Protected --> BillingPages[Billing Pages]
    
    DashboardLayout --> DashboardOverview[/dashboard]
    DashboardLayout --> DashboardGeneral[/dashboard/general]
    DashboardLayout --> DashboardBilling[/dashboard/billing]
    DashboardLayout --> DashboardSettings[/dashboard/settings]
    DashboardLayout --> DashboardActivity[/dashboard/activity]
    DashboardLayout --> DashboardSecurity[/dashboard/security]
    
    BillingPages --> BillingSuccess[/billing/success]
    BillingPages --> BillingCancel[/billing/cancel]
    
    PublicUtility --> Privacy[/privacy]
    PublicUtility --> Terms[/terms]
    PublicUtility --> Error[/error]
    PublicUtility --> NotFound[404]
```

---

## Redirect Flows

### Auth Middleware Redirects

| Condition | Redirect To |
|-----------|-------------|
| Unauthenticated → `/dashboard/*` | `/sign-in?redirect=/dashboard` |
| Unauthenticated → `/onboarding` | `/sign-in?redirect=/onboarding` |
| Authenticated → `/sign-in` | `/dashboard` |
| Authenticated → `/sign-up` | `/dashboard` |
| Authenticated → `/onboarding` (has team) | `/dashboard` |

### Checkout Redirects

| Condition | Redirect To |
|-----------|-------------|
| Checkout success | `/billing/success?session_id={id}` |
| Checkout cancel | `/billing/cancel` |
| No session_id | `/billing/cancel` |
| Sync failure | `/billing/cancel` |

---

## URL Query Parameters

| Page | Parameters | Purpose |
|------|------------|---------|
| `/sign-in` | `redirect` | Post-login redirect URL |
| `/sign-in` | `priceId` | Stripe price for checkout |
| `/sign-up` | `redirect` | Post-signup redirect URL |
| `/sign-up` | `priceId` | Stripe price for checkout |
| `/sign-up` | `inviteId` | Team invitation ID |
| `/billing/success` | `session_id` | Stripe checkout session ID |
| `/reset-password` | `oobCode` | Firebase reset code |
| `/verify-email` | `oobCode` | Firebase verification code |

---

## Component States

### Sidebar Navigation States

| State | Appearance |
|-------|------------|
| Default | Gray text, transparent bg |
| Hover | Slightly darker bg |
| Active | Bold text, light gray bg |
| Mobile | Hidden by default, toggle with hamburger menu |

### Dashboard Pages

| Page | Content Source |
|------|----------------|
| `/dashboard` | Overview stats and quick links |
| `/dashboard/general` | User profile form |
| `/dashboard/billing` | Subscription status, portal link, upgrade CTA |
| `/dashboard/settings` | Team name, member list, invitation form |
| `/dashboard/activity` | Paginated activity log table |
| `/dashboard/security` | Password change form, session info |

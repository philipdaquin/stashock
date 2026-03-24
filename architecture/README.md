# LaunchKit Architecture Documentation

> Note: These diagrams can be rendered in GitHub, GitLab, Notion, or any Mermaid-compatible viewer.

## Higher Level Design

### High Level Diagram Overview

```mermaid
flowchart TB
    subgraph Client["CLIENT LAYER"]
        direction LR
        LP[Landing Page]
        DB[Dashboard]
        Auth[Auth Pages]
    end

    subgraph NextJS["NEXT.JS APP ROUTER"]
        direction LR
        MW[Middleware]
        SA[Server Actions]
        SC[Server Components]
    end

    subgraph Config["CONFIG LAYER"]
        direction LR
        ENV[Environment Variables]
        CFG[Config Module]
    end

    subgraph Services["SERVICE LAYER"]
        direction LR
        AuthM[Auth Module]
        UserS[User Service]
        StripeM[Stripe Module]
        EmailM[Email Module]
    end

    subgraph Repositories["REPOSITORY LAYER"]
        direction LR
        UserR[User Repository]
        TeamR[Team Repository]
    end

    subgraph Data["DATA LAYER"]
        direction LR
        ORM[Drizzle ORM]
        DB[(PostgreSQL)]
    end

    Client --> NextJS
    NextJS --> Services
    Services --> Repositories
    Repositories --> Data
    Config --> Services
    Config --> Repositories
    Config --> Data
```

### Technology Stack Summary

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 14+ (App Router), React, Tailwind CSS, shadcn/ui |
| Authentication | Firebase Auth (Admin + Client SDKs) |
| Database | PostgreSQL (Neon) + Drizzle ORM |
| Payments | Stripe |
| Email | Resend |
| State Management | React Server Components + React Hook Form |
| Configuration | Centralized config module (config/config.ts) |

### Architecture Principles

1. **Single Source of Truth for Config** - All environment variables are accessed exclusively through `config/config.ts`
2. **Repository Pattern** - All database access goes through repositories (User, Team)
3. **Service Layer** - Business logic lives in services, which delegate data access to repositories
4. **Separation of Concerns** - Services handle business logic, repositories handle data access, config handles environment variables

### System Components

1. **Authentication System** - Firebase Auth for identity management
2. **Team Management** - Team creation, RBAC, invitations
3. **Subscription Management** - Stripe integration, webhooks
4. **Activity Logging** - User action tracking, audit trail

### Back of the Envelope Estimation

| Metric | Value | Notes |
|--------|-------|-------|
| **Database Tables** | 5 | users, teams, team_members, invitations, activity_logs |
| **API Routes** | 8+ | auth, stripe webhooks, resend webhooks |
| **Dashboard Pages** | 6 | general, security, billing, settings, activity, pricing |
| **Server Actions** | 10+ | Auth, Team, User, Subscription operations |
| **Authentication Providers** | 3 | Email/Password, Google, Apple |
| **Services** | 4 | Auth, User, Stripe, Email modules |
| **Repositories** | 2 | User, Team repositories |

---

## Lower Level Design

### Use Case Diagram

```mermaid
graph TD
    User --> SignUp[Sign Up]
    User --> SignIn[Sign In]
    User --> ViewLanding[View Landing]
    
    SignUp --> AuthUser{Authenticated User}
    SignIn --> AuthUser
    
    AuthUser --> Dashboard[Dashboard]
    AuthUser --> ManageTeam[Manage Team]
    AuthUser --> Subscription[Subscription]
    
    ManageTeam --> Invite[Invite Member]
    ManageTeam --> Accept[Accept Invitation]
    ManageTeam --> Remove[Remove Member]
    
    Subscription --> Upgrade[Upgrade Plan]
    Subscription --> Cancel[Cancel Plan]
```

### Architecture Flow

```mermaid
flowchart TD
    subgraph API["API Routes / Server Actions"]
        AR[API Routes]
        SA[Server Actions]
    end

    subgraph Services["Service Layer"]
        AuthM[Auth Module<br/>lib/auth/]
        UserS[User Service<br/>lib/services/]
        StripeM[Stripe Module<br/>lib/payments/]
        EmailM[Email Module<br/>lib/email/]
    end

    subgraph Repositories["Repository Layer"]
        UserR[User Repository<br/>lib/repositories/]
        TeamR[Team Repository<br/>lib/repositories/]
    end

    subgraph Data["Data Layer"]
        Drizzle[Drizzle ORM]
        Schema[Schema Definitions]
    end

    subgraph External["External Services"]
        Firebase[Firebase Auth]
        Stripe[Stripe API]
        Resend[Resend API]
    end

    subgraph Config["Configuration"]
        Config[Config Module<br/>config/config.ts]
        Env[Environment Variables]
    end

    AR --> Services
    SA --> Services
    Services --> Repositories
    Repositories --> Data
    Data --> Drizzle
    Config --> Services
    Config --> Repositories
    Config --> Drizzle
    Services --> External
    External --> Firebase
    External --> Stripe
    External --> Resend
```

### API Design

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/auth/callback` | Firebase auth callback |
| POST | `/api/auth/signout` | Sign out user |
| POST | `/api/stripe/webhook` | Stripe webhook handler |
| POST | `/api/stripe/checkout` | Create checkout session |
| POST | `/api/stripe/portal` | Create customer portal session |
| POST | `/api/resend/webhook` | Resend webhook handler |

### Database Schema (ERD)

```mermaid
erDiagram
    USERS {
        int id PK
        string firebase_uid
        string name
        string email
        string password_hash
        string auth_provider
        boolean email_verified
        text photo_url
        string role
        timestamp created_at
        timestamp updated_at
        timestamp deleted_at
    }
    
    TEAMS {
        int id PK
        string name
        timestamp created_at
        timestamp updated_at
        string stripe_customer_id
        string stripe_subscription_id
        string stripe_product_id
        string plan_name
        string subscription_status
    }
    
    TEAM_MEMBERS {
        int id PK
        int user_id FK
        int team_id FK
        string role
        timestamp joined_at
    }
    
    INVITATIONS {
        int id PK
        int team_id FK
        string email
        string role
        int invited_by FK
        timestamp invited_at
        string status
    }
    
    ACTIVITY_LOGS {
        int id PK
        int team_id FK
        int user_id FK
        text action
        timestamp timestamp
        string ip_address
    }
    
    USERS ||--o{ TEAM_MEMBERS : "members"
    TEAMS ||--o{ TEAM_MEMBERS : "members"
    USERS ||--o{ INVITATIONS : "sent"
    TEAMS ||--o{ INVITATIONS : "invitations"
    TEAMS ||--o{ ACTIVITY_LOGS : "logs"
    USERS ||--o{ ACTIVITY_LOGS : "logs"
```

### Activity Diagram - User Registration Flow

```mermaid
flowchart TD
    Start([Start]) --> FillForm[Fill Registration Form]
    FillForm --> Validate[Validate Input]
    
    Validate -->|Invalid| ShowError[Show Error]
    ShowError --> FillForm
    
    Validate -->|Valid| CreateFirebase[Create Firebase User]
    CreateFirebase --> CreateTeam[Create Team via TeamRepository]
    CreateTeam --> CreateUser[Create User via UserRepository]
    CreateUser --> SendWelcome[Send Welcome Email via Email Module]
    SendWelcome --> Redirect[Redirect to Dashboard]
    Redirect --> End([End])
```

### Sequential Diagram - Team Invitation Flow

```mermaid
sequenceDiagram
    participant Owner
    participant Dashboard
    participant Server
    participant TeamRepo[Team Repository]
    participant Database
    participant Resend

    Owner->>Dashboard: 1. Click "Invite"
    Dashboard->>Owner: 2. Show Invite Form
    Owner->>Dashboard: 3. Fill & Submit
    Dashboard->>Server: 4. Create Invitation
    Server->>TeamRepo: 5. INSERT invitation
    TeamRepo->>Database: 6. INSERT invitation
    Database-->>TeamRepo: 7. Return invitation
    TeamRepo-->>Server: 8. Return invitation
    Server->>Resend: 9. Send invite email
    Resend-->>Owner: 10. Deliver email
    Dashboard-->>Owner: 11. Show success
```

---

## Frontend System Design

### Component Hierarchy Diagram

```mermaid
graph TD
    Root[app/layout.tsx] --> Nav[Navbar]
    Root --> Footer[Footer]
    Root --> Providers[Providers]
    
    subgraph Marketing["(marketing)"]
        M1[Landing Page]
        M2[Pricing]
        M3[Terms]
        M4[Privacy]
    end
    
    subgraph Login["(login)"]
        L1[Login]
        L2[Signup]
        L3[Forgot Password]
        L4[Reset Password]
        L5[Verify Email]
    end
    
    subgraph Dashboard["(dashboard)"]
        D1[Dashboard Layout]
        D1 --> Sidebar[Sidebar]
        D1 --> Header[Header]
        
        D2[General - Profile]
        D3[Security - Password]
        D4[Billing - Subscription]
        D5[Settings - Team]
        D6[Activity - Logs]
    end
    
    Root --> Marketing
    Root --> Login
    Root --> Dashboard
```

### State Diagrams

#### Authentication State Machine

```mermaid
stateDiagram-v2
    [*] --> Loading
    Loading --> Unauthenticated
    
    Unauthenticated --> LoginPage: Login
    Unauthenticated --> SignupPage: Signup
    Unauthenticated --> VerifyEmail: Verify
    Unauthenticated --> ResetPassword: Reset
    
    LoginPage --> Unauthenticated: Cancel
    SignupPage --> Unauthenticated: Cancel
    
    LoginPage --> Authenticated: Success
    SignupPage --> Authenticated: Success
    
    Authenticated --> Owner: role=owner
    Authenticated --> Member: role=member
    
    Authenticated --> Unauthenticated: Sign out
    VerifyEmail --> Authenticated: Verified
    ResetPassword --> Unauthenticated: Reset
```

#### Subscription State Machine

```mermaid
stateDiagram-v2
    [*] --> None
    
    None --> Trial: Start trial
    Trial --> Active: Trial ends
    Active --> Active: Upgrade
    Active --> PastDue: Payment fails
    Active --> Canceled: Cancel
    
    PastDue --> Active: Payment succeeds
    PastDue --> Incomplete: Fix payment
    Incomplete --> Active: Success
    
    Canceled --> [*]
    Active --> [*]
```

### Data Flow Diagram

```mermaid
flowchart LR
    subgraph Frontend
        FirebaseClient[Firebase Client]
        ClientComp[Client Components]
    end
    
    subgraph Backend
        ServerActions[Server Actions]
        Zod[Zod Validation]
        AuthCheck[Auth Check]
    end
    
    subgraph ServiceLayer["Service Layer"]
        UserService[User Service]
        StripeModule[Stripe Module]
        EmailModule[Email Module]
    end
    
    subgraph RepositoryLayer["Repository Layer"]
        UserRepo[User Repository]
        TeamRepo[Team Repository]
    end
    
    subgraph Database
        Drizzle[Drizzle ORM]
        Postgres[(PostgreSQL)]
    end
    
    FirebaseClient <--> ClientComp
    ClientComp --> ServerActions
    ServerActions --> Zod
    Zod --> AuthCheck
    AuthCheck --> UserService
    UserService --> UserRepo
    UserRepo --> TeamRepo
    TeamRepo --> Drizzle
    Drizzle --> Postgres
    StripeModule --> TeamRepo
    EmailModule --> UserRepo
```

### API Sequence Diagram - Stripe Checkout

```mermaid
sequenceDiagram
    participant User
    participant Dashboard
    participant Server
    participant Stripe
    participant TeamRepo[Team Repository]
    participant Database

    User->>Dashboard: 1. Click Upgrade
    Dashboard->>User: 2. Select Plan
    User->>Dashboard: 3. Submit
    Dashboard->>Server: 4. Create Checkout Session
    Server->>Stripe: 5. Create session
    Stripe-->>Server: 6. Session URL
    Server-->>Dashboard: 7. Redirect URL
    Dashboard->>User: 8. Redirect to Stripe
    
    User->>Stripe: 9. Complete Payment
    Stripe-->>Server: 10. Webhook
    Server->>TeamRepo: 11. Update team subscription
    TeamRepo->>Database: 12. UPDATE teams
    Database-->>TeamRepo: 13. Confirm
    TeamRepo-->>Server: 14. Acknowledge
```

### Entity Relationship Diagram (Frontend)

```mermaid
graph TD
    subgraph Contexts
        UC[UserContext]
        TC[TeamContext]
    end
    
    subgraph UserContext
        U1[user]
        U2[loading]
        U3[session]
    end
    
    subgraph TeamContext
        T1[team]
        T2[members]
        T3[role]
    end
    
    subgraph AuthenticatedUser
        AU[id]
        AU2[email]
        AU3[name]
        AU4[photoURL]
        AU5[role]
        AU6[teamId]
    end
    
    UC --> U1
    UC --> U2
    UC --> U3
    
    TC --> T1
    TC --> T2
    TC --> T3
    
    U1 --> AU
    T1 --> AU
```

---

## Configuration & Environment

### Environment Variables Reference

All environment variables are accessed exclusively through `config/config.ts`. No module should access `process.env` directly.

| Variable | Config Property | Required |
|----------|-----------------|----------|
| `DATABASE_URL` | `Env.databaseUrl` | Yes |
| `DATABASE_URL_LOCAL` | `Env.databaseUrlLocal` | No |
| `DATABASE_URL_PROD` | `Env.databaseUrlProduction` | No |
| `DATABASE_TARGET` | `Env.databaseTarget` | No |
| `POSTGRES_URL` | `Env.databaseUrl` | Yes |
| `NEXT_PUBLIC_FIREBASE_*` | `Env.firebasePublicConfig.*` | Yes |
| `FIREBASE_PROJECT_ID` | `Env.firebaseProjectId` | Yes |
| `FIREBASE_CLIENT_EMAIL` | `Env.firebaseClientEmail` | Yes |
| `FIREBASE_PRIVATE_KEY` | `Env.firebasePrivateKey` | Yes |
| `AUTH_SECRET` | `Env.authSecret` | Yes |
| `STRIPE_SECRET_KEY` | `Env.stripeSecretKey` | Yes |
| `STRIPE_WEBHOOK_SECRET` | `Env.stripeWebhookSecret` | Yes |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | via Env | Yes |
| `RESEND_API_KEY` | `Env.resendApiKey` | No |
| `EMAIL_FROM` | `Env.emailFrom` | No |
| `BASE_URL` | `Env.baseUrl` | Yes |
| `NEXT_PUBLIC_APP_URL` | `Env.publicAppUrl` | Yes |

### Config Module API

```typescript
// Access patterns
Env.authSecret              // string - required
Env.stripeSecretKey         // string | undefined
Env.baseUrl                 // string
Env.firebasePublicConfig    // { apiKey, authDomain, ... }
Env.databaseUrl             // string | undefined
Env.isProduction            // boolean
```

---

## File Structure

```
launchkit/
├── app/                          # Next.js App Router
│   ├── (dashboard)/              # Protected dashboard routes
│   │   ├── actions.ts            # Dashboard server actions
│   │   └──...
│   ├── (login)/                  # Auth routes
│   │   ├── actions.ts            # Login/signup server actions
│   │   └──...
│   ├── (marketing)/              # Public pages
│   ├── api/                      # API routes
│   │   ├── auth/                 # Auth API routes
│   │   ├── stripe/               # Stripe API routes
│   │   ├── team/                 # Team API routes
│   │   └── user/                 # User API routes
│   └── layout.tsx
├── architecture/                 # This documentation
├── components/                   # React components
├── config/                       # Configuration layer
│   └── config.ts                 # Centralized env access
├── lib/                          # Core libraries
│   ├── auth/                     # Authentication module
│   │   ├── firebase.ts           # Firebase Admin SDK
│   │   ├── firebase-client.ts     # Firebase Client SDK
│   │   ├── session.ts             # JWT session handling
│   │   └── session-firebase.ts   # Firebase session handling
│   ├── db/                       # Database layer
│   │   ├── schema.ts             # Drizzle schema definitions
│   │   ├── drizzle.ts            # Database connection
│   │   ├── queries.ts            # Query helpers
│   │   ├── seed.ts               # Database seeding
│   │   └── setup.ts              # Database setup
│   ├── email/                    # Email module
│   │   └── resend.ts             # Resend integration
│   ├── payments/                 # Payments module
│   │   ├── stripe.ts             # Stripe integration
│   │   ├── checkout.ts           # Checkout helpers
│   │   └── actions.ts            # Payment server actions
│   ├── repositories/             # Repository layer
│   │   ├── shared.ts             # Base repository class
│   │   ├── user-repository.ts     # User data access
│   │   └── team-repository.ts    # Team data access
│   ├── services/                 # Service layer
│   │   └── user-service.ts       # User business logic
│   ├── middleware.ts             # Next.js middleware
│   └── utils.ts                  # Utility functions
├── db-scripts/                   # Database scripts
├── public/                       # Static assets
└── README.md                      # Project overview
```

---

## Module Responsibilities

### Config Layer (`config/config.ts`)
- Loads and validates environment variables
- Exposes typed getters for all configuration values
- Single source of truth for all env access

### Auth Module (`lib/auth/`)
- **firebase.ts** - Firebase Admin SDK initialization and operations
- **firebase-client.ts** - Firebase Client SDK for browser
- **session.ts** - JWT-based session handling (password auth)
- **session-firebase.ts** - Firebase session cookie handling

### Services (`lib/services/`)
- **user-service.ts** - User registration, profile management, team creation
- Contains business logic only
- Delegates all database access to repositories

### Repositories (`lib/repositories/`)
- **user-repository.ts** - User CRUD operations, queries
- **team-repository.ts** - Team CRUD, membership, subscription updates
- Single source of truth for database access
- No business logic, only data access

### Payments Module (`lib/payments/`)
- **stripe.ts** - Stripe API integration, checkout sessions, webhooks
- **checkout.ts** - Checkout session sync helpers

### Email Module (`lib/email/`)
- **resend.ts** - Email sending via Resend API

### Database Layer (`lib/db/`)
- **schema.ts** - Drizzle ORM table definitions
- **drizzle.ts** - Database connection management
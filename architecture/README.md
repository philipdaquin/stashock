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

    subgraph Services["SERVICE LAYER"]
        direction LR
        AuthS[Auth Service]
        UserS[User Service]
        StripeS[Stripe Service]
        EmailS[Email Service]
    end

    subgraph Data["DATA LAYER"]
        DB[(PostgreSQL + Drizzle)]
    end

    Client --> NextJS
    NextJS --> Services
    Services --> Data
```

### Technology Stack Summary

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 14+ (App Router), React, Tailwind CSS, shadcn/ui |
| Authentication | Firebase Auth |
| Database | PostgreSQL (Neon) + Drizzle ORM |
| Payments | Stripe |
| Email | Resend |
| State Management | React Server Components + React Hook Form |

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
        string role
        timestamp created_at
    }
    
    TEAMS {
        int id PK
        string name
        string stripe_customer_id
        string stripe_subscription_id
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
    
    USERS ||--o{ TEAM_MEMBERS : ""
    TEAMS ||--o{ TEAM_MEMBERS : ""
    USERS ||--o{ INVITATIONS : ""
    TEAMS ||--o{ INVITATIONS : ""
    TEAMS ||--o{ ACTIVITY_LOGS : ""
    USERS ||--o{ ACTIVITY_LOGS : ""
```

### Activity Diagram - User Registration Flow

```mermaid
flowchart TD
    Start([Start]) --> FillForm[Fill Registration Form]
    FillForm --> Validate[Validate Input]
    
    Validate -->|Invalid| ShowError[Show Error]
    ShowError --> FillForm
    
    Validate -->|Valid| CreateFirebase[Create Firebase User]
    CreateFirebase --> CreateTeam[Create Team]
    CreateTeam --> CreateUser[Create User Record]
    CreateUser --> SendWelcome[Send Welcome Email]
    SendWelcome --> Redirect[Redirect to Dashboard]
    Redirect --> End([End])
```

### Sequential Diagram - Team Invitation Flow

```mermaid
sequenceDiagram
    participant Owner
    participant Dashboard
    participant Server
    participant Database
    participant Resend

    Owner->>Dashboard: 1. Click "Invite"
    Dashboard->>Owner: 2. Show Invite Form
    Owner->>Dashboard: 3. Fill & Submit
    Dashboard->>Server: 4. Create Invitation
    Server->>Database: 5. INSERT invitation
    Database-->>Server: 6. Return invitation
    Server->>Resend: 7. Send invite email
    Resend-->>Owner: 8. Deliver email
    Dashboard-->>Owner: 9. Show success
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
    
    subgraph Database
        Drizzle[Drizzle ORM]
        Postgres[(PostgreSQL)]
    end
    
    FirebaseClient <--> ClientComp
    ClientComp --> ServerActions
    ServerActions --> Zod
    Zod --> AuthCheck
    AuthCheck --> Drizzle
    Drizzle --> Postgres
```

### API Sequence Diagram - Stripe Checkout

```mermaid
sequenceDiagram
    participant User
    participant Dashboard
    participant Server
    participant Stripe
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
    Server->>Database: 11. Update team subscription
    Database-->>Server: 12. Confirm
    Server-->>Stripe: 13. Acknowledge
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

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | PostgreSQL connection string | Yes |
| `NEXT_PUBLIC_FIREBASE_*` | Firebase config (client) | Yes |
| `FIREBASE_*` | Firebase credentials (server) | Yes |
| `STRIPE_SECRET_KEY` | Stripe API key | Yes |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook signing secret | Yes |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe public key | Yes |
| `RESEND_API_KEY` | Resend API key | Yes |
| `NEXT_PUBLIC_APP_URL` | Application URL | Yes |

---

## File Structure

```
launchkit/
├── app/                    # Next.js App Router
│   ├── (dashboard)/       # Protected dashboard routes
│   ├── (login)/           # Auth routes
│   ├── (marketing)/       # Public pages
│   └── api/               # API routes
├── architecture/          # This documentation
├── components/            # React components
├── lib/                   # Core libraries
└── README.md              # Project overview
```
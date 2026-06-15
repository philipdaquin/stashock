# Stashock - Simple Inventory Tracker for DTC Sellers

**Stashock** is a simple inventory management app for small DTC sellers (Instagram/TikTok resellers, handmade product sellers) who track inventory in notes and spreadsheets.

## Problem Solved

DTC sellers struggle to:
- Find items in disorganized notes/spreadsheets
- Track purchase costs vs. sell prices
- See profit margins at a glance
- Know what's in stock

## Solution

**Stashock** gives you:
- ✅ One place to track all inventory
- ✅ Cost + sell price → auto-calculated margins
- ✅ Quick +/- quantity buttons
- ✅ Storage location tracking
- ✅ Profit dashboard

## Features

1. **Add Items** — name, SKU, category, location, cost, sell price
2. **Track Quantity** — +/- buttons for quick updates
3. **View Margins** — auto-calculated profit margin %
4. **Dashboard** — total items, total cost, potential value, potential profit
5. **Search** — find items by name, SKU, or category

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Database:** PostgreSQL (Neon)
- **ORM:** Drizzle
- **Auth:** Firebase
- **UI:** shadcn/ui + Tailwind

## Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/philipdaquin/stashock.git
cd stashock
```

### 2. Install dependencies

```bash
pnpm install
```

### 3. Set up environment

Copy `.env.example` to `.env` and fill in:

```env
# Firebase (create project at firebase.google.com)
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
FIREBASE_ADMIN_PRIVATE_KEY=...

# Database (Neon)
DATABASE_URL=...
```

### 4. Run the app

```bash
pnpm dev
```

Open http://localhost:3000

### 5. Set up database

Run the migration to create the `inventory_items` table:

```bash
pnpm db:migrate
```

Or manually run the SQL:

```bash
psql $DATABASE_URL -f lib/db/migrations/0001_stashock_inventory.sql
```

## Next Steps

- [ ] Add low stock alerts
- [ ] Export to CSV
- [ ] Barcode/SKU scanning
- [ ] Order history tracking
- [ ] Multi-location support

## License

MIT
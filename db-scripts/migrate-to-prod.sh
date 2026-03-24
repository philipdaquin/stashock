#!/bin/bash

# Exit on any error
set -e

if [ -f .env ]; then
  export $(grep -v '^#' .env | xargs)
fi

DATABASE_URL_PROD=$(grep 'DATABASE_URL_PROD' .env | cut -d '=' -f2-)

MIGRATIONS_DIR="./lib/db/migrations"

if [ -z "$DATABASE_URL_PROD" ]; then
  echo "DATABASE_URL_PROD is not set."
  exit 1
fi

# Step 1: Generate migrations using local DB
echo "Generating migrations against local DB..."
ENV=development npx drizzle-kit generate --config=drizzle.config.ts

# Step 2: Find the latest migration file
# Assumes files are named like 0000_*, 0001_*, etc., sorted by numeric prefix
LATEST_MIGRATION=$(ls -1 "$MIGRATIONS_DIR"/*.sql | sort -V | tail -n 1)

if [ -z "$LATEST_MIGRATION" ]; then
  echo "No migration files found in $MIGRATIONS_DIR"
  exit 1
fi

echo "Latest migration file: $LATEST_MIGRATION"

# Step 3: Apply the latest migration to Neon
echo "Applying migration to Neon..."
psql "$DATABASE_URL_PROD" -f "$LATEST_MIGRATION"

# Step 4: Verify (optional)
echo "Verifying schema on Neon..."
psql "$DATABASE_URL_PROD" -c "\dt"

echo "Migration completed successfully!"

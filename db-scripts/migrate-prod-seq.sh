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

# Step 2: Get all migration files in sorted order (0000_*, 0001_*, etc.)
MIGRATIONS=($(ls -1 "$MIGRATIONS_DIR"/*.sql | sort -V))

if [ ${#MIGRATIONS[@]} -eq 0 ]; then
  echo "No migration files found in $MIGRATIONS_DIR"
  exit 1
fi

echo "Found ${#MIGRATIONS[@]} migration files"

# Step 3: Apply each migration sequentially to Neon
echo "Applying migrations to Neon in sequence..."

for MIGRATION in "${MIGRATIONS[@]}"; do
  echo "Applying migration: $(basename "$MIGRATION")"
  psql "$DATABASE_URL_PROD" -f "$MIGRATION"
  echo "✅ Migration applied successfully"
done

# Step 4: Verify (optional)
echo "Verifying schema on Neon..."
psql "$DATABASE_URL_PROD" -c "\dt"

echo "All migrations completed successfully!"

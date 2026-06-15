-- Migration: Add inventory_items table for Stashock MVP
-- Created: 2026-06-15

CREATE TABLE IF NOT EXISTS "inventory_items" (
	"id" serial PRIMARY KEY NOT NULL,
	"team_id" integer NOT NULL,
	"name" varchar(255) NOT NULL,
	"sku" varchar(50),
	"description" text,
	"quantity" integer DEFAULT 0 NOT NULL,
	"cost_price_cents" integer DEFAULT 0 NOT NULL,
	"sell_price_cents" integer DEFAULT 0 NOT NULL,
	"category" varchar(100),
	"image_url" text,
	"location" varchar(100),
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);

-- Add foreign key constraint
DO $$ BEGIN
 ALTER TABLE "inventory_items" ADD CONSTRAINT "inventory_items_team_id_teams_id_fk" FOREIGN KEY ("team_id") REFERENCES "public"."teams"("id") ON DELETE no action ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;

-- Add indexes for common queries
CREATE INDEX IF NOT EXISTS "inventory_items_team_id_idx" ON "inventory_items"("team_id");
CREATE INDEX IF NOT EXISTS "inventory_items_sku_idx" ON "inventory_items"("sku");
CREATE INDEX IF NOT EXISTS "inventory_items_category_idx" ON "inventory_items"("category");
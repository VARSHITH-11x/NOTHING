/*
# NOTHING: app data tables

1. Purpose
NOTHING is a messaging front-end prototype. This migration creates the tables that
store the user's personal homepage data: daily goals, saved quotes, and widget
layout / display preferences. There is no authentication in this prototype, so all
data is single-tenant and intentionally shared: any visitor of this preview sees the
same workspace data (this mirrors how the app currently behaves with seeded mock data).
Quotes and facts catalogs themselves are static frontend content and are NOT stored
in the database - only the user's saved quotes are.

2. New Tables
- `app_user` (single row): the current standalone account profile.
  - `id` (uuid, primary key)
  - `display_name` (text, not null)
  - `username` (text, not null, unique)
  - `nothing_id` (text, not null, unique)
  - `bio` (text, empty default)
  - `avatar_url` (text, nullable)
  - `techx_linked` (boolean, default false)
  - `created_at` (timestamp)
- `daily_goals`:
  - `id` (uuid, primary key)
  - `title` (text, not null)
  - `completed` (boolean, default false)
  - `created_at` (timestamp)
- `saved_quotes`:
  - `id` (uuid, primary key)
  - `quote_key` (text, not null, unique) - stable key of the catalog quote
  - `saved_at` (timestamp)
- `user_preferences` (single row):
  - `id` (uuid, primary key)
  - `enabled_widgets` (jsonb) - widget id -> boolean map
  - `widget_order` (jsonb) - array of widget ids in display order
  - `quote_categories` (jsonb) - array of selected quote category names
  - `display_density` (text, 'comfortable' | 'compact')
  - `theme` (text, 'dark' | 'light' | 'system')
  - `updated_at` (timestamp)

3. Security
- RLS enabled on every table.
- Policies `TO anon, authenticated` with `USING (true)` / `WITH CHECK (true)`.
  This is an intentional single-tenant, no-sign-in prototype: workspace data is
  shared by design. Production will scope rows by the authenticated NOTHING user.
- Grants: full CRUD on all four tables to anon + authenticated, so the anon-key
  Data API can read and write.
*/

CREATE TABLE IF NOT EXISTS app_user (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  display_name text NOT NULL DEFAULT 'Nova',
  username text NOT NULL UNIQUE DEFAULT 'nova.nothing',
  nothing_id text NOT NULL UNIQUE DEFAULT 'NTH-0000-0000',
  bio text NOT NULL DEFAULT '',
  avatar_url text,
  techx_linked boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS daily_goals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  completed boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS saved_quotes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  quote_key text NOT NULL UNIQUE,
  saved_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS user_preferences (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  enabled_widgets jsonb NOT NULL DEFAULT '{}'::jsonb,
  widget_order jsonb NOT NULL DEFAULT '[]'::jsonb,
  quote_categories jsonb NOT NULL DEFAULT '[]'::jsonb,
  display_density text NOT NULL DEFAULT 'comfortable',
  theme text NOT NULL DEFAULT 'dark',
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE app_user ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_goals ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_quotes ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_preferences ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON app_user TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON daily_goals TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON saved_quotes TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON user_preferences TO anon, authenticated;

DROP POLICY IF EXISTS "anon_select_app_user" ON app_user;
CREATE POLICY "anon_select_app_user" ON app_user FOR SELECT
TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "anon_insert_app_user" ON app_user;
CREATE POLICY "anon_insert_app_user" ON app_user FOR INSERT
TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "anon_update_app_user" ON app_user;
CREATE POLICY "anon_update_app_user" ON app_user FOR UPDATE
TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "anon_delete_app_user" ON app_user;
CREATE POLICY "anon_delete_app_user" ON app_user FOR DELETE
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_select_daily_goals" ON daily_goals;
CREATE POLICY "anon_select_daily_goals" ON daily_goals FOR SELECT
TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "anon_insert_daily_goals" ON daily_goals;
CREATE POLICY "anon_insert_daily_goals" ON daily_goals FOR INSERT
TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "anon_update_daily_goals" ON daily_goals;
CREATE POLICY "anon_update_daily_goals" ON daily_goals FOR UPDATE
TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "anon_delete_daily_goals" ON daily_goals;
CREATE POLICY "anon_delete_daily_goals" ON daily_goals FOR DELETE
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_select_saved_quotes" ON saved_quotes;
CREATE POLICY "anon_select_saved_quotes" ON saved_quotes FOR SELECT
TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "anon_insert_saved_quotes" ON saved_quotes;
CREATE POLICY "anon_insert_saved_quotes" ON saved_quotes FOR INSERT
TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "anon_delete_saved_quotes" ON saved_quotes;
CREATE POLICY "anon_delete_saved_quotes" ON saved_quotes FOR DELETE
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_select_user_preferences" ON user_preferences;
CREATE POLICY "anon_select_user_preferences" ON user_preferences FOR SELECT
TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "anon_insert_user_preferences" ON user_preferences;
CREATE POLICY "anon_insert_user_preferences" ON user_preferences FOR INSERT
TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "anon_update_user_preferences" ON user_preferences;
CREATE POLICY "anon_update_user_preferences" ON user_preferences FOR UPDATE
TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "anon_delete_user_preferences" ON user_preferences;
CREATE POLICY "anon_delete_user_preferences" ON user_preferences FOR DELETE
TO anon, authenticated USING (true);

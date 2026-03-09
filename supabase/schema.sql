-- =============================================
-- ProAthlete Hub — Supabase PostgreSQL Schema
-- Run this in the Supabase SQL Editor
-- =============================================

-- ─── ENUMS ────────────────────────────────────
CREATE TYPE user_role AS ENUM ('player', 'org', 'admin');
CREATE TYPE job_status AS ENUM ('open', 'closed');
CREATE TYPE application_status AS ENUM ('pending', 'shortlisted', 'rejected');

-- ─── GAMES ────────────────────────────────────
CREATE TABLE games (
  id         TEXT PRIMARY KEY,
  name       TEXT NOT NULL,
  platform   TEXT NOT NULL,
  genre      TEXT NOT NULL
);

-- Seed data
INSERT INTO games (id, name, platform, genre) VALUES
  ('valorant',            'Valorant',                     'PC',             'FPS'),
  ('cs2',                 'CS2',                          'PC',             'FPS'),
  ('league-of-legends',   'League of Legends',            'PC',             'MOBA'),
  ('dota2',               'Dota 2',                       'PC',             'MOBA'),
  ('overwatch2',          'Overwatch 2',                  'PC',             'FPS'),
  ('rocket-league',       'Rocket League',                'PC/Console',     'Sports'),
  ('pubg',                'PUBG: Battlegrounds',          'PC/Console',     'BR'),
  ('apex-legends',        'Apex Legends',                 'PC/Console',     'BR'),
  ('fortnite',            'Fortnite',                     'PC/Console',     'BR'),
  ('rainbow-six',         'Rainbow Six Siege',            'PC/Console',     'FPS'),
  ('mobile-legends',      'Mobile Legends: Bang Bang',    'Mobile',         'MOBA'),
  ('pubg-mobile',         'PUBG Mobile',                  'Mobile',         'BR'),
  ('free-fire',           'Free Fire',                    'Mobile',         'BR'),
  ('honor-of-kings',      'Honor of Kings',               'Mobile',         'MOBA'),
  ('efootball',           'eFootball',                    'PC/Console',     'Sports'),
  ('street-fighter6',     'Street Fighter 6',             'PC/Console',     'Fighting'),
  ('tekken8',             'Tekken 8',                     'PC/Console',     'Fighting'),
  ('starcraft2',          'StarCraft II',                 'PC',             'RTS'),
  ('hearthstone',         'Hearthstone',                  'PC/Mobile',      'Card'),
  ('call-of-duty-warzone','Call of Duty: Warzone',        'PC/Console',     'BR');

-- ─── PROFILES ─────────────────────────────────
CREATE TABLE profiles (
  id           UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  role         user_role NOT NULL DEFAULT 'player',
  username     TEXT UNIQUE NOT NULL,
  avatar_url   TEXT,
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

-- ─── PLAYER PROFILES ──────────────────────────
CREATE TABLE player_profiles (
  id              UUID PRIMARY KEY REFERENCES profiles(id) ON DELETE CASCADE,
  real_name       TEXT,
  country         TEXT,
  primary_game_id TEXT REFERENCES games(id),
  in_game_role    TEXT,
  rank            TEXT,
  bio             TEXT,
  social_links    JSONB DEFAULT '{}',
  highlight_urls  TEXT[] DEFAULT '{}',
  is_looking      BOOLEAN DEFAULT TRUE,
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ─── ORG PROFILES ─────────────────────────────
CREATE TABLE org_profiles (
  id          UUID PRIMARY KEY REFERENCES profiles(id) ON DELETE CASCADE,
  org_name    TEXT NOT NULL,
  country     TEXT,
  website     TEXT,
  description TEXT,
  logo_url    TEXT,
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ─── JOBS ─────────────────────────────────────
CREATE TABLE jobs (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id          UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  game_id         TEXT NOT NULL REFERENCES games(id),
  title           TEXT NOT NULL,
  role_required   TEXT NOT NULL,
  rank_required   TEXT,
  region          TEXT,
  salary_usd      INT,
  description     TEXT,
  status          job_status DEFAULT 'open',
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ─── APPLICATIONS ─────────────────────────────
CREATE TABLE applications (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id        UUID NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
  player_id     UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  cover_letter  TEXT,
  status        application_status DEFAULT 'pending',
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(job_id, player_id)   -- one application per job per player
);

-- ─── ROW LEVEL SECURITY ───────────────────────

ALTER TABLE profiles          ENABLE ROW LEVEL SECURITY;
ALTER TABLE player_profiles   ENABLE ROW LEVEL SECURITY;
ALTER TABLE org_profiles      ENABLE ROW LEVEL SECURITY;
ALTER TABLE jobs              ENABLE ROW LEVEL SECURITY;
ALTER TABLE applications      ENABLE ROW LEVEL SECURITY;

-- profiles: anyone can read; only owner can write
CREATE POLICY "Public read profiles"       ON profiles FOR SELECT USING (true);
CREATE POLICY "Owner upsert profile"       ON profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Owner update profile"       ON profiles FOR UPDATE USING (auth.uid() = id);

-- player_profiles: public read; owner write
CREATE POLICY "Public read players"        ON player_profiles FOR SELECT USING (true);
CREATE POLICY "Owner upsert player"        ON player_profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Owner update player"        ON player_profiles FOR UPDATE USING (auth.uid() = id);

-- org_profiles: public read; owner write
CREATE POLICY "Public read orgs"           ON org_profiles FOR SELECT USING (true);
CREATE POLICY "Owner upsert org"           ON org_profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Owner update org"           ON org_profiles FOR UPDATE USING (auth.uid() = id);

-- jobs: public read; org-role users write
CREATE POLICY "Public read jobs"           ON jobs FOR SELECT USING (true);
CREATE POLICY "Org post jobs"             ON jobs FOR INSERT WITH CHECK (auth.uid() = org_id);
CREATE POLICY "Org update own jobs"        ON jobs FOR UPDATE USING (auth.uid() = org_id);
CREATE POLICY "Org delete own jobs"        ON jobs FOR DELETE USING (auth.uid() = org_id);

-- applications: player inserts; org reads their jobs' apps; player reads own apps
CREATE POLICY "Player apply"               ON applications FOR INSERT WITH CHECK (auth.uid() = player_id);
CREATE POLICY "Player view own apps"       ON applications FOR SELECT USING (auth.uid() = player_id);
CREATE POLICY "Org view apps on their jobs" ON applications FOR SELECT USING (
  EXISTS (SELECT 1 FROM jobs WHERE jobs.id = applications.job_id AND jobs.org_id = auth.uid())
);
CREATE POLICY "Org update app status"      ON applications FOR UPDATE USING (
  EXISTS (SELECT 1 FROM jobs WHERE jobs.id = applications.job_id AND jobs.org_id = auth.uid())
);

-- ─── STORAGE BUCKET ───────────────────────────
-- Run in Dashboard > Storage > New Bucket:
-- Bucket name: highlights  (public: false, file size limit: 200 MB)
-- Policy: authenticated users can upload to their own folder (<user_id>/*)

-- ─── HANDLE NEW USER TRIGGER ──────────────────
-- IMPORTANT: Run this in Supabase SQL Editor.
-- This trigger auto-creates a profiles row when a new user signs up.
-- Without it, signUp() creates an auth user but NO profile row — logins
-- will fail silently because there's no `role` in the profiles table.

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, username, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'username', split_part(NEW.email, '@', 1)),
    COALESCE((NEW.raw_user_meta_data->>'role')::user_role, 'player')
  )
  ON CONFLICT (id) DO NOTHING;

  -- For org users, also create org_profiles row
  IF COALESCE(NEW.raw_user_meta_data->>'role', 'player') = 'org' THEN
    INSERT INTO public.org_profiles (id, org_name)
    VALUES (
      NEW.id,
      COALESCE(NEW.raw_user_meta_data->>'username', 'My Organization')
    )
    ON CONFLICT (id) DO NOTHING;
  END IF;

  -- For player users, also create player_profiles row
  IF COALESCE(NEW.raw_user_meta_data->>'role', 'player') = 'player' THEN
    INSERT INTO public.player_profiles (id)
    VALUES (NEW.id)
    ON CONFLICT (id) DO NOTHING;
  END IF;

  RETURN NEW;
END;
$$;

-- Attach trigger to auth.users
CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();


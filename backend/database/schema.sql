-- =============================================
-- ProAthlete Hub — Standard PostgreSQL Schema
-- =============================================

-- =============================================
-- ENUMS
-- =============================================
CREATE TYPE user_role AS ENUM ('player', 'org', 'admin');
CREATE TYPE job_status AS ENUM ('open', 'closed');
CREATE TYPE application_status AS ENUM ('pending', 'shortlisted', 'rejected');

-- =============================================
-- TABLES
-- =============================================

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role user_role NOT NULL DEFAULT 'player',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE games (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  platform TEXT NOT NULL,
  genre TEXT NOT NULL
);

CREATE TABLE player_profiles (
  user_id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  username TEXT UNIQUE NOT NULL,
  real_name TEXT,
  country TEXT,
  primary_game_id TEXT REFERENCES games(id),
  in_game_role TEXT,
  rank TEXT,
  bio TEXT,
  avatar_url TEXT,
  social_links JSONB DEFAULT '{}',
  highlight_urls TEXT[] DEFAULT '{}',
  is_looking BOOLEAN DEFAULT TRUE,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE org_profiles (
  user_id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  org_name TEXT NOT NULL,
  country TEXT,
  website TEXT,
  description TEXT,
  logo_url TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE jobs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  game_id TEXT NOT NULL REFERENCES games(id),
  title TEXT NOT NULL,
  role_required TEXT NOT NULL,
  rank_required TEXT,
  region TEXT,
  salary_usd INT,
  description TEXT,
  status job_status DEFAULT 'open',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id UUID NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
  player_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  cover_letter TEXT,
  status application_status DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(job_id, player_id) -- one application per job per player
);

CREATE TABLE posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  media_url TEXT,
  likes_count INT DEFAULT 0,
  comments_count INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE followers (
  follower_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  following_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (follower_id, following_id)
);

CREATE TABLE conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  participant1_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  participant2_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(participant1_id, participant2_id)
);

CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id UUID NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
  sender_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type TEXT NOT NULL, -- e.g., 'new_follower', 'application_update', 'new_message'
  content TEXT NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE analytics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  action_type TEXT NOT NULL, -- e.g., 'profile_view', 'highlight_view'
  target_id UUID, -- ID of the viewed profile or highlight
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================
-- SEED DATA
-- =============================================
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
  ('call-of-duty-warzone','Call of Duty: Warzone',        'PC/Console',     'BR')
ON CONFLICT (id) DO NOTHING;

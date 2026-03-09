-- Run this once in Supabase SQL Editor
create table if not exists public.app_store (
  id int primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.app_users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  username text unique not null,
  full_name text not null,
  role text not null check (role in ('player','org','admin')),
  avatar text,
  created_at timestamptz not null default now()
);

alter table public.app_store enable row level security;
alter table public.app_users enable row level security;

-- service_role can bypass RLS; these policies allow read access for authenticated users
create policy if not exists "read app_users" on public.app_users for select using (auth.role() = 'authenticated');
create policy if not exists "read app_store" on public.app_store for select using (auth.role() = 'authenticated');

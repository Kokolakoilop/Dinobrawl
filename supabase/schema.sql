-- Run this once in Supabase: SQL Editor -> New query -> paste -> Run.
-- Creates the table used by Google sign-in / cloud save. Each player can only read and write their own row.
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  username text,
  avatar text,
  wins integer default 0,
  losses integer default 0,
  plays jsonb default '{}'::jsonb,
  history jsonb default '[]'::jsonb,
  extra jsonb,
  updated_at timestamptz default now()
);
alter table public.profiles enable row level security;
create policy "profiles: read own"   on public.profiles for select using (auth.uid() = id);
create policy "profiles: insert own" on public.profiles for insert with check (auth.uid() = id);
create policy "profiles: update own" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);
-- Online rooms use Supabase Realtime broadcast/presence, which needs no table.

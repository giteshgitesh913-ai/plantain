-- ============================================
-- Treknology — Supabase Schema
-- ============================================

create extension if not exists "uuid-ossp";

-- ============================================
-- User Profiles (mirrors auth.users)
-- ============================================
create table public.user_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  avatar_url text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ============================================
-- Trek to-do list
-- ============================================
create table public.todos (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id) on delete cascade not null,
  spot_slug text not null,
  state_slug text not null,
  completed boolean default false,
  completed_at timestamptz,
  note text,
  photos text[] default array[]::text[],
  created_at timestamptz default now(),
  unique (user_id, spot_slug)
);

create index idx_todos_user on public.todos(user_id);

-- ============================================
-- Shared itineraries
-- ============================================
create table public.itineraries (
  id uuid primary key default uuid_generate_v4(),
  owner_id uuid references auth.users(id) on delete cascade not null,
  title text not null,
  description text,
  share_slug text unique not null,
  spots jsonb not null default '[]'::jsonb, -- array of { spot_slug, state_slug, day }
  created_at timestamptz default now()
);

create index idx_itineraries_owner on public.itineraries(owner_id);

-- ============================================
-- Row Level Security
-- ============================================
alter table public.user_profiles enable row level security;
alter table public.todos enable row level security;
alter table public.itineraries enable row level security;

-- Profiles
create policy "Users can view own profile" on public.user_profiles
  for select using (auth.uid() = id);
create policy "Users can update own profile" on public.user_profiles
  for update using (auth.uid() = id);
create policy "Users can insert own profile" on public.user_profiles
  for insert with check (auth.uid() = id);

-- Todos
create policy "Users manage own todos — select" on public.todos
  for select using (auth.uid() = user_id);
create policy "Users manage own todos — insert" on public.todos
  for insert with check (auth.uid() = user_id);
create policy "Users manage own todos — update" on public.todos
  for update using (auth.uid() = user_id);
create policy "Users manage own todos — delete" on public.todos
  for delete using (auth.uid() = user_id);

-- Itineraries: owner can manage fully; public can read via share link
create policy "Owner manages itinerary" on public.itineraries
  for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);
create policy "Public can read shared itineraries" on public.itineraries
  for select to anon, authenticated using (true);

-- ============================================
-- Storage bucket (run once in Supabase dashboard or via SQL)
-- ============================================
-- insert into storage.buckets (id, name, public) values ('trek-photos', 'trek-photos', true);

-- Storage policies for 'trek-photos' bucket
-- create policy "Authenticated users can upload their own photos"
--   on storage.objects for insert to authenticated
--   with check (bucket_id = 'trek-photos' and (storage.foldername(name))[1] = auth.uid()::text);
-- create policy "Anyone can view trek photos"
--   on storage.objects for select to anon, authenticated
--   using (bucket_id = 'trek-photos');

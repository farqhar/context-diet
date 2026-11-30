-- Paste into the Supabase SQL editor, then tick the ledger.
-- Source: supabase/migrations
begin;

-- Bookings: venues and customers
create table public.venues (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  owner_id uuid not null references auth.users,
  name text not null,
  suburb text,
  capacity int not null default 40
);

alter table public.venues enable row level security;

create policy "venues: owner can read" on public.venues
  for select using (auth.uid() = owner_id);

create policy "venues: owner can write" on public.venues
  for insert with check (auth.uid() = owner_id);

create table public.customers (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  owner_id uuid not null references auth.users,
  full_name text not null,
  email text,
  phone text,
  notes text
);

alter table public.customers enable row level security;

create policy "customers: owner can read" on public.customers
  for select using (auth.uid() = owner_id);

create policy "customers: owner can write" on public.customers
  for insert with check (auth.uid() = owner_id);

commit;

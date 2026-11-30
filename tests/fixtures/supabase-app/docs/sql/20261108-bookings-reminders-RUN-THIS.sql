-- Paste into the Supabase SQL editor, then tick the ledger.
-- Source: supabase/migrations
begin;

-- Bookings: bookings and reminders
create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  owner_id uuid not null references auth.users,
  venue_id uuid not null references public.venues,
  customer_id uuid not null references public.customers,
  starts_at timestamptz not null,
  party_size int not null,
  status text not null default 'pending'
);

alter table public.bookings enable row level security;

create policy "bookings: owner can read" on public.bookings
  for select using (auth.uid() = owner_id);

create policy "bookings: owner can write" on public.bookings
  for insert with check (auth.uid() = owner_id);

create table public.reminders (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  owner_id uuid not null references auth.users,
  booking_id uuid not null references public.bookings,
  send_at timestamptz not null,
  channel text not null default 'sms'
);

alter table public.reminders enable row level security;

create policy "reminders: owner can read" on public.reminders
  for select using (auth.uid() = owner_id);

create policy "reminders: owner can write" on public.reminders
  for insert with check (auth.uid() = owner_id);

commit;

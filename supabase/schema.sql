-- Balaji Properties: leads table, duplicate guard, spam guard and RLS.
-- Run this in the Supabase SQL editor on a new project.

create extension if not exists pgcrypto;

do $$
begin
  if not exists (select 1 from pg_type where typname = 'lead_status') then
    create type lead_status as enum ('new', 'contacted', 'visit_scheduled', 'negotiating', 'closed_won', 'closed_lost');
  end if;
end $$;

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 2 and 80),
  phone text not null check (phone ~ '^[6-9][0-9]{9}$'),
  email text check (email is null or email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  interest_type text not null check (interest_type in ('buy', 'rent', 'sell', 'commercial')),
  preferred_location text not null,
  budget text,
  message text check (message is null or char_length(message) <= 600),
  property_id text,
  property_title text,
  wants_site_visit boolean not null default false,
  lead_source text not null default 'website',
  lead_status lead_status not null default 'new',
  follow_up_notes text,
  created_at timestamptz not null default now()
);

comment on table public.leads is 'Website property enquiries. Visitors insert, admins read.';

create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_phone_idx on public.leads (phone);
create index if not exists leads_status_idx on public.leads (lead_status);

-- ---------------------------------------------------------------------------
-- Spam and duplicate protection, enforced in the database as well as the form
-- ---------------------------------------------------------------------------
create or replace function public.guard_lead() returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  -- same phone, same interest, within ten minutes: treat as an accidental resend
  if exists (
    select 1 from public.leads
    where phone = new.phone
      and interest_type = new.interest_type
      and created_at > now() - interval '10 minutes'
  ) then
    raise exception 'duplicate_lead' using errcode = '23505';
  end if;

  -- crude spam filter: links in the name or message
  if new.full_name ~* 'https?://' or coalesce(new.message, '') ~* 'https?://' then
    raise exception 'spam_rejected' using errcode = '22000';
  end if;

  -- no more than five enquiries from one number per hour
  if (select count(*) from public.leads where phone = new.phone and created_at > now() - interval '1 hour') >= 5 then
    raise exception 'rate_limited' using errcode = '22000';
  end if;

  return new;
end;
$$;

drop trigger if exists leads_guard on public.leads;
create trigger leads_guard before insert on public.leads
for each row execute function public.guard_lead();

-- ---------------------------------------------------------------------------
-- Admins: a separate allow-list, so "authenticated" alone does not mean admin
-- ---------------------------------------------------------------------------
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  note text,
  created_at timestamptz not null default now()
);

alter table public.admins enable row level security;
-- No policies on purpose: only the service role (server side) can read or write this table.

create or replace function public.is_admin() returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

-- ---------------------------------------------------------------------------
-- Row Level Security: insert only for visitors, read/update for admins
-- ---------------------------------------------------------------------------
alter table public.leads enable row level security;

drop policy if exists "visitors can submit an enquiry" on public.leads;
create policy "visitors can submit an enquiry"
  on public.leads
  for insert
  to anon, authenticated
  with check (true);

drop policy if exists "admins can read leads" on public.leads;
create policy "admins can read leads"
  on public.leads
  for select
  to authenticated
  using (public.is_admin());

drop policy if exists "admins can update leads" on public.leads;
create policy "admins can update leads"
  on public.leads
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- No delete policy: deleting a lead needs the service role or a deliberate change here.

revoke all on public.leads from anon;
grant insert on public.leads to anon;
grant select, update on public.leads to authenticated;

-- ---------------------------------------------------------------------------
-- After you create your admin user (Authentication > Users > Add user):
--   insert into public.admins (user_id) values ('<the user uuid>');
-- Until that row exists, the dashboard will sign in but see zero rows.
-- ---------------------------------------------------------------------------

-- FERTIX — uruchom w Supabase SQL Editor (Dashboard → SQL → New query)

create table if not exists companies (
  id text primary key,
  name text not null,
  type text not null check (type in ('firma', 'zlota-raczka')),
  category_id text not null,
  subcategory_ids text[] not null default '{}',
  city text not null,
  phone text not null,
  email text not null default '',
  description text not null,
  portfolio jsonb not null default '[]',
  rating numeric not null default 0,
  review_count integer not null default 0,
  verified boolean not null default false,
  google_maps_url text,
  google_place_id text,
  google_rating numeric,
  google_review_count integer,
  google_reviews jsonb not null default '[]',
  google_reviews_synced_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists contact_submissions (
  id text primary key,
  company_id text references companies(id) on delete cascade,
  company_name text not null,
  email text not null default '',
  phone text not null default '',
  message text not null,
  created_at timestamptz not null default now()
);

create index if not exists companies_city_idx on companies(city);
create index if not exists companies_category_id_idx on companies(category_id);

alter table companies enable row level security;
alter table contact_submissions enable row level security;

drop policy if exists "companies_public_read" on companies;
create policy "companies_public_read" on companies for select using (true);

drop policy if exists "companies_public_insert" on companies;
create policy "companies_public_insert" on companies for insert with check (true);

drop policy if exists "companies_public_update" on companies;
create policy "companies_public_update" on companies for update using (true);

drop policy if exists "contacts_public_insert" on contact_submissions;
create policy "contacts_public_insert" on contact_submissions for insert with check (true);

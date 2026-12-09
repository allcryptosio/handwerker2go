-- Empfehlungsprogramm: Partner (Rolle 'affiliate') vermitteln Betriebe über einen Empfehlungslink und erhalten
-- 12 Monate lang einen Anteil an unserer Provision (Staffel in src/lib/affiliate.ts).
-- Neue Rolle für Empfehlungspartner
alter table "user" drop constraint if exists user_role_check;
alter table "user" add constraint user_role_check check (role in ('customer', 'provider', 'admin', 'affiliate'));

create table if not exists affiliates (
  id uuid primary key default gen_random_uuid(),
  user_id text not null unique references "user"(id) on delete cascade,
  code text not null unique check (code ~ '^[A-Z0-9]{4,16}$'),
  name text not null,
  company text,
  phone text,
  street text,
  postal_code text,
  city text,
  country text not null default 'DE',
  payout_name text,
  iban text,
  tax_status text check (tax_status in ('privat', 'kleinunternehmer', 'regelbesteuert')),
  vat_id text,
  status text not null default 'active' check (status in ('active', 'blocked')),
  clicks integer not null default 0,
  accepted_terms_at timestamptz not null,
  terms_version text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger affiliates_touch before update on affiliates for each row execute function app.touch_updated_at_snake();

create table if not exists affiliate_payouts (
  id uuid primary key default gen_random_uuid(),
  affiliate_id uuid not null references affiliates(id) on delete restrict,
  amount_cents integer not null check (amount_cents > 0),
  reference text,
  paid_at timestamptz not null default now(),
  created_by text
);
create index if not exists affiliate_payouts_affiliate_idx on affiliate_payouts (affiliate_id, paid_at desc);

alter table provider_profiles add column if not exists affiliate_id uuid references affiliates(id) on delete set null;
alter table provider_profiles add column if not exists affiliate_at timestamptz;
create index if not exists provider_profiles_affiliate_idx on provider_profiles (affiliate_id) where affiliate_id is not null;

-- Code, Status und Klickzähler setzt nur das System; die Zuordnung eines Betriebs ebenso
create or replace function app.affiliate_guard() returns trigger language plpgsql as
$$
begin
  if not app.is_admin() and (new.code is distinct from old.code or new.status is distinct from old.status or new.clicks is distinct from old.clicks
      or new.user_id is distinct from old.user_id or new.accepted_terms_at is distinct from old.accepted_terms_at) then
    raise exception 'Nicht erlaubt';
  end if;
  return new;
end
$$;
create trigger affiliates_guard before update on affiliates for each row execute function app.affiliate_guard();

create or replace function app.provider_affiliate_guard() returns trigger language plpgsql as
$$
begin
  if tg_op = 'INSERT' then
    if not app.is_admin() then new.affiliate_id := null; new.affiliate_at := null; end if;
  elsif not app.is_admin() and (new.affiliate_id is distinct from old.affiliate_id or new.affiliate_at is distinct from old.affiliate_at) then
    raise exception 'Nur Administratoren dürfen die Empfehlung ändern';
  end if;
  return new;
end
$$;
create trigger provider_profiles_affiliate_guard before insert or update on provider_profiles
  for each row execute function app.provider_affiliate_guard();

alter table affiliates enable row level security;
alter table affiliate_payouts enable row level security;
create policy affiliates_own_select on affiliates for select using (user_id = app.user_id() or app.is_admin());
create policy affiliates_own_update on affiliates for update using (user_id = app.user_id() or app.is_admin()) with check (user_id = app.user_id() or app.is_admin());
create policy affiliates_admin_insert on affiliates for insert with check (app.is_admin());
create policy affiliate_payouts_select on affiliate_payouts for select
  using (app.is_admin() or exists (select 1 from affiliates a where a.id = affiliate_id and a.user_id = app.user_id()));
create policy affiliate_payouts_admin on affiliate_payouts for insert with check (app.is_admin());

do $$
begin
  if exists (select 1 from pg_roles where rolname = 'h2g_app') then
    grant select, insert, update on affiliates to h2g_app;
    grant select, insert on affiliate_payouts to h2g_app;
  end if;
end $$;

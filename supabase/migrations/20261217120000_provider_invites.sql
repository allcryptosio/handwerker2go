-- Einladungen für Betriebe: Betreiber legt E-Mail und Firmenname an, der Betrieb füllt den Rest über einen persönlichen Link aus
create table if not exists provider_invites (
  id uuid primary key default gen_random_uuid(),
  token_hash text not null unique,
  email text not null,
  company_name text not null,
  contact_name text,
  phone text,
  categories text[] not null default '{}',
  created_at timestamptz not null default now(),
  expires_at timestamptz not null,
  used_at timestamptz,
  provider_id uuid references provider_profiles (id) on delete set null
);
create index if not exists provider_invites_email_idx on provider_invites (lower(email));
alter table provider_invites enable row level security;
create policy provider_invites_admin on provider_invites for all using (app.is_admin()) with check (app.is_admin());
do $$
begin
  if exists (select 1 from pg_roles where rolname = 'h2g_app') then
    grant select, insert, update on provider_invites to h2g_app;
  end if;
end $$;

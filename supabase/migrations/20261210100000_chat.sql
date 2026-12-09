-- Nachrichten zwischen Kunde und Betrieb. Kontaktdaten werden nicht ausgetauscht: Kunden beschreiben den Auftrag im Chat,
-- der Betrieb schickt ein Angebot, mit der Zahlung steht der Auftrag. Telefonnummern, E-Mail-Adressen und Links werden
-- beim Speichern ausgeblendet (src/lib/chat/mask.ts). Ein Gesprächsverlauf je Kunde und Betrieb.

create table if not exists conversations (
  id uuid primary key default gen_random_uuid(),
  number text not null unique default ('ANF-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8))),
  provider_id uuid not null references provider_profiles (id) on delete cascade,
  customer_id text not null references "user" (id) on delete cascade,
  template_id uuid references service_templates (id) on delete set null,
  service_name text not null,
  postal_code text,
  city text,
  last_message_at timestamptz not null default now(),
  customer_read_at timestamptz,
  provider_read_at timestamptz,
  customer_notified_at timestamptz,
  provider_notified_at timestamptz,
  created_at timestamptz not null default now(),
  unique (customer_id, provider_id)
);
create index if not exists conversations_provider_idx on conversations (provider_id, last_message_at desc);
create index if not exists conversations_customer_idx on conversations (customer_id, last_message_at desc);

create table if not exists messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references conversations (id) on delete cascade,
  sender_id text references "user" (id) on delete set null,
  sender_role text not null check (sender_role in ('customer', 'provider', 'system')),
  body text not null default '',
  masked boolean not null default false,
  offer_id uuid references offers (id) on delete set null,
  booking_id uuid references bookings (id) on delete set null,
  created_at timestamptz not null default now()
);
create index if not exists messages_conversation_idx on messages (conversation_id, created_at);

create table if not exists message_attachments (
  id uuid primary key default gen_random_uuid(),
  message_id uuid not null references messages (id) on delete cascade,
  conversation_id uuid not null references conversations (id) on delete cascade,
  storage_key text not null,
  mime_type text not null,
  created_at timestamptz not null default now()
);
create index if not exists message_attachments_message_idx on message_attachments (message_id);

-- Angebote auch aus dem Chat (ohne Besichtigungstermin)
alter table offers alter column inspection_booking_id drop not null;
alter table offers add column if not exists conversation_id uuid references conversations (id) on delete cascade;
alter table offers add column if not exists service_name text;
alter table offers add column if not exists template_id uuid references service_templates (id) on delete set null;
alter table offers drop constraint if exists offers_source_check;
alter table offers add constraint offers_source_check check (inspection_booking_id is not null or conversation_id is not null);
create index if not exists offers_conversation_idx on offers (conversation_id);

-- Telefonnummer des Kunden wird nicht mehr erhoben und nie an den Betrieb gegeben
alter table bookings alter column contact_phone drop not null;

alter table conversations enable row level security;
alter table messages enable row level security;
alter table message_attachments enable row level security;

create or replace function app.in_conversation(c uuid) returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from conversations x where x.id = c and (x.customer_id = app.user_id() or app.owns_provider(x.provider_id)))
$$;

create policy conversations_read on conversations for select using (customer_id = app.user_id() or app.owns_provider(provider_id) or app.is_admin());
create policy conversations_admin on conversations for all using (app.is_admin()) with check (app.is_admin());
create policy messages_read on messages for select using (app.in_conversation(conversation_id) or app.is_admin());
create policy messages_admin on messages for all using (app.is_admin()) with check (app.is_admin());
create policy message_attachments_read on message_attachments for select using (app.in_conversation(conversation_id) or app.is_admin());
create policy message_attachments_admin on message_attachments for all using (app.is_admin()) with check (app.is_admin());

do $$
begin
  if exists (select 1 from pg_roles where rolname = 'h2g_app') then
    grant select, insert, update on conversations, messages, message_attachments to h2g_app;
    grant execute on function app.in_conversation(uuid) to h2g_app;
  end if;
end $$;

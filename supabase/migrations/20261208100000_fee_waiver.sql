-- Startaktion: kein Monatsbeitrag bis 31.12.2027. Bis dahin bleiben alle freigeschalteten Betriebe ohne Mitgliedschaft gelistet.
-- Datum muss zu feeWaiverEnd in src/lib/pricing.ts passen.
create or replace function app.provider_listed(pid uuid) returns boolean language sql stable as
$$ select exists (
     select 1 from provider_profiles p, lateral (select intro_months from pricing_settings where valid_from <= now() order by valid_from desc limit 1) ps
     where p.id = pid and p.status = 'approved'
       and (now() < timestamptz '2028-01-01 00:00:00+01'
            or p.approved_at + make_interval(months => ps.intro_months) > now()
            or p.membership_status in ('trialing', 'active', 'past_due')
            or p.partner_code is not null)) $$;

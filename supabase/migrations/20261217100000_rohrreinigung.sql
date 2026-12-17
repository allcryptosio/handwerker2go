-- Neue Kategorie Rohrreinigung mit Standardleistungen
insert into service_categories (slug, label, trade, icon, summary, sort) values
  ('rohrreinigung', 'Rohrreinigung', 'Rohrreinigung', 'rohrreinigung', 'Verstopfte Abflüsse, WC und Leitungen mit Spirale, Hochdruck oder Kamera.', 9)
on conflict (slug) do nothing;

insert into service_templates (category_id, slug, name, mode, duration_min, sort)
select c.id, t.slug, t.name, t.mode, t.duration_min, t.sort
from service_categories c
join (values
  ('verstopfung-beseitigen', 'Verstopfung beseitigen', 'fixed', 60, 1),
  ('wc-verstopfung-beseitigen', 'WC-Verstopfung beseitigen', 'fixed', 60, 2),
  ('rohrreinigung-hochdruck', 'Rohrreinigung mit Hochdruck', 'quote', null, 3),
  ('kamera-inspektion', 'Kamera-Inspektion', 'quote', null, 4),
  ('kanalreinigung', 'Kanal- und Grundleitung reinigen', 'quote', null, 5)
) as t (slug, name, mode, duration_min, sort) on true
where c.slug = 'rohrreinigung'
on conflict (category_id, slug) do nothing;

-- Ejecutar DESPUÉS de schema.sql (certificados por bloque en la nube)

alter table public.user_progress
  add column if not exists earned_certificates text[] not null default '{}';

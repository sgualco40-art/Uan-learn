-- UAN Learn: progreso multi-curso (ejecutar después de schema v1–v3)

alter table public.user_progress
  add column if not exists courses_progress jsonb not null default '{}'::jsonb;

-- DynaLearn: progreso por usuario
-- Ejecutar en Supabase → SQL Editor (una sola vez)

create table if not exists public.user_progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  completed_lessons text[] not null default '{}',
  passed_quizzes text[] not null default '{}',
  last_lesson_id text,
  updated_at timestamptz not null default now()
);

alter table public.user_progress enable row level security;

-- Si vuelves a ejecutar este script, elimina políticas viejas primero
drop policy if exists "Users read own progress" on public.user_progress;
drop policy if exists "Users insert own progress" on public.user_progress;
drop policy if exists "Users update own progress" on public.user_progress;
drop policy if exists "Anyone can read progress" on public.user_progress;
drop policy if exists "Anyone can insert progress" on public.user_progress;
drop policy if exists "Anyone can update progress" on public.user_progress;

-- SELECT: solo leer tu fila
create policy "Users read own progress"
  on public.user_progress
  for select
  to authenticated
  using (auth.uid() = user_id);

-- INSERT: solo insertar tu fila (obligatorio WITH CHECK, no USING)
create policy "Users insert own progress"
  on public.user_progress
  for insert
  to authenticated
  with check (auth.uid() = user_id);

-- UPDATE: solo actualizar tu fila
create policy "Users update own progress"
  on public.user_progress
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

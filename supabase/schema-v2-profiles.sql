-- Ejecutar DESPUÉS de schema.sql en Supabase → SQL Editor

-- Perfiles y rol docente
create table if not exists public.profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email text,
  full_name text not null default '',
  role text not null default 'student' check (role in ('student', 'instructor')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create or replace function public.is_instructor()
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where user_id = auth.uid() and role = 'instructor'
  );
$$;

drop policy if exists "profiles read own or instructor" on public.profiles;
drop policy if exists "profiles insert own" on public.profiles;
drop policy if exists "profiles update own" on public.profiles;

create policy "profiles read own or instructor"
  on public.profiles for select to authenticated
  using (auth.uid() = user_id or public.is_instructor());

create policy "profiles insert own"
  on public.profiles for insert to authenticated
  with check (auth.uid() = user_id);

create policy "profiles update own"
  on public.profiles for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "instructors read all progress" on public.user_progress;

create policy "instructors read all progress"
  on public.user_progress for select to authenticated
  using (auth.uid() = user_id or public.is_instructor());

-- Perfil automático al registrarse
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (user_id, email, role)
  values (new.id, new.email, 'student')
  on conflict (user_id) do update set email = excluded.email;
  insert into public.user_progress (user_id)
  values (new.id)
  on conflict (user_id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Hacer instructor(es) — un correo:
-- update public.profiles set role = 'instructor' where email = 'tu@uan.edu.co';
--
-- Varios correos (usa IN, no una sola comilla con comas):
-- update public.profiles set role = 'instructor'
-- where email in ('correo1@uan.edu.co', 'correo2@uan.edu.co');

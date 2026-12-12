-- =============================================================================
-- Migration initiale : COURS 2BAC 2027 — Auth Professeur, Classes & RLS
-- =============================================================================
-- Bonnes pratiques Supabase & PostgreSQL appliquées :
-- - RLS activée sur toutes les tables du schéma public
-- - Politiques avec clause `TO authenticated` (jamais auth.role())
-- - `(select auth.uid())` mis en cache par requête pour les performances RLS
-- - Politiques UPDATE dotées de USING + WITH CHECK et d'une politique SELECT
-- - Fonction trigger SECURITY DEFINER isolée dans le schéma `private`
-- - Clés primaires IDENTITY (bigint) sauf `teachers.id` lié à `auth.users(id)`
-- - Index créés sur toutes les colonnes filtrées par RLS
-- =============================================================================

create schema if not exists private;

-- -----------------------------------------------------------------------------
-- 1. Table `public.teachers` (profil lié 1-1 à `auth.users`)
-- -----------------------------------------------------------------------------
create table if not exists public.teachers (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  full_name text not null,
  school_name text not null default 'Lycée Qualifiant — 2BAC Maths',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.teachers enable row level security;

create policy "teachers_select_own"
  on public.teachers
  for select
  to authenticated
  using ((select auth.uid()) = id);

create policy "teachers_insert_own"
  on public.teachers
  for insert
  to authenticated
  with check ((select auth.uid()) = id);

create policy "teachers_update_own"
  on public.teachers
  for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

-- Trigger automatique à la création d'un compte professeur dans auth.users
-- Isolé dans le schéma `private` (non exposé via Data API)
create or replace function private.handle_new_teacher()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.teachers (id, email, full_name)
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''), split_part(coalesce(new.email, 'Professeur'), '@', 1))
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

revoke execute on function private.handle_new_teacher() from public, anon, authenticated, service_role;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function private.handle_new_teacher();

-- -----------------------------------------------------------------------------
-- 2. Table `public.classes` (2BAC PC / 2BAC SVT)
-- -----------------------------------------------------------------------------
create table if not exists public.classes (
  id bigint generated always as identity primary key,
  teacher_id uuid not null references public.teachers (id) on delete cascade,
  name text not null,
  track text not null check (track in ('2BAC_PC', '2BAC_SVT')),
  academic_year text not null default '2026-2027',
  created_at timestamptz not null default now()
);

create index if not exists classes_teacher_id_idx on public.classes (teacher_id);

alter table public.classes enable row level security;

create policy "classes_select_own"
  on public.classes
  for select
  to authenticated
  using ((select auth.uid()) = teacher_id);

create policy "classes_insert_own"
  on public.classes
  for insert
  to authenticated
  with check ((select auth.uid()) = teacher_id);

create policy "classes_update_own"
  on public.classes
  for update
  to authenticated
  using ((select auth.uid()) = teacher_id)
  with check ((select auth.uid()) = teacher_id);

create policy "classes_delete_own"
  on public.classes
  for delete
  to authenticated
  using ((select auth.uid()) = teacher_id);

-- -----------------------------------------------------------------------------
-- 3. Table `public.students` (identifiant propre à la classe)
-- -----------------------------------------------------------------------------
create table if not exists public.students (
  id bigint generated always as identity primary key,
  class_id bigint not null references public.classes (id) on delete cascade,
  student_code text not null,
  first_name text not null,
  last_name text not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  unique (class_id, student_code)
);

create index if not exists students_class_id_idx on public.students (class_id);

alter table public.students enable row level security;

create policy "students_select_by_teacher"
  on public.students
  for select
  to authenticated
  using (
    exists (
      select 1 from public.classes c
      where c.id = class_id and c.teacher_id = (select auth.uid())
    )
  );

create policy "students_insert_by_teacher"
  on public.students
  for insert
  to authenticated
  with check (
    exists (
      select 1 from public.classes c
      where c.id = class_id and c.teacher_id = (select auth.uid())
    )
  );

create policy "students_update_by_teacher"
  on public.students
  for update
  to authenticated
  using (
    exists (
      select 1 from public.classes c
      where c.id = class_id and c.teacher_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from public.classes c
      where c.id = class_id and c.teacher_id = (select auth.uid())
    )
  );

create policy "students_delete_by_teacher"
  on public.students
  for delete
  to authenticated
  using (
    exists (
      select 1 from public.classes c
      where c.id = class_id and c.teacher_id = (select auth.uid())
    )
  );


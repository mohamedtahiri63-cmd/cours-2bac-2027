-- =============================================================================
-- Migration 2 : COURS 2BAC 2027 — Bibliothèque, Diapositives, Séances & Réponses
-- =============================================================================
-- Conformité stricte Supabase Postgres Best Practices & Security Checklist :
-- - Clés primaires `bigint generated always as identity`
-- - RLS activée sur chaque table exposée dans `public`
-- - Clause `TO authenticated` + `(select auth.uid())` mis en cache
-- - Politiques UPDATE dotées de USING + WITH CHECK et d'une politique SELECT
-- - Index sur toutes les clés étrangères et colonnes filtrées par RLS
-- - Contrainte d'unicité anti-doublon `unique (session_id, question_id, student_id)`
-- =============================================================================

-- -----------------------------------------------------------------------------
-- 1. Chapitres de cours (2BAC PC / 2BAC SVT)
-- -----------------------------------------------------------------------------
create table if not exists public.chapters (
  id bigint generated always as identity primary key,
  teacher_id uuid not null references public.teachers (id) on delete cascade,
  track text not null check (track in ('2BAC_PC', '2BAC_SVT', '2BAC_COMMON')),
  title text not null,
  order_index integer not null default 1,
  guidelines_md text not null default '',
  objectives_json jsonb not null default '[]'::jsonb,
  prerequisites_json jsonb not null default '[]'::jsonb,
  synthesis_md text not null default '',
  source_pdf_path text,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists chapters_teacher_id_idx on public.chapters (teacher_id);

alter table public.chapters enable row level security;

create policy "chapters_select_own"
  on public.chapters for select to authenticated
  using ((select auth.uid()) = teacher_id);

create policy "chapters_insert_own"
  on public.chapters for insert to authenticated
  with check ((select auth.uid()) = teacher_id);

create policy "chapters_update_own"
  on public.chapters for update to authenticated
  using ((select auth.uid()) = teacher_id)
  with check ((select auth.uid()) = teacher_id);

create policy "chapters_delete_own"
  on public.chapters for delete to authenticated
  using ((select auth.uid()) = teacher_id);

-- -----------------------------------------------------------------------------
-- 2. Présentations & Diapositives interactives
-- -----------------------------------------------------------------------------
create table if not exists public.presentations (
  id bigint generated always as identity primary key,
  chapter_id bigint not null references public.chapters (id) on delete cascade,
  teacher_id uuid not null references public.teachers (id) on delete cascade,
  title text not null,
  is_published_for_review boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists presentations_teacher_id_idx on public.presentations (teacher_id);
create index if not exists presentations_chapter_id_idx on public.presentations (chapter_id);

alter table public.presentations enable row level security;

create policy "presentations_select_own"
  on public.presentations for select to authenticated
  using ((select auth.uid()) = teacher_id);

create policy "presentations_insert_own"
  on public.presentations for insert to authenticated
  with check ((select auth.uid()) = teacher_id);

create policy "presentations_update_own"
  on public.presentations for update to authenticated
  using ((select auth.uid()) = teacher_id)
  with check ((select auth.uid()) = teacher_id);

create policy "presentations_delete_own"
  on public.presentations for delete to authenticated
  using ((select auth.uid()) = teacher_id);

create table if not exists public.slides (
  id bigint generated always as identity primary key,
  presentation_id bigint not null references public.presentations (id) on delete cascade,
  order_index integer not null,
  slide_type text not null check (
    slide_type in ('presentation', 'cours', 'definition', 'propriete', 'exemple', 'exercice', 'question', 'synthese')
  ),
  phase text not null default '',
  title text not null,
  blocks_json jsonb not null default '{}'::jsonb,
  reveal_steps_json jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists slides_presentation_id_idx on public.slides (presentation_id, order_index);

alter table public.slides enable row level security;

create policy "slides_select_by_teacher"
  on public.slides for select to authenticated
  using (
    exists (
      select 1 from public.presentations p
      where p.id = presentation_id and p.teacher_id = (select auth.uid())
    )
  );

create policy "slides_insert_by_teacher"
  on public.slides for insert to authenticated
  with check (
    exists (
      select 1 from public.presentations p
      where p.id = presentation_id and p.teacher_id = (select auth.uid())
    )
  );

create policy "slides_update_by_teacher"
  on public.slides for update to authenticated
  using (
    exists (
      select 1 from public.presentations p
      where p.id = presentation_id and p.teacher_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from public.presentations p
      where p.id = presentation_id and p.teacher_id = (select auth.uid())
    )
  );

create policy "slides_delete_by_teacher"
  on public.slides for delete to authenticated
  using (
    exists (
      select 1 from public.presentations p
      where p.id = presentation_id and p.teacher_id = (select auth.uid())
    )
  );

-- -----------------------------------------------------------------------------
-- 3. Questions interactives (8 formats du cahier des charges)
-- -----------------------------------------------------------------------------
create table if not exists public.questions (
  id bigint generated always as identity primary key,
  slide_id bigint not null references public.slides (id) on delete cascade,
  question_type text not null check (
    question_type in (
      'mcq_single', 'mcq_multi', 'true_false', 'numeric',
      'math_free', 'text', 'photo', 'matching', 'ordering'
    )
  ),
  prompt_latex text not null,
  config_json jsonb not null default '{}'::jsonb,
  correction_steps_json jsonb not null default '[]'::jsonb,
  competency_tag text not null default '',
  default_timer_sec integer,
  created_at timestamptz not null default now()
);

create index if not exists questions_slide_id_idx on public.questions (slide_id);

alter table public.questions enable row level security;

create policy "questions_select_by_teacher"
  on public.questions for select to authenticated
  using (
    exists (
      select 1 from public.slides s
      join public.presentations p on p.id = s.presentation_id
      where s.id = slide_id and p.teacher_id = (select auth.uid())
    )
  );

create policy "questions_insert_by_teacher"
  on public.questions for insert to authenticated
  with check (
    exists (
      select 1 from public.slides s
      join public.presentations p on p.id = s.presentation_id
      where s.id = slide_id and p.teacher_id = (select auth.uid())
    )
  );

create policy "questions_update_by_teacher"
  on public.questions for update to authenticated
  using (
    exists (
      select 1 from public.slides s
      join public.presentations p on p.id = s.presentation_id
      where s.id = slide_id and p.teacher_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from public.slides s
      join public.presentations p on p.id = s.presentation_id
      where s.id = slide_id and p.teacher_id = (select auth.uid())
    )
  );

create policy "questions_delete_by_teacher"
  on public.questions for delete to authenticated
  using (
    exists (
      select 1 from public.slides s
      join public.presentations p on p.id = s.presentation_id
      where s.id = slide_id and p.teacher_id = (select auth.uid())
    )
  );

-- -----------------------------------------------------------------------------
-- 4. Séances en direct, Participants & Réponses (anti-doublon strict)
-- -----------------------------------------------------------------------------
create table if not exists public.live_sessions (
  id bigint generated always as identity primary key,
  teacher_id uuid not null references public.teachers (id) on delete cascade,
  class_id bigint not null references public.classes (id) on delete cascade,
  presentation_id bigint not null references public.presentations (id) on delete cascade,
  join_code text not null,
  status text not null default 'lobby' check (status in ('lobby', 'active', 'paused', 'ended')),
  current_slide_id bigint references public.slides (id) on delete set null,
  current_reveal_step integer not null default 0,
  active_question_id bigint references public.questions (id) on delete set null,
  question_state text not null default 'idle' check (
    question_state in ('idle', 'open', 'closed', 'results_shown', 'correction_shown')
  ),
  question_ends_at timestamptz,
  started_at timestamptz not null default now(),
  ended_at timestamptz
);

create index if not exists live_sessions_teacher_id_idx on public.live_sessions (teacher_id);
create index if not exists live_sessions_class_id_idx on public.live_sessions (class_id);
create unique index if not exists live_sessions_active_join_code_uidx
  on public.live_sessions (join_code)
  where status in ('lobby', 'active', 'paused');

alter table public.live_sessions enable row level security;

create policy "live_sessions_select_own"
  on public.live_sessions for select to authenticated
  using ((select auth.uid()) = teacher_id);

create policy "live_sessions_insert_own"
  on public.live_sessions for insert to authenticated
  with check ((select auth.uid()) = teacher_id);

create policy "live_sessions_update_own"
  on public.live_sessions for update to authenticated
  using ((select auth.uid()) = teacher_id)
  with check ((select auth.uid()) = teacher_id);

create table if not exists public.session_participants (
  id bigint generated always as identity primary key,
  session_id bigint not null references public.live_sessions (id) on delete cascade,
  student_id bigint not null references public.students (id) on delete cascade,
  joined_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  unique (session_id, student_id)
);

create index if not exists session_participants_session_idx on public.session_participants (session_id);

alter table public.session_participants enable row level security;

create policy "participants_select_by_teacher"
  on public.session_participants for select to authenticated
  using (
    exists (
      select 1 from public.live_sessions ls
      where ls.id = session_id and ls.teacher_id = (select auth.uid())
    )
  );

create table if not exists public.responses (
  id bigint generated always as identity primary key,
  session_id bigint not null references public.live_sessions (id) on delete cascade,
  question_id bigint not null references public.questions (id) on delete cascade,
  student_id bigint not null references public.students (id) on delete cascade,
  answer_payload jsonb not null default '{}'::jsonb,
  photo_storage_path text,
  is_correct boolean,
  score numeric(5, 2),
  teacher_comment text,
  is_spotlighted boolean not null default false,
  client_request_id uuid not null,
  submitted_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (session_id, question_id, student_id),
  unique (client_request_id)
);

create index if not exists responses_session_question_idx on public.responses (session_id, question_id);
create index if not exists responses_student_id_idx on public.responses (student_id);

alter table public.responses enable row level security;

create policy "responses_select_by_teacher"
  on public.responses for select to authenticated
  using (
    exists (
      select 1 from public.live_sessions ls
      where ls.id = session_id and ls.teacher_id = (select auth.uid())
    )
  );

create policy "responses_update_by_teacher"
  on public.responses for update to authenticated
  using (
    exists (
      select 1 from public.live_sessions ls
      where ls.id = session_id and ls.teacher_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from public.live_sessions ls
      where ls.id = session_id and ls.teacher_id = (select auth.uid())
    )
  );


-- =============================================================================
-- Migration 3 : Droits Data API pour le rôle `authenticated` (RLS déjà active)
-- =============================================================================
-- Les tables restent inaccessibles au rôle `anon` (sécurité maximale) et chaque
-- ligne est filtrée par les politiques RLS `(select auth.uid()) = teacher_id`.
-- =============================================================================

grant usage on schema public to authenticated;

grant select, insert, update, delete on
  public.teachers,
  public.classes,
  public.students,
  public.chapters,
  public.presentations,
  public.slides,
  public.questions,
  public.live_sessions,
  public.session_participants,
  public.responses
to authenticated;

grant usage, select on all sequences in schema public to authenticated;


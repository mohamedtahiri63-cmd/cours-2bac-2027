/**
 * Configuration centralisée et détection sécurisée du mode Supabase vs Démo locale.
 *
 * Règle de sécurité :
 * - On utilise uniquement la clé Publishable (`NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`),
 *   jamais la clé `service_role` ou `sb_secret_...` dans des variables publiques.
 * - Le mode démo n'est actif QUE si `NEXT_PUBLIC_DEMO_MODE === "true"` ET que
 *   les identifiants Supabase ne sont pas encore configurés.
 */

export const DEMO_SESSION_COOKIE = "cours2bac_demo_teacher";

export function getSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ?? "";
  const publishableKey =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() ?? "";

  const isConfigured =
    url.length > 0 &&
    publishableKey.length > 0 &&
    !url.includes("votre-projet") &&
    !publishableKey.includes("votre_cle");

  const isDemoMode =
    !isConfigured && process.env.NEXT_PUBLIC_DEMO_MODE === "true";

  return {
    url,
    publishableKey,
    isConfigured,
    isDemoMode,
  };
}

/** Routes strictement réservées aux professeurs authentifiés. */
export const PROTECTED_TEACHER_PREFIXES = [
  "/dashboard",
  "/classes",
  "/library",
  "/editor",
  "/sessions",
  "/presenter",
  "/evaluations",
] as const;

export function isProtectedTeacherRoute(pathname: string): boolean {
  return PROTECTED_TEACHER_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

/** Empêche les redirections ouvertes (Open Redirect) sur le paramètre `next`. */
export function sanitizeRedirectPath(nextPath: string | null | undefined): string {
  if (!nextPath) return "/dashboard";
  if (!nextPath.startsWith("/") || nextPath.startsWith("//")) {
    return "/dashboard";
  }
  return nextPath;
}


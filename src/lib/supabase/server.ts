import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { DEMO_SESSION_COOKIE, getSupabaseConfig } from "./config";

export interface AuthenticatedTeacher {
  id: string;
  email: string;
  fullName: string;
  schoolName: string;
  mode: "supabase" | "demo";
}

/**
 * Client Supabase côté serveur (Server Components, Server Actions, Route Handlers).
 * Utilise les méthodes batch getAll/setAll recommandées par @supabase/ssr.
 */
export async function createClient() {
  const { url, publishableKey, isConfigured } = getSupabaseConfig();

  if (!isConfigured) {
    throw new Error(
      "Supabase n'est pas encore configuré. Renseignez NEXT_PUBLIC_SUPABASE_URL et NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY dans .env.local."
    );
  }

  const cookieStore = await cookies();

  return createServerClient(url, publishableKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options)
          );
        } catch {
          // Appelé depuis un Server Component : sans danger car src/proxy.ts
          // rafraîchit déjà les cookies de session à chaque requête.
        }
      },
    },
  });
}

/**
 * Vérifie de manière cryptographique l'identité du professeur côté serveur.
 *
 * IMPORTANT (Sécurité Supabase) :
 * - On utilise `supabase.auth.getClaims()` (et JAMAIS `getSession()`) pour valider
 *   la signature JWT côté serveur.
 * - On ne se base jamais sur `user_metadata` pour une décision d'autorisation.
 */
export async function getAuthenticatedTeacher(): Promise<AuthenticatedTeacher | null> {
  const { isConfigured, isDemoMode } = getSupabaseConfig();

  if (isConfigured) {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.getClaims();

    if (error || !data?.claims?.sub) {
      return null;
    }

    const claims = data.claims;
    const teacherId = String(claims.sub);
    const email = typeof claims.email === "string" ? claims.email : "";

    // Lecture optionnelle du profil enseignant protégé par RLS (table public.teachers)
    const { data: profile } = await supabase
      .from("teachers")
      .select("full_name, school_name")
      .eq("id", teacherId)
      .maybeSingle();

    return {
      id: teacherId,
      email,
      fullName: profile?.full_name || email.split("@")[0] || "Pr. Mohamed Tahiri",
      schoolName: profile?.school_name || "Lycée Qualifiant — Mathématiques",
      mode: "supabase",
    };
  }

  if (isDemoMode) {
    const cookieStore = await cookies();
    const demoCookie = cookieStore.get(DEMO_SESSION_COOKIE)?.value;
    if (demoCookie === "active") {
      return {
        id: "demo-teacher-2bac",
        email: "contact@pr-mohamed-tahiri.ma",
        fullName: "Pr. Mohamed Tahiri",
        schoolName: "Lycée Qualifiant — Mathématiques BIOF",
        mode: "demo",
      };
    }
  }

  return null;
}


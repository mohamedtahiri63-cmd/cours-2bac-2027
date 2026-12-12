import { createBrowserClient } from "@supabase/ssr";
import { getSupabaseConfig } from "./config";

/**
 * Client Supabase côté navigateur (Client Components).
 * Utilise la clé Publishable et stocke la session dans des cookies via @supabase/ssr.
 */
export function createClient() {
  const { url, publishableKey, isConfigured } = getSupabaseConfig();

  if (!isConfigured) {
    throw new Error(
      "Supabase n'est pas encore configuré. Renseignez NEXT_PUBLIC_SUPABASE_URL et NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY dans .env.local."
    );
  }

  return createBrowserClient(url, publishableKey);
}


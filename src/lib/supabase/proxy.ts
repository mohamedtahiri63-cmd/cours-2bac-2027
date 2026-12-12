import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import {
  DEMO_SESSION_COOKIE,
  getSupabaseConfig,
  isProtectedTeacherRoute,
} from "./config";

/**
 * Rafraîchit la session Supabase Auth et applique la protection des routes
 * dans Next.js 16 (`src/proxy.ts`).
 *
 * Règles critiques respectées :
 * 1. Utilise `supabase.auth.getClaims()` (re-validation cryptographique JWT)
 *    et jamais `getSession()`.
 * 2. Retourne l'objet `supabaseResponse` intact pour préserver les cookies
 *    de rafraîchissement de session.
 * 3. Protège toutes les routes professeur (/dashboard, /classes, /library,
 *    /editor, /sessions, /presenter, /evaluations) tout en laissant publiques
 *    les routes d'accès élève (/join, /session/[code]).
 */
export async function updateSession(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const { url, publishableKey, isConfigured, isDemoMode } = getSupabaseConfig();

  // Mode 1 : Supabase réellement configuré
  if (isConfigured) {
    let supabaseResponse = NextResponse.next({ request });

    const supabase = createServerClient(url, publishableKey, {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    });

    const { data, error } = await supabase.auth.getClaims();
    const isAuthenticated = !error && Boolean(data?.claims?.sub);

    if (!isAuthenticated && isProtectedTeacherRoute(pathname)) {
      const loginUrl = request.nextUrl.clone();
      loginUrl.pathname = "/login";
      loginUrl.searchParams.set("next", `${pathname}${search}`);
      return NextResponse.redirect(loginUrl);
    }

    if (isAuthenticated && pathname === "/login") {
      const dashboardUrl = request.nextUrl.clone();
      dashboardUrl.pathname = "/dashboard";
      dashboardUrl.search = "";
      return NextResponse.redirect(dashboardUrl);
    }

    return supabaseResponse;
  }

  // Mode 2 : Mode démo local (avant saisie des clés Supabase)
  if (isDemoMode) {
    const hasDemoSession =
      request.cookies.get(DEMO_SESSION_COOKIE)?.value === "active";

    if (!hasDemoSession && isProtectedTeacherRoute(pathname)) {
      const loginUrl = request.nextUrl.clone();
      loginUrl.pathname = "/login";
      loginUrl.searchParams.set("next", `${pathname}${search}`);
      return NextResponse.redirect(loginUrl);
    }

    if (hasDemoSession && pathname === "/login") {
      const dashboardUrl = request.nextUrl.clone();
      dashboardUrl.pathname = "/dashboard";
      dashboardUrl.search = "";
      return NextResponse.redirect(dashboardUrl);
    }

    return NextResponse.next({ request });
  }

  // Mode 3 : Ni Supabase ni mode démo configurés -> blocage sécurisé par défaut
  if (isProtectedTeacherRoute(pathname)) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = "/login";
    loginUrl.searchParams.set("error", "supabase_unconfigured");
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next({ request });
}


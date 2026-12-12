"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  DEMO_SESSION_COOKIE,
  getSupabaseConfig,
  sanitizeRedirectPath,
} from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

export interface AuthActionState {
  error?: string;
  success?: string;
}

/**
 * Connexion professeur par email & mot de passe via Supabase Auth.
 */
export async function signInTeacherAction(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const nextPath = sanitizeRedirectPath(String(formData.get("next") ?? ""));

  if (!email || !password) {
    return { error: "Veuillez renseigner votre adresse e-mail et votre mot de passe." };
  }

  const { isConfigured } = getSupabaseConfig();
  if (!isConfigured) {
    return {
      error:
        "Supabase n'est pas encore configuré dans .env.local. Utilisez le bouton « Accès Démo Professeur » ci-dessous ou ajoutez vos clés Supabase.",
    };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return {
      error:
        error.message === "Invalid login credentials"
          ? "Identifiants incorrects. Vérifiez votre e-mail et votre mot de passe."
          : error.message,
    };
  }

  redirect(nextPath);
}

/**
 * Création de compte professeur via Supabase Auth (avec callback PKCE sécurisé).
 */
export async function signUpTeacherAction(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const fullName = String(formData.get("fullName") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!fullName || !email || password.length < 8) {
    return {
      error:
        "Renseignez votre nom complet, une adresse e-mail valide et un mot de passe d'au moins 8 caractères.",
    };
  }

  const { isConfigured } = getSupabaseConfig();
  if (!isConfigured) {
    return {
      error:
        "Configurez NEXT_PUBLIC_SUPABASE_URL et NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY dans .env.local pour créer un compte Supabase.",
    };
  }

  const reqHeaders = await headers();
  const host = reqHeaders.get("x-forwarded-host") || reqHeaders.get("host");
  const proto = reqHeaders.get("x-forwarded-proto") || "https";
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    (host ? `${proto}://${host}` : "http://localhost:3000");
  const supabase = await createClient();

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${siteUrl}/auth/callback?next=/dashboard`,
      data: {
        // Information d'affichage uniquement (jamais utilisée pour l'autorisation RLS)
        full_name: fullName,
      },
    },
  });

  if (error) {
    return { error: error.message };
  }

  // Si la confirmation par e-mail est désactivée sur le projet Supabase, session immédiate
  if (data.session) {
    redirect("/dashboard");
  }

  return {
    success:
      "Compte créé ! Vérifiez votre boîte e-mail pour confirmer votre adresse puis connectez-vous.",
  };
}

/**
 * Connexion rapide en mode démonstration locale (uniquement lorsque Supabase
 * n'est pas encore configuré et NEXT_PUBLIC_DEMO_MODE=true).
 */
export async function signInDemoTeacherAction(formData: FormData): Promise<void> {
  const { isDemoMode } = getSupabaseConfig();
  const nextPath = sanitizeRedirectPath(String(formData.get("next") ?? ""));

  if (!isDemoMode) {
    redirect("/login?error=demo_disabled");
  }

  const cookieStore = await cookies();
  cookieStore.set(DEMO_SESSION_COOKIE, "active", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8, // 8 heures (durée d'une journée de cours)
  });

  redirect(nextPath);
}

/**
 * Déconnexion sécurisée (révoque la session Supabase ou efface le cookie démo).
 */
export async function signOutTeacherAction(): Promise<void> {
  const { isConfigured } = getSupabaseConfig();

  if (isConfigured) {
    const supabase = await createClient();
    await supabase.auth.signOut();
  }

  const cookieStore = await cookies();
  cookieStore.delete(DEMO_SESSION_COOKIE);

  redirect("/login");
}


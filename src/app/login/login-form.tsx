"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import {
  Lock,
  Mail,
  User,
  GraduationCap,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  QrCode,
} from "lucide-react";
import {
  signInTeacherAction,
  signUpTeacherAction,
  signInDemoTeacherAction,
  type AuthActionState,
} from "@/app/auth/actions";

interface LoginFormProps {
  isConfigured: boolean;
  isDemoMode: boolean;
  nextPath: string;
  initialError?: string;
}

const initialState: AuthActionState = {};

export function LoginForm({
  isConfigured,
  isDemoMode,
  nextPath,
  initialError,
}: LoginFormProps) {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [signInState, signInAction, signInPending] = useActionState(
    signInTeacherAction,
    initialState
  );
  const [signUpState, signUpAction, signUpPending] = useActionState(
    signUpTeacherAction,
    initialState
  );

  const activeState = mode === "signin" ? signInState : signUpState;
  const isPending = mode === "signin" ? signInPending : signUpPending;

  return (
    <main className="min-h-screen bg-[#0F172A] text-white grid lg:grid-cols-2">
      {/* Panneau gauche : identité pédagogique COURS 2BAC 2027 */}
      <section className="hidden lg:flex flex-col justify-between p-12 border-r border-white/10 bg-gradient-to-br from-[#0F172A] via-[#162238] to-[#0B1120]">
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C9A227] text-[#0F172A] font-extrabold text-lg shadow-lg">
              MT
            </span>
            <div>
              <p className="font-bold tracking-wide text-white">
                Pr. Mohamed Tahiri
              </p>
              <p className="text-xs text-[#C9A227]">
                Mathématiques • Lycée 2026 / 2027
              </p>
            </div>
          </Link>

          <h1 className="mt-12 text-4xl font-bold leading-tight text-white">
            Pilotez vos séances de mathématiques en temps réel.
          </h1>
          <p className="mt-4 text-slate-300 leading-relaxed max-w-md">
            Présentez vos chapitres au vidéoprojecteur, lancez des activités
            interactives et recueillez instantanément les réponses de vos élèves
            sur leurs téléphones.
          </p>

          <div className="mt-10 space-y-4">
            <div className="flex items-start gap-3 rounded-xl bg-white/5 p-4 border border-white/10">
              <ShieldCheck className="h-5 w-5 text-[#C9A227] mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-white">
                  Routes protégées par Supabase Auth SSR
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  Validation cryptographique JWT côté serveur via{" "}
                  <code className="text-[#E5C158]">getClaims()</code> dans{" "}
                  <code className="text-[#E5C158]">src/proxy.ts</code> et RLS
                  PostgreSQL.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl bg-white/5 p-4 border border-white/10">
              <GraduationCap className="h-5 w-5 text-[#C9A227] mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-white">
                  Chapitre pilote intégré : Les Fonctions Primitives
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  2BAC SVT-PC • Mode Projecteur anonyme + Pupitre Live + Rendu
                  KaTeX.
                </p>
              </div>
            </div>
          </div>
        </div>

        <p className="text-xs text-slate-500">
          Séparation stricte Professeur / Élève — Aucun classement public des
          élèves.
        </p>
      </section>

      {/* Panneau droit : formulaire d'authentification */}
      <section className="flex items-center justify-center p-6 sm:p-10 bg-[#F8F7F4] text-[#0F172A]">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-8 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F172A] text-[#C9A227] font-extrabold text-sm">
              MT
            </span>
            <div>
              <p className="font-bold text-[#0F172A]">Pr. Mohamed Tahiri</p>
              <p className="text-xs text-[#64748B]">Espace Professeur</p>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-7 sm:p-8 shadow-xl border border-slate-200">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-2xl font-bold text-[#0F172A]">
                {mode === "signin" ? "Espace Professeur" : "Créer un compte"}
              </h2>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                  isConfigured
                    ? "bg-[#15803D]/10 text-[#15803D]"
                    : "bg-[#C9A227]/15 text-[#8A6A0A]"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    isConfigured ? "bg-[#15803D]" : "bg-[#C9A227]"
                  }`}
                />
                {isConfigured
                  ? "Supabase Connecté"
                  : isDemoMode
                    ? "Mode Démo Local"
                    : "Configuration requise"}
              </span>
            </div>

            <p className="mt-1.5 text-sm text-[#64748B]">
              {mode === "signin"
                ? "Connectez-vous pour accéder à vos classes, cours et séances en direct."
                : "Créez votre espace enseignant sécurisé sur COURS 2BAC 2027."}
            </p>

            {/* Onglets Connexion / Inscription */}
            <div className="mt-6 grid grid-cols-2 rounded-xl bg-slate-100 p-1 text-sm font-medium">
              <button
                type="button"
                onClick={() => setMode("signin")}
                className={`rounded-lg py-2 transition ${
                  mode === "signin"
                    ? "bg-[#0F172A] text-white shadow-sm"
                    : "text-slate-600 hover:text-[#0F172A]"
                }`}
              >
                Connexion
              </button>
              <button
                type="button"
                onClick={() => setMode("signup")}
                className={`rounded-lg py-2 transition ${
                  mode === "signup"
                    ? "bg-[#0F172A] text-white shadow-sm"
                    : "text-slate-600 hover:text-[#0F172A]"
                }`}
              >
                Inscription
              </button>
            </div>

            {initialError === "supabase_unconfigured" && (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-[#991B1B]/10 p-3.5 text-xs text-[#991B1B]">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                <span>
                  Supabase n&apos;est pas configuré et le mode démo est
                  désactivé. Ajoutez vos clés dans <code>.env.local</code>.
                </span>
              </div>
            )}

            {activeState.error && (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-[#991B1B]/10 p-3.5 text-xs text-[#991B1B]">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{activeState.error}</span>
              </div>
            )}

            {activeState.success && (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-[#15803D]/10 p-3.5 text-xs text-[#15803D]">
                <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{activeState.success}</span>
              </div>
            )}

            <form
              action={mode === "signin" ? signInAction : signUpAction}
              className="mt-5 space-y-4"
            >
              <input type="hidden" name="next" value={nextPath} />

              {mode === "signup" && (
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-semibold uppercase tracking-wide text-slate-600"
                  >
                    Nom complet
                  </label>
                  <div className="relative mt-1.5">
                    <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      placeholder="Pr. Nadia Benali"
                      className="w-full rounded-xl border border-slate-300 bg-white pl-10 pr-4 py-2.5 text-sm text-[#0F172A] focus:border-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#C9A227]/40"
                    />
                  </div>
                </div>
              )}

              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-semibold uppercase tracking-wide text-slate-600"
                >
                  Adresse e-mail
                </label>
                <div className="relative mt-1.5">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="professeur@lycee.ma"
                    className="w-full rounded-xl border border-slate-300 bg-white pl-10 pr-4 py-2.5 text-sm text-[#0F172A] focus:border-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#C9A227]/40"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="block text-xs font-semibold uppercase tracking-wide text-slate-600"
                >
                  Mot de passe
                </label>
                <div className="relative mt-1.5">
                  <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="password"
                    name="password"
                    type="password"
                    required
                    minLength={8}
                    autoComplete={
                      mode === "signin" ? "current-password" : "new-password"
                    }
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-slate-300 bg-white pl-10 pr-4 py-2.5 text-sm text-[#0F172A] focus:border-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#C9A227]/40"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isPending}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-4 py-3 text-sm font-semibold text-white hover:bg-[#1E293B] disabled:opacity-60 transition shadow-sm"
              >
                {isPending
                  ? "Vérification..."
                  : mode === "signin"
                    ? "Se connecter avec Supabase"
                    : "Créer mon compte professeur"}
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            {/* Bouton mode démo local (affiché uniquement avant branchement des clés Supabase) */}
            {isDemoMode && (
              <div className="mt-6 border-t border-slate-200 pt-5">
                <p className="text-xs text-[#64748B] mb-3">
                  Vos clés Supabase ne sont pas encore renseignées dans{" "}
                  <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[#0F172A]">
                    .env.local
                  </code>
                  . Testez dès maintenant les routes protégées et la maquette :
                </p>
                <form action={signInDemoTeacherAction}>
                  <input type="hidden" name="next" value={nextPath} />
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#C9A227] bg-[#C9A227]/10 px-4 py-2.5 text-sm font-semibold text-[#0F172A] hover:bg-[#C9A227]/20 transition"
                  >
                    <Sparkles className="h-4 w-4 text-[#A17C0F]" />
                    Accès Démo Professeur (Session protégée locale)
                  </button>
                </form>
              </div>
            )}
          </div>

          <div className="mt-5 flex items-center justify-between text-xs text-[#64748B]">
            <Link href="/" className="hover:text-[#0F172A] underline">
              ← Retour à l&apos;accueil
            </Link>
            <Link
              href="/join"
              className="inline-flex items-center gap-1.5 font-semibold text-[#0F172A] hover:text-[#C9A227]"
            >
              <QrCode className="h-3.5 w-3.5" />
              Vous êtes élève ? Rejoindre une séance
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}


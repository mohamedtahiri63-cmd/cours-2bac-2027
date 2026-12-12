import Link from "next/link";
import {
  Users,
  BookOpen,
  Radio,
  MonitorPlay,
  ShieldCheck,
  ArrowUpRight,
  CheckCircle2,
  SlidersHorizontal,
  Database,
} from "lucide-react";
import { getSupabaseConfig } from "@/lib/supabase/config";
import { createClient, getAuthenticatedTeacher } from "@/lib/supabase/server";
import { INITIAL_CLASSES, PILOT_CHAPTER } from "@/data/pilot-primitives";

export default async function DashboardPage() {
  const teacher = await getAuthenticatedTeacher();
  const { isConfigured } = getSupabaseConfig();

  let classesList = INITIAL_CLASSES.map((c) => ({
    id: c.id,
    name: c.name,
    track: c.track,
    subtitle: `${c.sessionsCount} séances`,
    badge: `${c.avgParticipation} % participation`,
  }));
  let dbReady = false;
  let dbWarning: string | null = null;

  if (isConfigured) {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("classes")
      .select("id, name, track, academic_year")
      .order("created_at", { ascending: true });

    if (error) {
      dbWarning =
        "Connexion Supabase Auth active, mais les tables SQL (classes, students...) ne sont pas encore créées. Exécutez les 2 fichiers SQL dans Supabase → SQL Editor.";
      classesList = [];
    } else {
      dbReady = true;
      classesList = (data ?? []).map((c) => ({
        id: String(c.id),
        name: c.name,
        track: c.track as "2BAC_PC" | "2BAC_SVT",
        subtitle: `Année ${c.academic_year}`,
        badge: "Synchronisée PostgreSQL",
      }));
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0F172A]">
            Bonjour, {teacher?.fullName}
          </h1>
          <p className="mt-1 text-sm text-[#64748B]">
            Plateforme interactive 2BAC PC &amp; SVT • Séance pilote prête pour
            le vidéoprojecteur et les smartphones élèves.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Link
            href="/editor"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0F172A] hover:bg-slate-50 transition"
          >
            <SlidersHorizontal className="h-4 w-4 text-[#C9A227]" />
            Éditeur de Cours
          </Link>
          <Link
            href="/presenter"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C9A227] px-5 py-2.5 text-sm font-bold text-[#0F172A] hover:bg-[#E5C158] transition shadow-sm"
          >
            <MonitorPlay className="h-4 w-4" />
            Mode Projecteur
          </Link>
        </div>
      </div>

      <section className="rounded-2xl border border-[#C9A227]/40 bg-[#0F172A] p-6 text-white">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#C9A227]/20 text-[#E5C158]">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-base font-bold">
                {teacher?.mode === "supabase"
                  ? dbReady
                    ? "Connecté à votre base PostgreSQL & Supabase Auth"
                    : "Supabase Auth connecté — Migrations SQL en attente"
                  : "Mode Temps Réel Local actif"}
              </h2>
              <p className="mt-1 text-xs text-slate-300 leading-relaxed max-w-2xl">
                {dbWarning ??
                  "Votre session JWT est validée côté serveur via getClaims() dans src/proxy.ts et vos données sont protégées par Row Level Security (RLS)."}
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-[#15803D]/25 border border-[#15803D]/50 px-3 py-1 text-xs font-semibold text-emerald-300">
            <CheckCircle2 className="h-3.5 w-3.5" />
            {teacher?.mode === "supabase" ? "Supabase Live" : "Routes protégées"}
          </span>
        </div>
      </section>

      <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: "Classes enregistrées",
            value: String(classesList.length),
            detail: dbReady ? "Stockées dans PostgreSQL" : "2BAC PC & SVT",
          },
          {
            label: "Séance pilote",
            value: "7 diapos",
            detail: "QCM, Formule, Photo",
          },
          {
            label: "Base de données",
            value: dbReady ? "Liée" : isConfigured ? "SQL requis" : "Démo",
            detail: isConfigured ? "owjdtcmhlgxfwiszmkum" : "Mémoire locale",
          },
          {
            label: "Code séance live",
            value: PILOT_CHAPTER.joinCode,
            detail: "Accès QR élève",
          },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-2xl bg-white p-5 border border-slate-200 shadow-xs"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
              {kpi.label}
            </p>
            <p className="mt-2 text-3xl font-bold text-[#0F172A]">{kpi.value}</p>
            <p className="mt-1 text-xs text-[#64748B]">{kpi.detail}</p>
          </div>
        ))}
      </section>

      <div className="grid lg:grid-cols-2 gap-6">
        <section className="rounded-2xl bg-white p-6 border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#0F172A] flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-[#C9A227]" />
              Chapitre Pilote — {PILOT_CHAPTER.track}
            </h2>
            <Link
              href="/library"
              className="text-xs font-semibold text-[#0F172A] hover:text-[#C9A227] inline-flex items-center gap-1"
            >
              Bibliothèque
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <p className="mt-3 text-xl font-bold text-[#0F172A]">
            {PILOT_CHAPTER.title}
          </p>
          <ul className="mt-3 space-y-2 text-sm text-[#475569]">
            {PILOT_CHAPTER.objectives.map((obj) => (
              <li key={obj} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#C9A227] shrink-0" />
                <span>{obj}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/sessions/live"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#1E293B] transition"
            >
              <Radio className="h-4 w-4 text-[#C9A227]" />
              Ouvrir le Pupitre Live
            </Link>
            <Link
              href={`/join?code=${PILOT_CHAPTER.joinCode}`}
              target="_blank"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2.5 text-xs font-semibold text-[#0F172A] hover:bg-slate-50 transition"
            >
              Simuler un téléphone élève
            </Link>
          </div>
        </section>

        <section className="rounded-2xl bg-white p-6 border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#0F172A] flex items-center gap-2">
              <Users className="h-5 w-5 text-[#C9A227]" />
              Vos classes 2BAC
            </h2>
            <Link
              href="/classes"
              className="text-xs font-semibold text-[#0F172A] hover:text-[#C9A227] inline-flex items-center gap-1"
            >
              Gérer / Importer CSV
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-4 space-y-3">
            {classesList.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 p-5 text-center space-y-2">
                <Database className="h-6 w-6 text-[#C9A227] mx-auto" />
                <p className="text-sm font-semibold text-[#0F172A]">
                  {dbReady
                    ? "Aucune classe encore créée dans Supabase"
                    : "Exécutez les migrations SQL dans Supabase"}
                </p>
                <p className="text-xs text-[#64748B]">
                  {dbReady
                    ? "Rendez-vous dans « Mes Classes » pour créer votre première classe 2BAC PC ou SVT."
                    : "Copiez les 2 fichiers de supabase/migrations/ dans le SQL Editor de votre projet."}
                </p>
              </div>
            ) : (
              classesList.map((cls) => (
                <div
                  key={cls.id}
                  className="flex items-center justify-between rounded-xl border border-slate-200 p-4 hover:border-[#C9A227] transition"
                >
                  <div>
                    <p className="font-semibold text-[#0F172A]">{cls.name}</p>
                    <p className="text-xs text-[#64748B]">
                      {cls.track === "2BAC_PC" ? "2BAC PC" : "2BAC SVT"} •{" "}
                      {cls.subtitle}
                    </p>
                  </div>
                  <span className="rounded-full bg-[#15803D]/10 px-3 py-1 text-xs font-bold text-[#15803D]">
                    {cls.badge}
                  </span>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

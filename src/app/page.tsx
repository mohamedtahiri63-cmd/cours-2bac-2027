import Link from "next/link";
import {
  GraduationCap,
  QrCode,
  ShieldCheck,
  MonitorPlay,
  Users,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { MathRenderer } from "@/components/math/math-renderer";
import { getAuthenticatedTeacher } from "@/lib/supabase/server";

export default async function HomePage() {
  const teacher = await getAuthenticatedTeacher();

  return (
    <main className="min-h-screen bg-[#0F172A] text-white flex flex-col">
      {/* Navigation */}
      <header className="border-b border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C9A227] text-[#0F172A] font-extrabold text-lg">
              ∫
            </span>
            <div>
              <p className="font-bold tracking-wide text-white">
                COURS 2BAC 2027
              </p>
              <p className="text-xs text-[#C9A227]">
                Mathématiques • 2BAC PC &amp; SVT
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/join"
              className="rounded-xl border border-white/20 px-4 py-2 text-sm font-medium text-white hover:bg-white/10 transition"
            >
              Rejoindre une séance
            </Link>
            <Link
              href={teacher ? "/dashboard" : "/login"}
              className="rounded-xl bg-[#C9A227] px-4 py-2 text-sm font-semibold text-[#0F172A] hover:bg-[#E5C158] transition"
            >
              {teacher ? "Mon espace professeur" : "Connexion Professeur"}
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 py-16 lg:py-24 grid lg:grid-cols-2 gap-12 items-center flex-1">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#C9A227]/40 bg-[#C9A227]/10 px-3.5 py-1 text-xs font-semibold text-[#E5C158]">
            <Sparkles className="h-3.5 w-3.5" />
            Plateforme interactive de classe • Lycée Marocain
          </span>

          <h1 className="mt-6 text-4xl sm:text-5xl font-bold leading-tight">
            Transformez chaque séance de mathématiques en{" "}
            <span className="text-[#E5C158]">expérience interactive</span>.
          </h1>

          <p className="mt-5 text-base text-slate-300 leading-relaxed max-w-xl">
            Le professeur présente le cours au vidéoprojecteur pendant que
            chaque élève participe depuis son téléphone : QCM, saisie de
            formules LaTeX, photos de cahier et correction collective
            progressive.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href={teacher ? "/dashboard" : "/login"}
              className="inline-flex items-center gap-2 rounded-xl bg-[#C9A227] px-6 py-3.5 text-sm font-bold text-[#0F172A] hover:bg-[#E5C158] transition shadow-lg"
            >
              <GraduationCap className="h-5 w-5" />
              {teacher ? "Accéder au Tableau de bord" : "Espace Professeur"}
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/join"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition"
            >
              <QrCode className="h-5 w-5 text-[#E5C158]" />
              Espace Élève (Code / QR)
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-6 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#C9A227] shrink-0" />
              <span>Auth Supabase SSR</span>
            </div>
            <div className="flex items-center gap-2">
              <MonitorPlay className="h-4 w-4 text-[#C9A227] shrink-0" />
              <span>Projecteur Anonyme</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-[#C9A227] shrink-0" />
              <span>PWA Sans Installation</span>
            </div>
          </div>
        </div>

        {/* Aperçu carte mathématique */}
        <div className="rounded-2xl bg-[#F8F7F4] text-[#0F172A] p-7 shadow-2xl border-2 border-[#C9A227]/40">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#64748B]">
            <span>Chapitre Pilote • 2BAC SVT-PC</span>
            <span className="rounded-full bg-[#15803D]/10 px-2.5 py-0.5 text-[#15803D]">
              KaTeX Natif
            </span>
          </div>
          <h2 className="mt-3 text-2xl font-bold text-[#0F172A]">
            Les Fonctions Primitives
          </h2>
          <div className="mt-5 rounded-xl bg-[#0F172A] p-5 text-white text-center">
            <MathRenderer
              display
              latex="F \text{ primitive de } f \text{ sur } I \iff \forall x \in I,\; F'(x) = f(x)"
            />
          </div>
          <div className="mt-5 space-y-2.5 text-sm">
            <div className="flex items-center justify-between rounded-xl bg-white p-3.5 border border-slate-200">
              <span>Réponse majoritaire (anonyme)</span>
              <span className="font-bold text-[#15803D]">71 % correct</span>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-white p-3.5 border border-slate-200">
              <span>Participation en direct</span>
              <span className="font-bold text-[#0F172A]">34 / 36 élèves</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}


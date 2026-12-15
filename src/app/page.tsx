import Link from "next/link";
import {
  FileText,
  Download,
  ArrowRight,
  BookOpen,
  Calendar,
  Award,
  CheckCircle2,
  Layers,
  QrCode,
  Sparkles,
} from "lucide-react";
import { MathRenderer } from "@/components/math/math-renderer";
import { SiteHeader } from "@/components/portfolio/site-header";
import { SiteFooter } from "@/components/portfolio/site-footer";
import {
  DEVOIR_LIBRE_2_S1_2BACSEF,
  EDUCATION_LEVELS,
  PORTFOLIO_RESOURCES,
  TEACHER_PROFILE,
} from "@/data/portfolio-catalog";
import { getAuthenticatedTeacher } from "@/lib/supabase/server";

export default async function HomePage() {
  const teacher = await getAuthenticatedTeacher();
  const recentResources = PORTFOLIO_RESOURCES.slice(0, 6);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F4] text-[#0F172A]">
      <SiteHeader isTeacherAuthenticated={Boolean(teacher)} />

      {/* Hero Portfolio Pr. Mohamed Tahiri */}
      <section className="bg-gradient-to-br from-[#0F172A] via-[#15223B] to-[#0B1221] text-white">
        <div className="mx-auto max-w-6xl px-6 py-14 lg:py-20 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C9A227]/40 bg-[#C9A227]/10 px-3.5 py-1 text-xs font-semibold text-[#E5C158]">
              <Sparkles className="h-3.5 w-3.5" />
              Portail Pédagogique Officiel • Année {TEACHER_PROFILE.academicYear}
            </span>

            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight tracking-tight">
              {TEACHER_PROFILE.brandName}
              <span className="block mt-2 text-2xl sm:text-3xl font-bold text-[#E5C158]">
                Mathématiques au Lycée • Tous les Niveaux
              </span>
            </h1>

            <p className="text-base text-slate-300 leading-relaxed max-w-xl">
              Retrouvez tous les <strong>Devoirs Libres</strong>,{" "}
              <strong>Devoirs Surveillés</strong>, <strong>Cours LaTeX</strong>,{" "}
              <strong>Séries d&apos;exercices</strong> et{" "}
              <strong>Examens Nationaux</strong> classés par niveau et par
              semestre (TCSF, 1BACSEF, 1BACSM, 2BACSEF PC/SVT &amp; 2BACSM).
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/devoirs/2bacsef-devoir-libre-2-s1"
                className="inline-flex items-center gap-2 rounded-xl bg-[#C9A227] px-5 py-3.5 text-sm font-bold text-[#0F172A] hover:bg-[#E5C158] transition shadow-lg"
              >
                <FileText className="h-4 w-4" />
                Devoir Libre N° 2 — 2BACSEF
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/niveaux"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition"
              >
                <Layers className="h-4 w-4 text-[#E5C158]" />
                Explorer tous les niveaux
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 text-xs">
              <div>
                <p className="text-xl font-extrabold text-[#E5C158]">5</p>
                <p className="text-slate-400">Niveaux Lycée BIOF</p>
              </div>
              <div>
                <p className="text-xl font-extrabold text-[#E5C158]">S1 &amp; S2</p>
                <p className="text-slate-400">Devoirs Libres &amp; DS</p>
              </div>
              <div>
                <p className="text-xl font-extrabold text-[#E5C158]">PDF + Live</p>
                <p className="text-slate-400">Supports &amp; Classe Direct</p>
              </div>
            </div>
          </div>

          {/* Carte Mise en avant : Devoir Libre N° 2 — S1 — 2BACSEF */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[#F8F7F4] text-[#0F172A] p-6 sm:p-7 shadow-2xl border-2 border-[#C9A227]/60 space-y-5">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#0F172A] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#E5C158]">
                  Nouveau • 2BACSEF
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#991B1B]/10 px-2.5 py-1 text-[11px] font-bold text-[#991B1B]">
                  <Calendar className="h-3.5 w-3.5" />
                  À rendre le {DEVOIR_LIBRE_2_S1_2BACSEF.dueDate}
                </span>
              </div>

              <div>
                <h2 className="text-2xl font-extrabold text-[#0F172A]">
                  Devoir Libre N° 2 — Semestre 1
                </h2>
                <p className="mt-1 text-xs font-medium text-[#64748B]">
                  {DEVOIR_LIBRE_2_S1_2BACSEF.level} • Sur 20 points •{" "}
                  {DEVOIR_LIBRE_2_S1_2BACSEF.pagesCount} pages PDF
                </p>
              </div>

              <div className="rounded-2xl bg-[#0F172A] p-4 text-white text-center space-y-2">
                <p className="text-[11px] uppercase tracking-wider text-[#E5C158] font-semibold">
                  Exercice 1 (12,5 pts) • Exercice 2 (7,5 pts)
                </p>
                <div className="overflow-x-auto text-sm">
                  <MathRenderer
                    display
                    latex="f(x) = \sqrt{x} - \frac{3}{\sqrt{x}} + 3 \quad ; \quad u_{n+1} = \frac{2u_n}{2u_n + 5}"
                  />
                </div>
              </div>

              <ul className="space-y-1.5 text-xs text-[#334155]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#15803D] shrink-0" />
                  <span>Énoncé intégral avec barème détaillé + indices</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#15803D] shrink-0" />
                  <span>PDF officiel LaTeX prêt à imprimer (7 pages)</span>
                </li>
              </ul>

              <div className="grid sm:grid-cols-2 gap-2.5">
                <Link
                  href="/devoirs/2bacsef-devoir-libre-2-s1"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0F172A] px-4 py-3 text-xs font-bold text-white hover:bg-[#1E293B] transition"
                >
                  <BookOpen className="h-4 w-4 text-[#E5C158]" />
                  Ouvrir le Devoir
                </Link>
                <a
                  href={DEVOIR_LIBRE_2_S1_2BACSEF.pdfUrl}
                  download
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border-2 border-[#0F172A] bg-white px-4 py-3 text-xs font-bold text-[#0F172A] hover:bg-slate-100 transition"
                >
                  <Download className="h-4 w-4" />
                  Télécharger PDF
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1 : Tous les Niveaux Scolaires */}
      <section className="mx-auto max-w-6xl w-full px-6 py-14 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#A17C0F]">
              Parcours Lycée Marocain (BIOF)
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
              Choisissez votre niveau scolaire
            </h2>
          </div>
          <Link
            href="/niveaux"
            className="text-sm font-bold text-[#0F172A] hover:text-[#C9A227] inline-flex items-center gap-1.5"
          >
            Voir tout le catalogue
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {EDUCATION_LEVELS.map((lvl) => (
            <Link
              key={lvl.slug}
              href={`/niveaux?level=${lvl.slug}`}
              className="group rounded-2xl bg-white p-6 border border-slate-200 hover:border-[#C9A227] hover:shadow-lg transition flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-xl bg-[#0F172A] px-3 py-1 text-xs font-extrabold text-[#E5C158]">
                    {lvl.code}
                  </span>
                  <span className="text-xs font-semibold text-[#64748B]">
                    {lvl.badge}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#0F172A] group-hover:text-[#8A6A0A] transition">
                  {lvl.name}
                </h3>
                <p className="mt-2 text-xs text-[#64748B] leading-relaxed">
                  {lvl.shortDesc}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#0F172A]">
                <span>
                  {lvl.chaptersCount} chapitres • {lvl.devoirsCount} devoirs
                </span>
                <ArrowRight className="h-4 w-4 text-[#C9A227] group-hover:translate-x-1 transition" />
              </div>
            </Link>
          ))}

          {/* Carte Classe Interactive */}
          <Link
            href="/join"
            className="group rounded-2xl bg-[#0F172A] p-6 text-white border border-[#C9A227]/40 hover:border-[#C9A227] transition flex flex-col justify-between gap-4"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#C9A227] px-3 py-1 text-xs font-extrabold text-[#0F172A]">
                <QrCode className="h-3.5 w-3.5" />
                En Classe Direct
              </span>
              <h3 className="mt-4 text-lg font-bold text-white">
                Rejoindre une séance interactive
              </h3>
              <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                Vous êtes en classe avec Pr. Mohamed Tahiri ? Entrez le code de
                séance ou scannez le QR Code projeté au tableau pour participer
                en direct.
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-bold text-[#E5C158]">
              <span>Entrer un code séance</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition" />
            </div>
          </Link>
        </div>
      </section>

      {/* Section 2 : Devoirs & Cours Récents (Semestre 1 & 2) */}
      <section className="bg-white border-y border-slate-200">
        <div className="mx-auto max-w-6xl px-6 py-14 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#A17C0F]">
                Devoirs Libres, Devoirs Surveillés &amp; Cours
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                Publications récentes — 2BAC &amp; Lycée
              </h2>
            </div>
            <Link
              href="/niveaux"
              className="rounded-xl bg-[#0F172A] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#1E293B] transition self-start sm:self-auto"
            >
              Filtrer tous les devoirs
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {recentResources.map((res) => (
              <article
                key={res.id}
                className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 ${
                  res.featured
                    ? "border-[#C9A227] bg-[#F8F7F4] shadow-md"
                    : "border-slate-200 bg-white"
                }`}
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold">
                    <span className="rounded-full bg-[#0F172A] px-2.5 py-0.5 text-[#E5C158]">
                      {res.levelCode} • {res.semester}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 ${
                        res.status === "disponible"
                          ? "bg-[#15803D]/10 text-[#15803D]"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {res.status === "disponible"
                        ? res.categoryLabel
                        : `${res.categoryLabel} • À venir`}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-[#0F172A]">
                    {res.title}
                  </h3>
                  <p className="text-xs text-[#64748B] leading-relaxed">
                    {res.subtitle}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {res.topics.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="rounded-lg bg-slate-100 px-2 py-0.5 text-[11px] text-slate-700"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200/80 flex items-center gap-2">
                  {res.interactiveUrl ? (
                    <Link
                      href={res.interactiveUrl}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0F172A] px-3 py-2 text-xs font-bold text-white hover:bg-[#1E293B]"
                    >
                      Consulter
                    </Link>
                  ) : (
                    <span className="flex-1 text-center rounded-xl bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-500">
                      Publication programmée
                    </span>
                  )}

                  {res.pdfUrl && (
                    <a
                      href={res.pdfUrl}
                      download
                      className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-[#0F172A] hover:bg-slate-50"
                      title="Télécharger le PDF"
                    >
                      <Download className="h-3.5 w-3.5" />
                      PDF
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3 : Présentation Portfolio Pr. Mohamed Tahiri */}
      <section className="mx-auto max-w-6xl w-full px-6 py-14">
        <div className="rounded-3xl bg-[#0F172A] text-white p-8 lg:p-10 grid lg:grid-cols-12 gap-8 items-center border border-[#C9A227]/30">
          <div className="lg:col-span-8 space-y-4">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E5C158]">
              <Award className="h-4 w-4" />
              À propos de l&apos;enseignant
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              {TEACHER_PROFILE.brandName} — {TEACHER_PROFILE.title}
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              {TEACHER_PROFILE.bio}
            </p>
            <div className="grid sm:grid-cols-2 gap-2.5 pt-2">
              {TEACHER_PROFILE.specialties.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-xs text-slate-200"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#C9A227] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 rounded-2xl bg-white/5 border border-white/10 p-6 space-y-4">
            <p className="text-sm font-bold text-[#E5C158]">
              Espace réservé au professeur
            </p>
            <p className="text-xs text-slate-300 leading-relaxed">
              Gérez vos classes 2BAC, éditez vos diapositives LaTeX et animez
              vos séances interactives au vidéoprojecteur.
            </p>
            <Link
              href={teacher ? "/dashboard" : "/login"}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#C9A227] px-4 py-3 text-xs font-bold text-[#0F172A] hover:bg-[#E5C158] transition"
            >
              {teacher ? "Ouvrir mon Tableau de bord" : "Se connecter (Professeur)"}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

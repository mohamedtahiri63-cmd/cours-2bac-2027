"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  Download,
  BookOpen,
  Calendar,
  Filter,
} from "lucide-react";
import {
  EDUCATION_LEVELS,
  PORTFOLIO_RESOURCES,
  type ResourceCategory,
} from "@/data/portfolio-catalog";

interface CatalogClientProps {
  initialLevel: string;
  initialSemester: string;
  initialCategory: string;
}

const CATEGORIES: { value: "all" | ResourceCategory; label: string }[] = [
  { value: "all", label: "Toutes catégories" },
  { value: "devoir_libre", label: "Devoirs Libres" },
  { value: "devoir_surveille", label: "Devoirs Surveillés" },
  { value: "cours", label: "Cours & Chapitres" },
  { value: "examen_national", label: "Examens Nationaux" },
];

export function CatalogClient({
  initialLevel,
  initialSemester,
  initialCategory,
}: CatalogClientProps) {
  const [level, setLevel] = useState(initialLevel);
  const [semester, setSemester] = useState(initialSemester);
  const [category, setCategory] = useState(initialCategory);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PORTFOLIO_RESOURCES.filter((item) => {
      if (level !== "all" && item.level !== level) return false;
      if (semester !== "all" && item.semester !== semester) return false;
      if (category !== "all" && item.category !== category) return false;
      if (q) {
        const hay =
          `${item.title} ${item.subtitle} ${item.levelCode} ${item.topics.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [level, semester, category, query]);

  const activeLevelObj = EDUCATION_LEVELS.find((l) => l.slug === level);

  return (
    <div className="space-y-8">
      <div className="rounded-3xl bg-[#0F172A] text-white p-7 sm:p-9 border border-[#C9A227]/30">
        <p className="text-xs font-bold uppercase tracking-widest text-[#E5C158]">
          Pr. Mohamed Tahiri • Bibliothèque Tous Niveaux
        </p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold">
          {activeLevelObj
            ? `${activeLevelObj.code} — ${activeLevelObj.name}`
            : "Devoirs, Cours & Examens — Tous les Niveaux"}
        </h1>
        <p className="mt-2 text-sm text-slate-300 max-w-2xl">
          {activeLevelObj
            ? activeLevelObj.shortDesc
            : "Filtrez par niveau (TCSF, 1BACSEF, 1BACSM, 2BACSEF, 2BACSM), par semestre (S1 / S2) ou par type de devoir."}
        </p>
      </div>

      {/* Onglets Niveaux */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setLevel("all")}
          className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
            level === "all"
              ? "bg-[#0F172A] text-[#E5C158] shadow-sm"
              : "bg-white border border-slate-200 text-[#0F172A] hover:border-[#C9A227]"
          }`}
        >
          Tous les niveaux
        </button>
        {EDUCATION_LEVELS.map((lvl) => (
          <button
            key={lvl.slug}
            type="button"
            onClick={() => setLevel(lvl.slug)}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
              level === lvl.slug
                ? "bg-[#0F172A] text-[#E5C158] shadow-sm"
                : "bg-white border border-slate-200 text-[#0F172A] hover:border-[#C9A227]"
            }`}
          >
            {lvl.code}
          </button>
        ))}
      </div>

      {/* Filtres Semestre, Catégorie & Recherche */}
      <div className="rounded-2xl bg-white p-4 border border-slate-200 grid sm:grid-cols-2 lg:grid-cols-4 gap-3 items-center">
        <div className="relative lg:col-span-2">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher un devoir, chapitre, notion (ex. Devoir Libre N°2, Suites)..."
            className="w-full rounded-xl border border-slate-300 pl-10 pr-4 py-2.5 text-xs text-[#0F172A] focus:border-[#0F172A] focus:outline-none"
          />
        </div>

        <select
          value={semester}
          onChange={(e) => setSemester(e.target.value)}
          className="rounded-xl border border-slate-300 px-3 py-2.5 text-xs font-semibold text-[#0F172A]"
        >
          <option value="all">Semestre 1 &amp; 2</option>
          <option value="S1">Semestre 1 (S1)</option>
          <option value="S2">Semestre 2 (S2)</option>
        </select>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-xl border border-slate-300 px-3 py-2.5 text-xs font-semibold text-[#0F172A]"
        >
          {CATEGORIES.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </select>
      </div>

      {/* Résultats */}
      <div className="flex items-center justify-between text-xs text-[#64748B]">
        <span className="inline-flex items-center gap-1.5 font-semibold">
          <Filter className="h-3.5 w-3.5 text-[#C9A227]" />
          {filtered.length} ressource(s) trouvée(s)
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-white p-10 text-center border border-slate-200 space-y-2">
          <p className="text-sm font-bold text-[#0F172A]">
            Aucune ressource ne correspond à ces filtres.
          </p>
          <button
            type="button"
            onClick={() => {
              setLevel("all");
              setSemester("all");
              setCategory("all");
              setQuery("");
            }}
            className="text-xs font-semibold text-[#8A6A0A] underline"
          >
            Réinitialiser les filtres
          </button>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((res) => (
            <article
              key={res.id}
              className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 ${
                res.featured
                  ? "border-2 border-[#C9A227] bg-white shadow-md"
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
                      ? `${res.categoryLabel} • Disponible`
                      : `${res.categoryLabel} • Bientôt`}
                  </span>
                </div>

                <h2 className="text-base font-bold text-[#0F172A]">
                  {res.title}
                </h2>
                <p className="text-xs text-[#64748B] leading-relaxed">
                  {res.subtitle}
                </p>

                {res.dueDate && (
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#991B1B]">
                    <Calendar className="h-3.5 w-3.5" />
                    À rendre au plus tard le {res.dueDate}
                  </p>
                )}

                <div className="flex flex-wrap gap-1.5">
                  {res.topics.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg bg-slate-100 px-2 py-0.5 text-[11px] text-slate-700"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center gap-2">
                {res.interactiveUrl ? (
                  <Link
                    href={res.interactiveUrl}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0F172A] px-3 py-2.5 text-xs font-bold text-white hover:bg-[#1E293B]"
                  >
                    <BookOpen className="h-3.5 w-3.5 text-[#E5C158]" />
                    Ouvrir
                  </Link>
                ) : (
                  <span className="flex-1 text-center rounded-xl bg-slate-100 px-3 py-2.5 text-xs font-semibold text-slate-500">
                    Bientôt disponible
                  </span>
                )}

                {res.pdfUrl && (
                  <a
                    href={res.pdfUrl}
                    download
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-xs font-bold text-[#0F172A] hover:bg-slate-50"
                  >
                    <Download className="h-3.5 w-3.5" />
                    PDF
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

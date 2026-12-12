"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Save,
  CheckCircle2,
  Radio,
} from "lucide-react";
import { MathRenderer } from "@/components/math/math-renderer";
import { PILOT_CHAPTER } from "@/data/pilot-primitives";
import type { CourseSlide, SlideType } from "@/types/domain";

const SLIDE_TYPES: { value: SlideType; label: string }[] = [
  { value: "presentation", label: "Présentation" },
  { value: "cours", label: "Cours" },
  { value: "definition", label: "Définition" },
  { value: "propriete", label: "Propriété / Théorème" },
  { value: "exemple", label: "Exemple corrigé" },
  { value: "exercice", label: "Exercice" },
  { value: "question", label: "Question interactive" },
  { value: "synthese", label: "Synthèse" },
];

export function SlideEditor() {
  const code = PILOT_CHAPTER.joinCode;
  const [slides, setSlides] = useState<CourseSlide[]>([]);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    fetch(`/api/live/${code}/state?role=teacher`)
      .then((r) => r.json())
      .then((data: { slides?: CourseSlide[] }) => {
        if (data.slides) setSlides(data.slides);
      })
      .catch(() => {});
  }, [code]);

  const current = slides[selectedIdx];

  const updateCurrent = (patch: Partial<CourseSlide>) => {
    setSlides((prev) =>
      prev.map((s, idx) => (idx === selectedIdx ? { ...s, ...patch } : s))
    );
    setSavedNotice(false);
  };

  const addSlide = () => {
    const newSlide: CourseSlide = {
      id: `s-${Date.now()}`,
      order: slides.length + 1,
      phase: `Phase ${slides.length + 1} — Nouvelle étape`,
      type: "cours",
      title: "Nouvelle diapositive de mathématiques",
      body: "Saisissez votre explication pédagogique ici...",
      formulaLatex: "F'(x) = f(x)",
      revealSteps: [
        {
          id: `r-${Date.now()}`,
          label: "Étape 1",
          text: "Explication révélée progressivement au vidéoprojecteur.",
        },
      ],
    };
    setSlides((prev) => [...prev, newSlide]);
    setSelectedIdx(slides.length);
    setSavedNotice(false);
  };

  const removeSlide = (idx: number) => {
    if (slides.length <= 1) return;
    setSlides((prev) => prev.filter((_, i) => i !== idx));
    setSelectedIdx((prev) => Math.max(0, prev >= idx ? prev - 1 : prev));
    setSavedNotice(false);
  };

  const moveSlide = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= slides.length) return;
    setSlides((prev) => {
      const next = [...prev];
      const [item] = next.splice(idx, 1);
      next.splice(target, 0, item);
      return next;
    });
    setSelectedIdx(target);
    setSavedNotice(false);
  };

  const handleSaveToLive = async () => {
    setSaving(true);
    try {
      const res = await fetch(`/api/live/${code}/control`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "update_slides", slides }),
      });
      if (res.ok) setSavedNotice(true);
    } finally {
      setSaving(false);
    }
  };

  if (!current) {
    return (
      <div className="rounded-2xl bg-white p-8 text-center border border-slate-200">
        Chargement de l&apos;éditeur de cours...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0F172A]">
            Éditeur de Cours &amp; Diapositives
          </h1>
          <p className="mt-1 text-sm text-[#64748B]">
            Chapitre : <strong>{PILOT_CHAPTER.title}</strong> • Modifiez les
            diapositives sans programmer avec aperçu KaTeX instantané.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {savedNotice && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#15803D]">
              <CheckCircle2 className="h-4 w-4" />
              Synchronisé avec la séance live
            </span>
          )}
          <button
            type="button"
            disabled={saving}
            onClick={handleSaveToLive}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#1E293B] disabled:opacity-50"
          >
            <Save className="h-4 w-4 text-[#C9A227]" />
            {saving ? "Enregistrement..." : "Enregistrer & Publier Live"}
          </button>
          <Link
            href="/sessions/live"
            className="inline-flex items-center gap-2 rounded-xl bg-[#C9A227] px-4 py-2.5 text-xs font-bold text-[#0F172A] hover:bg-[#E5C158]"
          >
            <Radio className="h-4 w-4" />
            Ouvrir Pupitre
          </Link>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Colonne gauche : pellicule des diapositives */}
        <aside className="lg:col-span-3 rounded-2xl bg-white p-4 border border-slate-200 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
              Diapositives ({slides.length})
            </h2>
            <button
              type="button"
              onClick={addSlide}
              className="inline-flex items-center gap-1 rounded-lg bg-[#0F172A] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-[#1E293B]"
            >
              <Plus className="h-3.5 w-3.5 text-[#E5C158]" />
              Ajouter
            </button>
          </div>

          <div className="space-y-2 max-h-[65vh] overflow-y-auto">
            {slides.map((s, idx) => (
              <div
                key={s.id}
                onClick={() => setSelectedIdx(idx)}
                className={`cursor-pointer rounded-xl border p-3 transition ${
                  idx === selectedIdx
                    ? "border-[#0F172A] bg-[#0F172A] text-white"
                    : "border-slate-200 bg-[#F8F7F4] text-[#0F172A] hover:border-[#C9A227]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#C9A227]">
                    #{idx + 1} • {s.type}
                  </span>
                  <div
                    className="flex items-center gap-1"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      onClick={() => moveSlide(idx, -1)}
                      className="p-0.5 opacity-70 hover:opacity-100"
                      title="Monter"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveSlide(idx, 1)}
                      className="p-0.5 opacity-70 hover:opacity-100"
                      title="Descendre"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeSlide(idx)}
                      className="p-0.5 opacity-70 hover:text-red-400"
                      title="Supprimer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <p className="mt-1 text-xs font-semibold line-clamp-2">
                  {s.title}
                </p>
              </div>
            ))}
          </div>
        </aside>

        {/* Colonne centrale + droite : Édition + Aperçu 16:9 */}
        <div className="lg:col-span-9 space-y-6">
          {/* Aperçu fidèle vidéoprojecteur */}
          <div className="rounded-2xl bg-[#0F172A] p-7 text-white border-2 border-[#C9A227]/40 space-y-4">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold uppercase tracking-wider text-[#E5C158]">
                Aperçu Vidéoprojecteur • {current.phase}
              </span>
              <span className="rounded-full bg-white/10 px-2.5 py-0.5 uppercase text-[10px] font-bold">
                {current.type}
              </span>
            </div>
            <h2 className="text-2xl font-bold">{current.title}</h2>
            <p className="text-sm text-slate-200">{current.body}</p>
            {current.formulaLatex && (
              <div className="rounded-xl bg-[#F8F7F4] text-[#0F172A] p-4 text-center border-l-4 border-[#C9A227]">
                <MathRenderer display latex={current.formulaLatex} />
              </div>
            )}
          </div>

          {/* Formulaire d'édition sans code */}
          <div className="rounded-2xl bg-white p-6 border border-slate-200 grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600">
                Type de diapositive
              </label>
              <select
                value={current.type}
                onChange={(e) =>
                  updateCurrent({ type: e.target.value as SlideType })
                }
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm text-[#0F172A]"
              >
                {SLIDE_TYPES.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600">
                Phase pédagogique
              </label>
              <input
                type="text"
                value={current.phase}
                onChange={(e) => updateCurrent({ phase: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm text-[#0F172A]"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold uppercase text-slate-600">
                Titre de la diapositive
              </label>
              <input
                type="text"
                value={current.title}
                onChange={(e) => updateCurrent({ title: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-semibold text-[#0F172A]"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold uppercase text-slate-600">
                Texte explicatif / Énoncé
              </label>
              <textarea
                rows={3}
                value={current.body}
                onChange={(e) => updateCurrent({ body: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm text-[#0F172A]"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold uppercase text-slate-600">
                Formule mathématique principale (LaTeX — macros \R, \dx)
              </label>
              <input
                type="text"
                value={current.formulaLatex ?? ""}
                onChange={(e) => updateCurrent({ formulaLatex: e.target.value })}
                placeholder="Ex: \int u'(x)[u(x)]^n \dx = \frac{[u(x)]^{n+1}}{n+1} + k"
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2.5 font-mono text-xs text-[#0F172A]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


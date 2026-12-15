"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  Download,
  ExternalLink,
  Lightbulb,
  CheckCircle2,
  FileText,
  Eye,
  EyeOff,
} from "lucide-react";
import { MathRenderer } from "@/components/math/math-renderer";
import { DEVOIR_LIBRE_2_S1_2BACSEF } from "@/data/portfolio-catalog";

export function DevoirInteractive() {
  const devoir = DEVOIR_LIBRE_2_S1_2BACSEF;
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});
  const [openCorrections, setOpenCorrections] = useState<Record<string, boolean>>({});
  const [showPdfPreview, setShowPdfPreview] = useState(false);

  const toggleHint = (key: string) =>
    setOpenHints((prev) => ({ ...prev, [key]: !prev[key] }));

  const toggleCorrection = (key: string) =>
    setOpenCorrections((prev) => ({ ...prev, [key]: !prev[key] }));

  const toggleAllCorrections = (show: boolean) => {
    const map: Record<string, boolean> = {};
    devoir.sections.forEach((sec) =>
      sec.questions.forEach((q) => {
        map[`${sec.id}-${q.number}`] = show;
      })
    );
    setOpenCorrections(map);
  };

  const anyCorrectionOpen = Object.values(openCorrections).some(Boolean);

  return (
    <div className="space-y-8">
      {/* Fil d'Ariane */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-semibold text-[#64748B]">
        <Link
          href="/niveaux?level=2bacsef"
          className="inline-flex items-center gap-1.5 text-[#0F172A] hover:text-[#C9A227]"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour aux devoirs 2BACSEF
        </Link>
        <span>Année scolaire : {devoir.academicYear}</span>
      </div>

      {/* En-tête officiel du Devoir Libre N° 2 */}
      <section className="rounded-3xl bg-[#0F172A] text-white p-7 sm:p-9 border-2 border-[#C9A227]/50 shadow-xl space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#C9A227] px-3 py-1 text-xs font-extrabold text-[#0F172A]">
              2BACSEF • Semestre 1
            </span>
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-slate-200">
              Sur {devoir.totalPoints} points • {devoir.pagesCount} pages PDF
            </span>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#991B1B] px-3.5 py-1 text-xs font-bold text-white">
            <Calendar className="h-3.5 w-3.5" />
            À rendre au plus tard le {devoir.dueDate}
          </span>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#E5C158]">
            {devoir.teacher} — Mathématiques ({devoir.academicYear})
          </p>
          <h1 className="mt-1.5 text-3xl sm:text-4xl font-extrabold">
            {devoir.title}
          </h1>
          <p className="mt-2 text-sm text-slate-300">{devoir.level}</p>
        </div>

        {/* Barre d'actions PDF & Corrigé */}
        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href={devoir.pdfUrl}
            download
            className="inline-flex items-center gap-2 rounded-xl bg-[#C9A227] px-5 py-3 text-xs sm:text-sm font-bold text-[#0F172A] hover:bg-[#E5C158] transition"
          >
            <Download className="h-4 w-4" />
            Télécharger le PDF officiel (7 pages)
          </a>

          <a
            href={devoir.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/5 px-4 py-3 text-xs sm:text-sm font-semibold text-white hover:bg-white/10 transition"
          >
            <ExternalLink className="h-4 w-4 text-[#E5C158]" />
            Ouvrir / Imprimer PDF
          </a>

          <button
            type="button"
            onClick={() => setShowPdfPreview((v) => !v)}
            className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/5 px-4 py-3 text-xs sm:text-sm font-semibold text-white hover:bg-white/10 transition"
          >
            <FileText className="h-4 w-4 text-[#E5C158]" />
            {showPdfPreview ? "Masquer l'aperçu PDF" : "Aperçu du PDF ici"}
          </button>

          <button
            type="button"
            onClick={() => toggleAllCorrections(!anyCorrectionOpen)}
            className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/10 px-4 py-3 text-xs sm:text-sm font-semibold text-emerald-300 hover:bg-emerald-500/20 transition"
          >
            {anyCorrectionOpen ? (
              <>
                <EyeOff className="h-4 w-4" /> Masquer les corrigés
              </>
            ) : (
              <>
                <Eye className="h-4 w-4" /> Afficher tous les corrigés
              </>
            )}
          </button>
        </div>
      </section>

      {/* Aperçu PDF intégré optionnel */}
      {showPdfPreview && (
        <section className="rounded-2xl bg-white p-4 border border-slate-200 shadow-sm space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-[#0F172A]">
            <span>Document PDF original — {devoir.title}</span>
            <a
              href={devoir.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-[#8A6A0A]"
            >
              Plein écran
            </a>
          </div>
          <iframe
            src={devoir.pdfUrl}
            title={devoir.title}
            className="w-full h-[72vh] rounded-xl border border-slate-200"
          />
        </section>
      )}

      {/* Énoncé complet structuré par Exercice & Partie */}
      <div className="space-y-8">
        {devoir.sections.map((section) => (
          <section
            key={section.id}
            className="rounded-3xl bg-white border border-slate-200 shadow-xs overflow-hidden"
          >
            <div className="bg-[#0F172A] px-6 py-4 text-white flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base sm:text-lg font-extrabold">
                {section.title}
              </h2>
              {section.points && (
                <span className="rounded-full bg-[#C9A227]/20 border border-[#C9A227]/50 px-3 py-0.5 text-xs font-bold text-[#E5C158]">
                  {section.points}
                </span>
              )}
            </div>

            <div className="p-6 space-y-5">
              {section.introText && (
                <p className="text-sm text-[#334155] leading-relaxed">
                  {section.introText}
                </p>
              )}

              {section.introLatex && (
                <div className="rounded-2xl bg-[#F8F7F4] border-l-4 border-[#C9A227] px-5 py-4 text-center overflow-x-auto">
                  <MathRenderer display latex={section.introLatex} />
                </div>
              )}

              <div className="divide-y divide-slate-200">
                {section.questions.map((q) => {
                  const key = `${section.id}-${q.number}`;
                  const hintOpen = Boolean(openHints[key]);
                  const corrOpen = Boolean(openCorrections[key]);

                  return (
                    <div key={key} className="py-5 first:pt-2 last:pb-1 space-y-3">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-3">
                          <span className="inline-flex h-8 min-w-10 shrink-0 items-center justify-center rounded-xl bg-[#0F172A] px-2.5 text-xs font-extrabold text-[#E5C158]">
                            {q.number}
                          </span>
                          <div className="text-sm sm:text-base text-[#0F172A] leading-relaxed pt-0.5">
                            {q.statementParts.map((part, i) =>
                              part.latex ? (
                                <MathRenderer
                                  key={i}
                                  latex={part.latex}
                                  display={part.display}
                                />
                              ) : (
                                <span key={i}>{part.text}</span>
                              )
                            )}
                          </div>
                        </div>

                        <span className="shrink-0 rounded-full bg-slate-100 border border-slate-200 px-2.5 py-1 text-[11px] font-bold text-[#475569]">
                          {q.points}
                        </span>
                      </div>

                      <div className="pl-0 sm:pl-13 flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => toggleHint(key)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#C9A227]/50 bg-[#C9A227]/10 px-3 py-1.5 text-xs font-bold text-[#8A6A0A] hover:bg-[#C9A227]/20 transition"
                        >
                          <Lightbulb className="h-3.5 w-3.5" />
                          {hintOpen ? "Masquer l'indice" : "Indice / Méthode"}
                        </button>

                        <button
                          type="button"
                          onClick={() => toggleCorrection(key)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#15803D]/30 bg-[#15803D]/10 px-3 py-1.5 text-xs font-bold text-[#15803D] hover:bg-[#15803D]/20 transition"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          {corrOpen
                            ? "Masquer la correction"
                            : "Voir éléments de correction"}
                        </button>
                      </div>

                      {hintOpen && (
                        <div className="sm:ml-13 rounded-xl bg-amber-50 border border-amber-200 p-3.5 text-xs text-amber-950 leading-relaxed">
                          <strong>Indice :</strong> {q.hint}
                        </div>
                      )}

                      {corrOpen && (
                        <div className="sm:ml-13 rounded-xl bg-[#15803D]/5 border border-[#15803D]/30 p-4 space-y-2">
                          <p className="text-[11px] font-bold uppercase tracking-wider text-[#15803D]">
                            Éléments de correction
                          </p>
                          {q.correctionSteps.map((st, idx) => (
                            <div key={idx} className="space-y-1">
                              {st.text && (
                                <p className="text-xs sm:text-sm text-[#0F172A]">
                                  {st.text}
                                </p>
                              )}
                              {st.latex && (
                                <div className="overflow-x-auto text-sm text-[#0F172A]">
                                  <MathRenderer display latex={st.latex} />
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

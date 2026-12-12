"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { QRCodeSVG } from "qrcode.react";
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  ArrowLeft,
  QrCode,
  Users,
  Sparkles,
  CheckCircle2,
  PauseCircle,
} from "lucide-react";
import { MathRenderer } from "@/components/math/math-renderer";
import { PILOT_CHAPTER } from "@/data/pilot-primitives";
import type { CourseSlide, QuestionState, SessionStatus } from "@/types/domain";

interface ProjectorState {
  code: string;
  chapterTitle: string;
  track: string;
  status: SessionStatus;
  totalSlides: number;
  currentSlideIndex: number;
  revealCount: number;
  totalRevealSteps: number;
  questionState: QuestionState;
  questionEndsAt: string | null;
  participantsCount: number;
  responsesCount: number;
  optionCounts: Record<string, number>;
  spotlight: {
    id: string;
    format: string;
    selectedOptionId?: string;
    textValue?: string;
    latexValue?: string;
    photoDataUrl?: string;
    teacherComment?: string;
  } | null;
  currentSlide: CourseSlide | null;
}

export function ProjectorView() {
  const code = PILOT_CHAPTER.joinCode;
  const [state, setState] = useState<ProjectorState | null>(null);
  const [showLobbyQr, setShowLobbyQr] = useState(false);

  useEffect(() => {
    const es = new EventSource(`/api/live/${code}/stream?role=projector`);
    es.onmessage = (event) => {
      try {
        setState(JSON.parse(event.data) as ProjectorState);
      } catch {
        // Ignore
      }
    };
    return () => es.close();
  }, [code]);

  const sendControl = async (payload: Record<string, unknown>) => {
    await fetch(`/api/live/${code}/control`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!state) return;
      if (e.key === "ArrowRight" && state.currentSlideIndex < state.totalSlides - 1) {
        void sendControl({ action: "set_slide", slideIndex: state.currentSlideIndex + 1 });
      } else if (e.key === "ArrowLeft" && state.currentSlideIndex > 0) {
        void sendControl({ action: "set_slide", slideIndex: state.currentSlideIndex - 1 });
      } else if (e.key === " ") {
        e.preventDefault();
        void sendControl({
          action: "set_reveal",
          revealCount:
            state.revealCount < state.totalRevealSteps ? state.revealCount + 1 : 0,
        });
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [state]);

  if (!state || !state.currentSlide) {
    return (
      <main className="min-h-screen bg-[#0F172A] text-white flex items-center justify-center">
        <p className="text-lg font-semibold text-[#E5C158]">
          Synchronisation avec la séance {code}...
        </p>
      </main>
    );
  }

  const slide = state.currentSlide;
  const joinUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/join?code=${state.code}`
      : `http://localhost:3000/join?code=${state.code}`;

  const showResults =
    state.questionState === "results_shown" ||
    state.questionState === "correction_shown";

  return (
    <main className="min-h-screen bg-[#0F172A] text-white flex flex-col justify-between p-8 lg:p-12">
      {/* En-tête minimaliste vidéoprojecteur */}
      <header className="flex items-center justify-between border-b border-white/15 pb-4">
        <div className="flex items-center gap-4">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C9A227] text-[#0F172A] font-extrabold text-xl">
            ∫
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#E5C158]">
              {state.track} • {slide.phase}
            </p>
            <p className="text-base font-semibold text-white">
              {state.chapterTitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-3.5 py-2 text-xs font-semibold">
            <Users className="h-4 w-4 text-[#E5C158]" />
            {state.participantsCount} connectés
            {slide.question && ` • ${state.responsesCount} réponses`}
          </span>
          <span className="rounded-xl bg-white/10 px-4 py-2 text-sm font-mono font-bold tracking-widest text-[#E5C158]">
            CODE : {state.code}
          </span>
          <button
            type="button"
            onClick={() => setShowLobbyQr((v) => !v)}
            className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-3.5 py-2 text-xs font-semibold hover:bg-white/10"
          >
            <QrCode className="h-4 w-4 text-[#E5C158]" />
            QR
          </button>
          <Link
            href="/sessions/live"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 px-3.5 py-2 text-xs font-semibold hover:bg-white/10"
          >
            <ArrowLeft className="h-4 w-4" />
            Pupitre
          </Link>
        </div>
      </header>

      {/* État Pause / QR / Spotlight Anonyme / Diapositive */}
      {state.status === "paused" ? (
        <section className="my-auto text-center space-y-4">
          <PauseCircle className="h-16 w-16 text-[#E5C158] mx-auto" />
          <h1 className="text-4xl font-bold">Séance momentanément en pause</h1>
          <p className="text-slate-300 text-lg">
            Le cours va reprendre dans quelques instants.
          </p>
        </section>
      ) : showLobbyQr ? (
        <section className="my-auto flex flex-col items-center text-center gap-6 py-8">
          <h1 className="text-4xl font-bold">
            Rejoignez la séance sur votre téléphone
          </h1>
          <div className="rounded-3xl bg-white p-6 shadow-2xl">
            <QRCodeSVG value={joinUrl} size={240} fgColor="#0F172A" />
          </div>
          <p className="text-5xl font-extrabold tracking-[0.25em] text-[#E5C158]">
            {state.code}
          </p>
          <p className="text-slate-300 text-lg">
            {state.participantsCount} élèves connectés • Affichage strictement
            anonyme au tableau
          </p>
        </section>
      ) : state.spotlight ? (
        <section className="my-auto max-w-4xl w-full mx-auto space-y-6 py-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#C9A227]/20 border border-[#C9A227] px-4 py-1.5 text-sm font-bold text-[#E5C158]">
            <Sparkles className="h-4 w-4" />
            Réponse d&apos;élève sélectionnée — Projection Anonyme
          </div>
          <div className="rounded-3xl bg-[#F8F7F4] text-[#0F172A] p-8 shadow-2xl border-4 border-[#C9A227]">
            {state.spotlight.latexValue && (
              <div className="text-3xl text-center py-4">
                <MathRenderer display latex={state.spotlight.latexValue} />
              </div>
            )}
            {state.spotlight.textValue && (
              <p className="text-2xl font-medium text-center">
                {state.spotlight.textValue}
              </p>
            )}
            {state.spotlight.photoDataUrl && (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={state.spotlight.photoDataUrl}
                alt="Copie anonyme projetée"
                className="max-h-[58vh] w-full object-contain rounded-2xl mx-auto"
              />
            )}
          </div>
        </section>
      ) : (
        <section className="my-auto max-w-5xl w-full mx-auto space-y-6 py-6">
          <div className="flex items-center justify-between gap-4">
            <h1 className="text-3xl lg:text-5xl font-bold text-white leading-tight">
              {slide.title}
            </h1>
            {state.questionState === "open" && (
              <span className="shrink-0 rounded-full bg-emerald-500/20 border border-emerald-400 px-4 py-1.5 text-sm font-bold text-emerald-300 animate-pulse">
                Réponses ouvertes sur vos téléphones
              </span>
            )}
          </div>

          <p className="text-lg lg:text-2xl text-slate-200 leading-relaxed">
            {slide.body}
          </p>

          {slide.formulaLatex && (
            <div className="rounded-2xl bg-[#F8F7F4] text-[#0F172A] px-8 py-6 text-2xl lg:text-3xl text-center border-l-8 border-[#C9A227] shadow-2xl">
              <MathRenderer display latex={slide.formulaLatex} />
            </div>
          )}

          {slide.tableRows && (
            <div className="rounded-2xl bg-[#F8F7F4] text-[#0F172A] overflow-hidden shadow-2xl">
              <table className="w-full text-left text-lg">
                <thead className="bg-[#1E293B] text-[#E5C158] text-sm uppercase">
                  <tr>
                    <th className="px-6 py-3.5">Fonction f(x)</th>
                    <th className="px-6 py-3.5">Primitive F(x)</th>
                    <th className="px-6 py-3.5">Intervalle I</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {slide.tableRows.map((row, idx) => (
                    <tr key={idx}>
                      <td className="px-6 py-3">
                        <MathRenderer latex={row.fn} />
                      </td>
                      <td className="px-6 py-3 font-bold">
                        <MathRenderer latex={row.primitive} />
                      </td>
                      <td className="px-6 py-3 text-base text-slate-600">
                        <MathRenderer latex={row.domain} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Graphique agrégé anonyme QCM / Vrai-Faux */}
          {showResults && slide.question?.options && (
            <div className="grid sm:grid-cols-2 gap-4">
              {slide.question.options.map((opt) => {
                const count = state.optionCounts[opt.id] ?? 0;
                const pct =
                  state.responsesCount > 0
                    ? Math.round((count / state.responsesCount) * 100)
                    : 0;
                const highlightCorrect =
                  state.questionState === "correction_shown" && opt.isCorrect;

                return (
                  <div
                    key={opt.id}
                    className={`rounded-2xl p-4 border-2 ${
                      highlightCorrect
                        ? "border-emerald-400 bg-emerald-500/20"
                        : "border-white/15 bg-white/10"
                    }`}
                  >
                    <div className="flex items-center justify-between text-lg font-bold">
                      <span className="flex items-center gap-2">
                        <span className="text-[#E5C158]">{opt.label}.</span>
                        {opt.latex ? (
                          <MathRenderer latex={opt.latex} />
                        ) : (
                          <span>{opt.text}</span>
                        )}
                      </span>
                      <span className="flex items-center gap-1.5">
                        {highlightCorrect && (
                          <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                        )}
                        {pct} %
                      </span>
                    </div>
                    <div className="mt-3 h-2.5 w-full rounded-full bg-white/15 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${
                          highlightCorrect ? "bg-emerald-400" : "bg-[#C9A227]"
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Révélation progressive synchronisée */}
          {slide.revealSteps.length > 0 && (
            <div className="space-y-3">
              {slide.revealSteps.map((step) => (
                <div
                  key={step.id}
                  className="rounded-2xl bg-white/10 border border-[#C9A227]/50 p-5"
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-[#E5C158]">
                    {step.label}
                  </p>
                  <p className="mt-1.5 text-lg lg:text-xl text-white">
                    {step.text}
                  </p>
                  {step.latex && (
                    <div className="mt-2 text-2xl text-[#E5C158]">
                      <MathRenderer latex={step.latex} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Pied de page discret avec raccourcis clavier */}
      <footer className="flex items-center justify-between border-t border-white/15 pt-4 text-xs sm:text-sm">
        <span className="text-slate-400">
          Mode Projecteur Anonyme • Diapositive {state.currentSlideIndex + 1} /{" "}
          {state.totalSlides} • Raccourcis : ← → et Espace
        </span>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            disabled={state.currentSlideIndex === 0}
            onClick={() =>
              sendControl({
                action: "set_slide",
                slideIndex: state.currentSlideIndex - 1,
              })
            }
            className="inline-flex items-center gap-1 rounded-xl bg-white/10 px-3.5 py-2 font-semibold hover:bg-white/20 disabled:opacity-30"
          >
            <ChevronLeft className="h-4 w-4" />
            Préc.
          </button>

          <button
            type="button"
            disabled={state.totalRevealSteps === 0}
            onClick={() =>
              sendControl({
                action: "set_reveal",
                revealCount:
                  state.revealCount < state.totalRevealSteps
                    ? state.revealCount + 1
                    : 0,
              })
            }
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#C9A227] px-4 py-2 font-bold text-[#0F172A] hover:bg-[#E5C158] disabled:opacity-30"
          >
            <Eye className="h-4 w-4" />
            Révéler ({state.revealCount}/{state.totalRevealSteps})
          </button>

          <button
            type="button"
            disabled={state.currentSlideIndex === state.totalSlides - 1}
            onClick={() =>
              sendControl({
                action: "set_slide",
                slideIndex: state.currentSlideIndex + 1,
              })
            }
            className="inline-flex items-center gap-1 rounded-xl bg-white/10 px-3.5 py-2 font-semibold hover:bg-white/20 disabled:opacity-30"
          >
            Suiv.
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </footer>
    </main>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { QRCodeSVG } from "qrcode.react";
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  MonitorPlay,
  QrCode,
  Users,
  CheckCircle2,
  Play,
  Square,
  BarChart3,
  Pause,
  Sparkles,
  Smartphone,
  Camera,
  X,
} from "lucide-react";
import { MathRenderer } from "@/components/math/math-renderer";
import { PILOT_CHAPTER } from "@/data/pilot-primitives";
import type {
  CourseSlide,
  LiveResponse,
  LiveSessionState,
  QuestionState,
  SessionStatus,
} from "@/types/domain";

interface TeacherStreamPayload extends LiveSessionState {
  currentSlide: CourseSlide;
  currentResponses: LiveResponse[];
  responsesCount: number;
}

export function LiveConsole() {
  const code = PILOT_CHAPTER.joinCode;
  const [state, setState] = useState<TeacherStreamPayload | null>(null);
  const [connected, setConnected] = useState(false);
  const [showQr, setShowQr] = useState(false);
  const [timerChoice, setTimerChoice] = useState<number>(60);
  const [zoomPhoto, setZoomPhoto] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const es = new EventSource(`/api/live/${code}/stream?role=teacher`);
    es.onopen = () => setConnected(true);
    es.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data) as TeacherStreamPayload;
        setState(data);
        setConnected(true);
      } catch {
        // Ignore malformed event
      }
    };
    es.onerror = () => setConnected(false);
    return () => es.close();
  }, [code]);

  const sendControl = async (payload: Record<string, unknown>) => {
    setBusy(true);
    try {
      await fetch(`/api/live/${code}/control`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } finally {
      setBusy(false);
    }
  };

  if (!state) {
    return (
      <div className="rounded-2xl bg-white p-10 text-center border border-slate-200">
        <p className="text-sm font-semibold text-[#0F172A]">
          Connexion au canal temps réel de la séance {code}...
        </p>
      </div>
    );
  }

  const slide = state.currentSlide;
  const joinUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/join?code=${state.code}`
      : `http://localhost:3000/join?code=${state.code}`;

  const totalParticipants = state.participants.length;
  const pendingCount = Math.max(0, totalParticipants - state.responsesCount);

  return (
    <div className="space-y-6">
      {/* Bandeau principal temps réel */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#0F172A] p-5 text-white">
        <div className="flex items-center gap-3">
          <span
            className={`h-3 w-3 rounded-full ${
              connected ? "bg-emerald-400 animate-pulse" : "bg-amber-400"
            }`}
          />
          <div>
            <p className="text-xs uppercase tracking-wider text-[#E5C158] font-semibold">
              Pupitre Live Professeur • Code : {state.code} • Statut :{" "}
              {state.status.toUpperCase()}
            </p>
            <h1 className="text-lg font-bold">{state.chapterTitle}</h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3 py-2 text-xs font-semibold">
            <Users className="h-4 w-4 text-[#E5C158]" />
            {totalParticipants} connectés
          </span>
          <button
            type="button"
            onClick={() => setShowQr((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3 py-2 text-xs font-semibold hover:bg-white/20 transition"
          >
            <QrCode className="h-4 w-4 text-[#E5C158]" />
            QR Code
          </button>
          <Link
            href={`/join?code=${state.code}`}
            target="_blank"
            className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3 py-2 text-xs font-semibold hover:bg-white/20 transition"
          >
            <Smartphone className="h-4 w-4 text-[#E5C158]" />
            Tester Élève
          </Link>
          <Link
            href="/presenter"
            target="_blank"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#C9A227] px-3.5 py-2 text-xs font-bold text-[#0F172A] hover:bg-[#E5C158] transition"
          >
            <MonitorPlay className="h-4 w-4" />
            Projecteur Anonyme
          </Link>
          <button
            type="button"
            disabled={busy}
            onClick={() =>
              sendControl({
                action: "set_status",
                status: (state.status === "paused"
                  ? "active"
                  : "paused") as SessionStatus,
              })
            }
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 px-3 py-2 text-xs font-semibold hover:bg-white/10"
          >
            <Pause className="h-3.5 w-3.5" />
            {state.status === "paused" ? "Reprendre" : "Pause"}
          </button>
        </div>
      </div>

      {/* Panneau QR Code + Liste connectés */}
      {showQr && (
        <div className="rounded-2xl bg-white p-6 border-2 border-[#C9A227] grid md:grid-cols-2 gap-6 items-center">
          <div className="flex items-center gap-5">
            <div className="rounded-xl bg-white p-3 border border-slate-200 shadow-sm shrink-0">
              <QRCodeSVG value={joinUrl} size={132} fgColor="#0F172A" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#8A6A0A]">
                Code de participation
              </p>
              <p className="mt-1 text-3xl font-extrabold tracking-widest text-[#0F172A]">
                {state.code}
              </p>
              <p className="mt-2 text-xs text-[#64748B]">
                Scannez depuis un smartphone ou ouvrez{" "}
                <code className="text-[#0F172A]">/join?code={state.code}</code>
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase text-[#64748B] mb-2">
              Élèves connectés en direct ({totalParticipants})
            </p>
            <div className="flex flex-wrap gap-2">
              {state.participants.map((p) => (
                <span
                  key={p.studentCode}
                  className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-[#0F172A]"
                >
                  <span className="h-2 w-2 rounded-full bg-[#15803D]" />
                  <strong>{p.studentCode}</strong> — {p.studentName}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Corps principal : Diapositive + Contrôle Question & Flux Réponses */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Colonne gauche (2/3) : Diapositive & Pilotage */}
        <div className="lg:col-span-2 space-y-5">
          <div className="rounded-2xl bg-white p-6 border border-slate-200 shadow-xs space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-[#8A6A0A] bg-[#C9A227]/15 px-3 py-1 rounded-full">
                {slide.phase}
              </span>
              <span className="text-[#64748B] font-medium">
                Diapositive {state.currentSlideIndex + 1} / {state.slides.length}
              </span>
            </div>

            <h2 className="text-2xl font-bold text-[#0F172A]">{slide.title}</h2>
            <p className="text-sm text-[#475569] leading-relaxed">{slide.body}</p>

            {slide.formulaLatex && (
              <div className="rounded-xl bg-[#0F172A] p-5 text-white text-center">
                <MathRenderer display latex={slide.formulaLatex} />
              </div>
            )}

            {slide.tableRows && (
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 text-xs uppercase text-[#64748B]">
                    <tr>
                      <th className="px-4 py-2.5">Fonction f(x)</th>
                      <th className="px-4 py-2.5">Primitive F(x)</th>
                      <th className="px-4 py-2.5">Intervalle I</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {slide.tableRows.map((row, idx) => (
                      <tr key={idx}>
                        <td className="px-4 py-2.5">
                          <MathRenderer latex={row.fn} />
                        </td>
                        <td className="px-4 py-2.5 font-semibold text-[#0F172A]">
                          <MathRenderer latex={row.primitive} />
                        </td>
                        <td className="px-4 py-2.5 text-xs text-[#64748B]">
                          <MathRenderer latex={row.domain} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Étapes de révélation progressive */}
            {slide.revealSteps.length > 0 && (
              <div className="space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                  Révélation progressive / Correction étape par étape
                </p>
                {slide.revealSteps.map((step, idx) => {
                  const visible = idx < state.revealCount;
                  return (
                    <div
                      key={step.id}
                      className={`rounded-xl border p-3.5 transition ${
                        visible
                          ? "border-[#15803D]/40 bg-[#15803D]/5"
                          : "border-dashed border-slate-300 bg-slate-50 opacity-65"
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span>{step.label}</span>
                        <span
                          className={
                            visible ? "text-[#15803D]" : "text-slate-500"
                          }
                        >
                          {visible ? "Visible au tableau" : "Masqué"}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-[#334155]">{step.text}</p>
                      {step.latex && (
                        <div className="mt-1.5 text-sm text-[#0F172A]">
                          <MathRenderer latex={step.latex} />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Barre de navigation et révélation */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200">
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={busy || state.currentSlideIndex === 0}
                  onClick={() =>
                    sendControl({
                      action: "set_slide",
                      slideIndex: state.currentSlideIndex - 1,
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-3.5 py-2 text-xs font-semibold hover:bg-slate-50 disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Précédente
                </button>
                <button
                  type="button"
                  disabled={
                    busy || state.currentSlideIndex === state.slides.length - 1
                  }
                  onClick={() =>
                    sendControl({
                      action: "set_slide",
                      slideIndex: state.currentSlideIndex + 1,
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F172A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1E293B] disabled:opacity-40"
                >
                  Suivante
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                disabled={busy || slide.revealSteps.length === 0}
                onClick={() =>
                  sendControl({
                    action: "set_reveal",
                    revealCount:
                      state.revealCount < slide.revealSteps.length
                        ? state.revealCount + 1
                        : 0,
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#C9A227] px-4 py-2 text-xs font-bold text-[#0F172A] hover:bg-[#E5C158] disabled:opacity-40"
              >
                {state.revealCount < slide.revealSteps.length ? (
                  <>
                    <Eye className="h-4 w-4" />
                    Révéler étape ({state.revealCount}/{slide.revealSteps.length})
                  </>
                ) : (
                  <>
                    <EyeOff className="h-4 w-4" />
                    Masquer les étapes
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Barre d'accès rapide aux diapositives */}
          <div className="flex gap-2 overflow-x-auto pb-1">
            {state.slides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() =>
                  sendControl({ action: "set_slide", slideIndex: idx })
                }
                className={`shrink-0 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  idx === state.currentSlideIndex
                    ? "border-[#0F172A] bg-[#0F172A] text-white"
                    : "border-slate-200 bg-white text-[#475569] hover:border-[#C9A227]"
                }`}
              >
                {idx + 1}. {s.question ? `★ ${s.question.format}` : s.type}
              </button>
            ))}
          </div>
        </div>

        {/* Colonne droite (1/3) : Pilotage Question & Réponses en direct */}
        <aside className="rounded-2xl bg-white p-5 border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#0F172A]">
              Activité Interactive Live
            </h3>
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-[#0F172A]">
              {state.questionState}
            </span>
          </div>

          {slide.question ? (
            <>
              <div className="rounded-xl bg-[#F8F7F4] p-3.5 border border-slate-200 space-y-2">
                <p className="text-[11px] font-bold uppercase text-[#8A6A0A]">
                  Format : {slide.question.format} • {slide.question.competencyTag}
                </p>
                <p className="text-xs font-medium text-[#0F172A]">
                  {slide.question.prompt}
                </p>
              </div>

              {/* Boutons de contrôle de la question */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <select
                    value={timerChoice}
                    onChange={(e) => setTimerChoice(Number(e.target.value))}
                    className="rounded-xl border border-slate-300 px-2.5 py-2 text-xs font-semibold text-[#0F172A]"
                  >
                    <option value={0}>Sans chrono</option>
                    <option value={45}>45 sec</option>
                    <option value={60}>1 min</option>
                    <option value={120}>2 min</option>
                    <option value={180}>3 min</option>
                  </select>

                  {state.questionState !== "open" ? (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() =>
                        sendControl({
                          action: "set_question_state",
                          questionState: "open" as QuestionState,
                          timerSec: timerChoice || null,
                        })
                      }
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#15803D] px-3 py-2 text-xs font-bold text-white hover:bg-[#166534]"
                    >
                      <Play className="h-3.5 w-3.5" />
                      Ouvrir aux élèves
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() =>
                        sendControl({
                          action: "set_question_state",
                          questionState: "closed" as QuestionState,
                        })
                      }
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#991B1B] px-3 py-2 text-xs font-bold text-white hover:bg-[#7F1D1D]"
                    >
                      <Square className="h-3.5 w-3.5" />
                      Fermer les réponses
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() =>
                      sendControl({
                        action: "set_question_state",
                        questionState: "results_shown" as QuestionState,
                      })
                    }
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 px-2.5 py-2 text-xs font-semibold hover:bg-slate-50"
                  >
                    <BarChart3 className="h-3.5 w-3.5 text-[#0F172A]" />
                    Résultats tableau
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() =>
                      sendControl({
                        action: "set_question_state",
                        questionState: "correction_shown" as QuestionState,
                      })
                    }
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0F172A] px-2.5 py-2 text-xs font-semibold text-white hover:bg-[#1E293B]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#E5C158]" />
                    Corriger
                  </button>
                </div>
              </div>

              {/* Compteur participation */}
              <div className="grid grid-cols-2 gap-2 text-center">
                <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-2.5">
                  <p className="text-lg font-extrabold text-[#15803D]">
                    {state.responsesCount}
                  </p>
                  <p className="text-[11px] text-emerald-900">Réponses reçues</p>
                </div>
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-2.5">
                  <p className="text-lg font-extrabold text-[#0F172A]">
                    {pendingCount}
                  </p>
                  <p className="text-[11px] text-[#64748B]">En attente</p>
                </div>
              </div>

              {/* Graphique QCM / Vrai-Faux */}
              {slide.question.options && (
                <div className="space-y-2 pt-2 border-t border-slate-200">
                  {slide.question.options.map((opt) => {
                    const count = state.currentResponses.filter(
                      (r) => r.selectedOptionId === opt.id
                    ).length;
                    const pct =
                      state.responsesCount > 0
                        ? Math.round((count / state.responsesCount) * 100)
                        : 0;
                    return (
                      <div
                        key={opt.id}
                        className={`rounded-xl border p-2.5 ${
                          opt.isCorrect
                            ? "border-[#15803D]/40 bg-[#15803D]/5"
                            : "border-slate-200"
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs font-semibold">
                          <span className="flex items-center gap-1.5">
                            <strong>{opt.label}.</strong>
                            {opt.latex ? (
                              <MathRenderer latex={opt.latex} />
                            ) : (
                              <span>{opt.text}</span>
                            )}
                          </span>
                          <span>
                            {count} ({pct} %)
                          </span>
                        </div>
                        <div className="mt-1.5 h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all ${
                              opt.isCorrect ? "bg-[#15803D]" : "bg-[#0F172A]"
                            }`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Liste nominative des réponses (visible uniquement pour le professeur) */}
              <div className="space-y-2 pt-2 border-t border-slate-200 max-h-80 overflow-y-auto">
                <p className="text-[11px] font-bold uppercase text-[#64748B]">
                  Copies reçues (vue privée professeur)
                </p>
                {state.currentResponses.length === 0 ? (
                  <p className="text-xs text-[#64748B] italic">
                    Aucune réponse reçue pour cette question. Cliquez sur « Ouvrir
                    aux élèves » puis testez sur l&apos;onglet élève.
                  </p>
                ) : (
                  state.currentResponses.map((resp) => {
                    const isSpot = state.spotlightResponseId === resp.id;
                    return (
                      <div
                        key={resp.id}
                        className={`rounded-xl border p-3 text-xs space-y-2 ${
                          isSpot
                            ? "border-[#C9A227] bg-[#C9A227]/10"
                            : "border-slate-200 bg-slate-50/70"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-[#0F172A]">
                            {resp.studentCode} • {resp.studentName}
                          </span>
                          {resp.isCorrect !== null && (
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                resp.isCorrect
                                  ? "bg-[#15803D]/15 text-[#15803D]"
                                  : "bg-[#991B1B]/15 text-[#991B1B]"
                              }`}
                            >
                              {resp.isCorrect ? "Correct" : "À revoir"}
                            </span>
                          )}
                        </div>

                        {resp.selectedOptionId && (
                          <p className="font-semibold text-[#0F172A]">
                            Choix : {resp.selectedOptionId}
                          </p>
                        )}
                        {resp.textValue && (
                          <p className="text-[#334155]">{resp.textValue}</p>
                        )}
                        {resp.latexValue && (
                          <div className="rounded-lg bg-white p-2 border border-slate-200 overflow-x-auto">
                            <MathRenderer latex={resp.latexValue} />
                          </div>
                        )}
                        {resp.photoDataUrl && (
                          <button
                            type="button"
                            onClick={() => setZoomPhoto(resp.photoDataUrl ?? null)}
                            className="block w-full overflow-hidden rounded-lg border border-slate-300"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={resp.photoDataUrl}
                              alt="Copie cahier élève"
                              className="h-28 w-full object-cover hover:scale-105 transition"
                            />
                            <span className="flex items-center justify-center gap-1 bg-white py-1 text-[11px] font-semibold text-[#0F172A]">
                              <Camera className="h-3 w-3" /> Agrandir la photo
                            </span>
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() =>
                            sendControl({
                              action: "set_spotlight",
                              spotlightResponseId: isSpot ? null : resp.id,
                            })
                          }
                          className={`w-full inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition ${
                            isSpot
                              ? "bg-[#0F172A] text-[#E5C158]"
                              : "bg-white border border-slate-300 text-[#0F172A] hover:border-[#C9A227]"
                          }`}
                        >
                          <Sparkles className="h-3.5 w-3.5" />
                          {isSpot
                            ? "Retirer du projecteur"
                            : "Projeter anonymement au tableau"}
                        </button>
                      </div>
                    );
                  })
                )}
              </div>
            </>
          ) : (
            <p className="text-xs text-[#64748B] leading-relaxed">
              Cette diapositive est une diapositive de cours (sans question
              interactive). Utilisez la révélation progressive ou passez à la
              diapositive suivante.
            </p>
          )}
        </aside>
      </div>

      {/* Visionneuse photo agrandie */}
      {zoomPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-6"
          onClick={() => setZoomPhoto(null)}
        >
          <div
            className="relative max-w-3xl w-full rounded-2xl bg-white p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setZoomPhoto(null)}
              className="absolute right-3 top-3 rounded-full bg-[#0F172A] p-2 text-white"
            >
              <X className="h-4 w-4" />
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={zoomPhoto}
              alt="Copie élève agrandie"
              className="max-h-[80vh] w-full object-contain rounded-xl"
            />
          </div>
        </div>
      )}
    </div>
  );
}

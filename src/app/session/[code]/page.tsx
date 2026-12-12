"use client";

import { use, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  CheckCircle2,
  Send,
  Wifi,
  WifiOff,
  Camera,
  AlertCircle,
  Clock,
  BookOpen,
} from "lucide-react";
import { MathRenderer } from "@/components/math/math-renderer";
import { MathFormulaInput } from "@/components/math/math-formula-input";
import { compressNotebookPhoto } from "@/lib/offline/compress-image";
import type { CourseSlide, QuestionState, SessionStatus } from "@/types/domain";

interface StudentSessionView {
  code: string;
  chapterTitle: string;
  track: string;
  status: SessionStatus;
  totalSlides: number;
  currentSlideIndex: number;
  questionState: QuestionState;
  questionEndsAt: string | null;
  currentSlide: CourseSlide | null;
  myResponse: {
    id: string;
    selectedOptionId?: string;
    textValue?: string;
    latexValue?: string;
    hasPhoto: boolean;
    isCorrect: boolean | null;
    submittedAt: string;
  } | null;
}

export default function StudentSessionPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = use(params);
  const searchParams = useSearchParams();
  const studentCode = (searchParams.get("student") || "PC1-04").toUpperCase();
  const studentName = searchParams.get("name") || undefined;

  const [session, setSession] = useState<StudentSessionView | null>(null);
  const [online, setOnline] = useState(false);

  // États de réponse locaux par question
  const [selectedOption, setSelectedOption] = useState<string>("");
  const [textValue, setTextValue] = useState<string>("");
  const [latexValue, setLatexValue] = useState<string>("");
  const [photoDataUrl, setPhotoDataUrl] = useState<string>("");
  const [photoSizeKb, setPhotoSizeKb] = useState<number>(0);

  const [submitState, setSubmitState] = useState<
    "idle" | "sending" | "confirmed" | "error"
  >("idle");
  const [confirmedAt, setConfirmedAt] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [activeQId, setActiveQId] = useState<string | null>(null);

  useEffect(() => {
    const es = new EventSource(
      `/api/live/${code}/stream?role=student&student=${encodeURIComponent(studentCode)}`
    );
    es.onopen = () => setOnline(true);
    es.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data) as StudentSessionView;
        setSession(data);
        setOnline(true);

        const nextQId = data.currentSlide?.question?.id ?? null;
        setActiveQId((prev) => {
          if (prev !== nextQId) {
            setSelectedOption(data.myResponse?.selectedOptionId ?? "");
            setTextValue(data.myResponse?.textValue ?? "");
            setLatexValue(data.myResponse?.latexValue ?? "");
            setPhotoDataUrl("");
            setPhotoSizeKb(0);
            setErrorMsg(null);
            if (data.myResponse) {
              setSubmitState("confirmed");
              setConfirmedAt(data.myResponse.submittedAt);
            } else {
              setSubmitState("idle");
              setConfirmedAt(null);
            }
          }
          return nextQId;
        });
      } catch {
        // Ignore
      }
    };
    es.onerror = () => setOnline(false);
    return () => es.close();
  }, [code, studentCode]);

  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg(null);
    try {
      const { dataUrl, sizeKb } = await compressNotebookPhoto(file);
      setPhotoDataUrl(dataUrl);
      setPhotoSizeKb(sizeKb);
    } catch {
      setErrorMsg("Impossible de traiter cette photographie. Essayez une autre image.");
    }
  };

  const handleSubmit = async () => {
    const question = session?.currentSlide?.question;
    if (!question) return;

    setSubmitState("sending");
    setErrorMsg(null);

    try {
      const clientRequestId = `${studentCode}-${question.id}-${Date.now()}`;
      const res = await fetch(`/api/live/${code}/respond`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clientRequestId,
          questionId: question.id,
          studentCode,
          studentName,
          selectedOptionId: selectedOption || undefined,
          textValue: textValue.trim() || undefined,
          latexValue: latexValue.trim() || undefined,
          photoDataUrl: photoDataUrl || undefined,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        confirmedAt?: string;
        error?: string;
      };

      // Règle stricte Section 9 : jamais afficher "reçue" sans confirmation serveur `ok: true`
      if (!res.ok || !data.ok) {
        setSubmitState("error");
        setErrorMsg(data.error || "Réponse non confirmée par le serveur.");
        return;
      }

      setSubmitState("confirmed");
      setConfirmedAt(data.confirmedAt ?? new Date().toISOString());
    } catch {
      setSubmitState("error");
      setErrorMsg(
        "Connexion instable : réponse NON confirmée par le serveur. Réessayez dès le retour du réseau."
      );
    }
  };

  if (!session || !session.currentSlide) {
    return (
      <main className="min-h-screen bg-[#0F172A] text-white flex items-center justify-center p-6">
        <p className="text-sm font-semibold text-[#E5C158]">
          Connexion à la séance {code}...
        </p>
      </main>
    );
  }

  const slide = session.currentSlide;
  const question = slide.question;
  const isQuestionOpen =
    Boolean(question) &&
    session.status === "active" &&
    session.questionState === "open";
  const canSend =
    isQuestionOpen &&
    submitState !== "sending" &&
    (question?.format === "mcq_single" || question?.format === "true_false"
      ? Boolean(selectedOption)
      : question?.format === "math_free"
        ? Boolean(latexValue.trim())
        : question?.format === "photo"
          ? Boolean(photoDataUrl)
          : Boolean(textValue.trim()));

  return (
    <main className="min-h-screen bg-[#F8F7F4] text-[#0F172A] flex flex-col">
      {/* En-tête mobile minimal */}
      <header className="bg-[#0F172A] text-white px-5 py-3.5 flex items-center justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-wider text-[#E5C158] font-bold">
            {session.code} • {studentCode}
          </p>
          <p className="text-sm font-bold truncate max-w-[210px]">
            {session.chapterTitle}
          </p>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
            online
              ? "bg-emerald-500/20 text-emerald-300"
              : "bg-amber-500/20 text-amber-300"
          }`}
        >
          {online ? (
            <>
              <Wifi className="h-3.5 w-3.5" /> En direct
            </>
          ) : (
            <>
              <WifiOff className="h-3.5 w-3.5" /> Reconnexion...
            </>
          )}
        </span>
      </header>

      <section className="flex-1 max-w-md w-full mx-auto p-5 flex flex-col justify-between gap-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs">
            <span className="rounded-full bg-[#C9A227]/15 px-3 py-1 font-bold text-[#8A6A0A]">
              Diapo {session.currentSlideIndex + 1}/{session.totalSlides}
            </span>
            <span className="text-[#64748B] font-medium">
              {session.questionState === "open"
                ? "À vous de répondre"
                : session.questionState === "correction_shown"
                  ? "Correction disponible"
                  : "Suivez le tableau"}
            </span>
          </div>

          <h1 className="text-xl font-bold text-[#0F172A]">{slide.title}</h1>

          {/* État 1 : Question ouverte ou déjà soumise */}
          {question && session.questionState !== "idle" ? (
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#334155]">
                {question.prompt}
              </p>

              {question.promptLatex && (
                <div className="rounded-2xl bg-white p-4 border border-slate-200 text-center overflow-x-auto">
                  <MathRenderer display latex={question.promptLatex} />
                </div>
              )}

              {/* QCM & Vrai/Faux */}
              {(question.format === "mcq_single" ||
                question.format === "true_false") &&
                question.options && (
                  <div className="space-y-2.5">
                    {question.options.map((opt) => {
                      const isSel = selectedOption === opt.id;
                      const showGood =
                        session.questionState === "correction_shown" &&
                        opt.isCorrect;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          disabled={!isQuestionOpen}
                          onClick={() => {
                            setSelectedOption(opt.id);
                            if (submitState === "confirmed") setSubmitState("idle");
                          }}
                          className={`w-full flex items-center gap-3 rounded-2xl border-2 p-4 text-left transition ${
                            showGood
                              ? "border-[#15803D] bg-[#15803D]/10 text-[#0F172A]"
                              : isSel
                                ? "border-[#0F172A] bg-[#0F172A] text-white shadow-md"
                                : "border-slate-200 bg-white text-[#0F172A] hover:border-[#C9A227]"
                          }`}
                        >
                          <span
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold ${
                              isSel && !showGood
                                ? "bg-[#C9A227] text-[#0F172A]"
                                : "bg-slate-100 text-[#0F172A]"
                            }`}
                          >
                            {opt.label}
                          </span>
                          <span className="text-sm">
                            {opt.latex ? (
                              <MathRenderer latex={opt.latex} />
                            ) : (
                              opt.text
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}

              {/* Réponse Numérique */}
              {question.format === "numeric" && (
                <input
                  type="text"
                  inputMode="decimal"
                  disabled={!isQuestionOpen}
                  value={textValue}
                  onChange={(e) => {
                    setTextValue(e.target.value);
                    if (submitState === "confirmed") setSubmitState("idle");
                  }}
                  placeholder="Saisissez le nombre (ex. 3)"
                  className="w-full rounded-2xl border-2 border-slate-300 bg-white px-4 py-4 text-center text-xl font-bold text-[#0F172A] focus:border-[#0F172A] focus:outline-none"
                />
              )}

              {/* Formule Mathématique (Clavier 2BAC) */}
              {question.format === "math_free" && (
                <MathFormulaInput
                  value={latexValue}
                  disabled={!isQuestionOpen}
                  onChange={(val) => {
                    setLatexValue(val);
                    if (submitState === "confirmed") setSubmitState("idle");
                  }}
                />
              )}

              {/* Réponse Textuelle */}
              {question.format === "text" && (
                <textarea
                  rows={4}
                  disabled={!isQuestionOpen}
                  value={textValue}
                  onChange={(e) => {
                    setTextValue(e.target.value);
                    if (submitState === "confirmed") setSubmitState("idle");
                  }}
                  placeholder="Rédigez votre justification..."
                  className="w-full rounded-2xl border border-slate-300 bg-white p-3.5 text-sm text-[#0F172A] focus:border-[#0F172A] focus:outline-none"
                />
              )}

              {/* Envoi de photographie du cahier */}
              {question.format === "photo" && (
                <div className="space-y-3">
                  <label
                    className={`flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed p-6 text-center cursor-pointer transition ${
                      isQuestionOpen
                        ? "border-[#C9A227] bg-white hover:bg-[#C9A227]/5"
                        : "border-slate-300 bg-slate-100 opacity-60 pointer-events-none"
                    }`}
                  >
                    <Camera className="h-8 w-8 text-[#0F172A]" />
                    <span className="text-sm font-bold text-[#0F172A]">
                      Photographier mon cahier
                    </span>
                    <span className="text-xs text-[#64748B]">
                      Compression automatique pour réseau mobile
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      capture="environment"
                      onChange={handlePhotoChange}
                      className="hidden"
                    />
                  </label>

                  {photoDataUrl && (
                    <div className="rounded-2xl bg-white p-3 border border-slate-200 space-y-2">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={photoDataUrl}
                        alt="Aperçu de votre cahier"
                        className="max-h-56 w-full object-contain rounded-xl"
                      />
                      <p className="text-center text-xs font-semibold text-[#15803D]">
                        Photo prête ({photoSizeKb} Ko compressée)
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Correction progressive autorisée par le professeur */}
              {session.questionState === "correction_shown" &&
                slide.revealSteps.length > 0 && (
                  <div className="rounded-2xl bg-[#0F172A] text-white p-4 space-y-3">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#E5C158]">
                      Correction collective
                    </p>
                    {slide.revealSteps.map((st) => (
                      <div key={st.id} className="space-y-1">
                        <p className="text-xs font-bold text-[#E5C158]">
                          {st.label}
                        </p>
                        <p className="text-xs text-slate-200">{st.text}</p>
                        {st.latex && (
                          <div className="text-sm text-white pt-1 overflow-x-auto">
                            <MathRenderer latex={st.latex} />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
            </div>
          ) : (
            /* État 2 : Suivi calme du cours au vidéoprojecteur */
            <div className="rounded-2xl bg-white p-5 border border-slate-200 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#0F172A]">
                <BookOpen className="h-4 w-4 text-[#C9A227]" />
                <span>Support synchronisé avec le tableau</span>
              </div>
              <p className="text-sm text-[#475569] leading-relaxed">
                {slide.body}
              </p>
              {slide.formulaLatex && (
                <div className="rounded-xl bg-[#0F172A] p-4 text-white text-center overflow-x-auto">
                  <MathRenderer display latex={slide.formulaLatex} />
                </div>
              )}
              {slide.revealSteps.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-slate-100">
                  {slide.revealSteps.map((step) => (
                    <div
                      key={step.id}
                      className="rounded-xl bg-[#F8F7F4] p-3 text-xs space-y-1"
                    >
                      <p className="font-bold text-[#0F172A]">{step.label}</p>
                      <p className="text-[#475569]">{step.text}</p>
                      {step.latex && <MathRenderer latex={step.latex} />}
                    </div>
                  ))}
                </div>
              )}
              {question && (
                <div className="flex items-center gap-2 rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-900">
                  <Clock className="h-4 w-4 shrink-0" />
                  <span>
                    En attente de l&apos;ouverture de la question par le
                    professeur...
                  </span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Zone d'envoi & confirmation serveur fiable */}
        <div className="space-y-3 pb-4">
          {errorMsg && (
            <div className="rounded-2xl bg-[#991B1B]/10 border border-[#991B1B]/30 p-3.5 flex items-start gap-2.5 text-xs font-semibold text-[#991B1B]">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {submitState === "confirmed" && confirmedAt && (
            <div className="rounded-2xl bg-[#15803D]/10 border border-[#15803D]/30 p-3.5 flex items-center gap-2.5 text-xs font-semibold text-[#15803D]">
              <CheckCircle2 className="h-5 w-5 shrink-0" />
              <span>
                Réponse confirmée par le serveur à{" "}
                {new Date(confirmedAt).toLocaleTimeString("fr-FR", {
                  hour: "2-digit",
                  minute: "2-digit",
                  second: "2-digit",
                })}
                {session.myResponse?.isCorrect === true && " • Bravo, correct !"}
                {session.myResponse?.isCorrect === false &&
                  " • Consultez la correction au tableau."}
              </span>
            </div>
          )}

          {isQuestionOpen && (
            <button
              type="button"
              disabled={!canSend}
              onClick={handleSubmit}
              className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#0F172A] px-5 py-4 text-sm font-bold text-white hover:bg-[#1E293B] disabled:opacity-40 transition shadow-lg"
            >
              <Send className="h-4 w-4 text-[#E5C158]" />
              {submitState === "sending"
                ? "Transmission au serveur..."
                : submitState === "confirmed"
                  ? "Mettre à jour ma réponse"
                  : "Envoyer ma réponse"}
            </button>
          )}

          <div className="text-center">
            <Link href="/join" className="text-xs text-[#64748B] underline">
              Changer de séance ou d&apos;identifiant
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

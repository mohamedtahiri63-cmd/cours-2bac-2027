import {
  INITIAL_CLASSES,
  INITIAL_STUDENTS,
  PILOT_CHAPTER,
  PILOT_SLIDES,
} from "@/data/pilot-primitives";
import type {
  ClassRecord,
  CourseSlide,
  LiveResponse,
  LiveSessionState,
  QuestionState,
  SessionStatus,
  StudentRecord,
} from "@/types/domain";

type SessionListener = (state: LiveSessionState) => void;

interface GlobalStore {
  sessions: Map<string, LiveSessionState>;
  listeners: Map<string, Set<SessionListener>>;
  classes: ClassRecord[];
  students: StudentRecord[];
}

declare global {
  var __COURS_2BAC_STORE__: GlobalStore | undefined;
}

function createInitialPilotSession(code: string): LiveSessionState {
  const now = new Date().toISOString();
  return {
    code: code.toUpperCase(),
    chapterTitle: PILOT_CHAPTER.title,
    track: PILOT_CHAPTER.track,
    status: "active",
    slides: structuredClone(PILOT_SLIDES),
    currentSlideIndex: 0,
    revealCount: 0,
    questionState: "idle",
    questionEndsAt: null,
    spotlightResponseId: null,
    participants: [
      { studentCode: "PC1-01", studentName: "Amina Benjelloun", joinedAt: now, lastSeenAt: now },
      { studentCode: "PC1-02", studentName: "Hamza El Idrissi", joinedAt: now, lastSeenAt: now },
      { studentCode: "PC1-03", studentName: "Salma Tazi", joinedAt: now, lastSeenAt: now },
    ],
    responses: [
      {
        id: "seed-r1",
        clientRequestId: "seed-r1",
        questionId: "q-mcq-1",
        studentCode: "PC1-01",
        studentName: "Amina Benjelloun",
        format: "mcq_single",
        selectedOptionId: "B",
        isCorrect: true,
        submittedAt: now,
      },
      {
        id: "seed-r2",
        clientRequestId: "seed-r2",
        questionId: "q-mcq-1",
        studentCode: "PC1-02",
        studentName: "Hamza El Idrissi",
        format: "mcq_single",
        selectedOptionId: "A",
        isCorrect: false,
        submittedAt: now,
      },
      {
        id: "seed-r3",
        clientRequestId: "seed-r3",
        questionId: "q-mcq-1",
        studentCode: "PC1-03",
        studentName: "Salma Tazi",
        format: "mcq_single",
        selectedOptionId: "B",
        isCorrect: true,
        submittedAt: now,
      },
      {
        id: "seed-r4",
        clientRequestId: "seed-r4",
        questionId: "q-math-1",
        studentCode: "PC1-01",
        studentName: "Amina Benjelloun",
        format: "math_free",
        latexValue: "\\frac{1}{4}(x^2 + x + 1)^4 + k",
        isCorrect: true,
        submittedAt: now,
      },
    ],
    updatedAt: now,
  };
}

function getStore(): GlobalStore {
  if (!globalThis.__COURS_2BAC_STORE__) {
    const sessions = new Map<string, LiveSessionState>();
    sessions.set(
      PILOT_CHAPTER.joinCode,
      createInitialPilotSession(PILOT_CHAPTER.joinCode)
    );
    globalThis.__COURS_2BAC_STORE__ = {
      sessions,
      listeners: new Map(),
      classes: structuredClone(INITIAL_CLASSES),
      students: structuredClone(INITIAL_STUDENTS),
    };
  }
  return globalThis.__COURS_2BAC_STORE__;
}

export function getOrCreateSession(code: string): LiveSessionState {
  const normalized = code.trim().toUpperCase() || PILOT_CHAPTER.joinCode;
  const store = getStore();
  let session = store.sessions.get(normalized);
  if (!session) {
    session = createInitialPilotSession(normalized);
    store.sessions.set(normalized, session);
  }
  return session;
}

function notify(code: string) {
  const store = getStore();
  const session = store.sessions.get(code.toUpperCase());
  if (!session) return;
  const set = store.listeners.get(code.toUpperCase());
  if (!set) return;
  for (const fn of set) {
    try {
      fn(session);
    } catch {
      // Ignore closed subscriber streams
    }
  }
}

export function subscribeSession(
  code: string,
  listener: SessionListener
): () => void {
  const normalized = code.trim().toUpperCase();
  const store = getStore();
  let set = store.listeners.get(normalized);
  if (!set) {
    set = new Set();
    store.listeners.set(normalized, set);
  }
  set.add(listener);
  return () => {
    set?.delete(listener);
  };
}

export function joinSessionParticipant(
  code: string,
  studentCode: string,
  studentName?: string
) {
  const session = getOrCreateSession(code);
  const cleanCode = studentCode.trim().toUpperCase();
  const now = new Date().toISOString();
  const store = getStore();
  const matchedStudent = store.students.find(
    (s) => s.studentCode.toUpperCase() === cleanCode
  );
  const resolvedName =
    studentName?.trim() ||
    (matchedStudent
      ? `${matchedStudent.firstName} ${matchedStudent.lastName}`
      : `Élève ${cleanCode}`);

  const existing = session.participants.find(
    (p) => p.studentCode === cleanCode
  );
  if (existing) {
    existing.lastSeenAt = now;
    if (studentName?.trim()) existing.studentName = studentName.trim();
  } else {
    session.participants.push({
      studentCode: cleanCode,
      studentName: resolvedName,
      joinedAt: now,
      lastSeenAt: now,
    });
  }

  session.updatedAt = now;
  notify(session.code);
  return { studentCode: cleanCode, studentName: resolvedName };
}

export interface ControlPayload {
  action:
    | "set_slide"
    | "set_reveal"
    | "set_question_state"
    | "set_status"
    | "set_spotlight"
    | "update_slides"
    | "comment_response";
  slideIndex?: number;
  revealCount?: number;
  questionState?: QuestionState;
  timerSec?: number | null;
  status?: SessionStatus;
  spotlightResponseId?: string | null;
  slides?: CourseSlide[];
  responseId?: string;
  comment?: string;
}

export function applyTeacherControl(code: string, payload: ControlPayload) {
  const session = getOrCreateSession(code);
  const now = new Date().toISOString();

  switch (payload.action) {
    case "set_slide": {
      const idx = Math.max(
        0,
        Math.min(session.slides.length - 1, payload.slideIndex ?? 0)
      );
      session.currentSlideIndex = idx;
      session.revealCount = 0;
      session.questionState = "idle";
      session.questionEndsAt = null;
      session.spotlightResponseId = null;
      break;
    }
    case "set_reveal": {
      const slide = session.slides[session.currentSlideIndex];
      const maxSteps = slide?.revealSteps.length ?? 0;
      session.revealCount = Math.max(
        0,
        Math.min(maxSteps, payload.revealCount ?? 0)
      );
      break;
    }
    case "set_question_state": {
      if (payload.questionState) {
        session.questionState = payload.questionState;
        if (payload.questionState === "open" && payload.timerSec) {
          session.questionEndsAt = new Date(
            Date.now() + payload.timerSec * 1000
          ).toISOString();
        } else if (payload.questionState !== "open") {
          session.questionEndsAt = null;
        }
      }
      break;
    }
    case "set_status": {
      if (payload.status) session.status = payload.status;
      break;
    }
    case "set_spotlight": {
      session.spotlightResponseId = payload.spotlightResponseId ?? null;
      break;
    }
    case "update_slides": {
      if (Array.isArray(payload.slides) && payload.slides.length > 0) {
        session.slides = payload.slides.map((s, i) => ({ ...s, order: i + 1 }));
        if (session.currentSlideIndex >= session.slides.length) {
          session.currentSlideIndex = 0;
        }
      }
      break;
    }
    case "comment_response": {
      const target = session.responses.find((r) => r.id === payload.responseId);
      if (target) {
        target.teacherComment = payload.comment ?? "";
      }
      break;
    }
  }

  session.updatedAt = now;
  notify(session.code);
  return session;
}

export interface SubmitResponseInput {
  clientRequestId: string;
  questionId: string;
  studentCode: string;
  studentName?: string;
  selectedOptionId?: string;
  textValue?: string;
  latexValue?: string;
  photoDataUrl?: string;
}

export function submitStudentResponse(
  code: string,
  input: SubmitResponseInput
): { ok: true; response: LiveResponse; confirmedAt: string } | { ok: false; error: string; status: number } {
  const session = getOrCreateSession(code);
  const currentSlide = session.slides[session.currentSlideIndex];
  const question = currentSlide?.question;

  if (session.status !== "active") {
    return { ok: false, error: "La séance est en pause ou terminée.", status: 409 };
  }

  if (!question || question.id !== input.questionId) {
    return {
      ok: false,
      error: "Cette question n'est plus la question active.",
      status: 409,
    };
  }

  if (session.questionState !== "open") {
    return {
      ok: false,
      error: "Les participations sont actuellement fermées par le professeur.",
      status: 403,
    };
  }

  // Tolérance serveur de +3s pour absorber la latence mobile
  if (
    session.questionEndsAt &&
    Date.now() > new Date(session.questionEndsAt).getTime() + 3000
  ) {
    return { ok: false, error: "Le temps imparti est écoulé.", status: 403 };
  }

  const cleanCode = input.studentCode.trim().toUpperCase();
  const participant = joinSessionParticipant(
    session.code,
    cleanCode,
    input.studentName
  );

  // Idempotence : si le même clientRequestId a déjà été enregistré, renvoyer la confirmation
  const existingByReq = session.responses.find(
    (r) => r.clientRequestId === input.clientRequestId
  );
  if (existingByReq) {
    return {
      ok: true,
      response: existingByReq,
      confirmedAt: existingByReq.submittedAt,
    };
  }

  // Vérification automatique pour QCM, Vrai/Faux et Numérique
  let isCorrect: boolean | null = null;
  if (
    (question.format === "mcq_single" || question.format === "true_false") &&
    question.options
  ) {
    const chosen = question.options.find(
      (o) => o.id === input.selectedOptionId
    );
    isCorrect = Boolean(chosen?.isCorrect);
  } else if (question.format === "numeric" && question.expectedNumeric) {
    const normalized = (input.textValue ?? "").trim().replace(",", ".");
    isCorrect = normalized === question.expectedNumeric.trim();
  }

  const now = new Date().toISOString();
  const record: LiveResponse = {
    id: `resp-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    clientRequestId: input.clientRequestId,
    questionId: question.id,
    studentCode: participant.studentCode,
    studentName: participant.studentName,
    format: question.format,
    selectedOptionId: input.selectedOptionId,
    textValue: input.textValue,
    latexValue: input.latexValue,
    photoDataUrl: input.photoDataUrl,
    isCorrect,
    submittedAt: now,
  };

  // Unicité (session, question, student) : mise à jour contrôlée tant que la question est ouverte
  const existingIdx = session.responses.findIndex(
    (r) => r.questionId === question.id && r.studentCode === participant.studentCode
  );
  if (existingIdx >= 0) {
    session.responses[existingIdx] = record;
  } else {
    session.responses.push(record);
  }

  session.updatedAt = now;
  notify(session.code);
  return { ok: true, response: record, confirmedAt: now };
}

/**
 * Filtre strict par rôle :
 * - `teacher` : reçoit les réponses nominatives complètes et les bonnes réponses.
 * - `projector` : reçoit UNIQUEMENT des statistiques agrégées et la copie spotlight ANONYME (zéro nom d'élève).
 * - `student` : ne reçoit JAMAIS les réponses des autres élèves ni la bonne réponse avant `correction_shown`.
 */
export function serializeSessionForRole(
  session: LiveSessionState,
  role: "teacher" | "projector" | "student",
  studentCode?: string
) {
  const currentSlide = session.slides[session.currentSlideIndex];
  const currentQId = currentSlide?.question?.id;
  const currentResponses = currentQId
    ? session.responses.filter((r) => r.questionId === currentQId)
    : [];

  if (role === "teacher") {
    return {
      ...session,
      currentSlide,
      currentResponses,
      responsesCount: currentResponses.length,
    };
  }

  // Calcul des agrégats anonymes (QCM / Vrai-Faux)
  const optionCounts: Record<string, number> = {};
  for (const r of currentResponses) {
    if (r.selectedOptionId) {
      optionCounts[r.selectedOptionId] =
        (optionCounts[r.selectedOptionId] ?? 0) + 1;
    }
  }

  const spotlightRaw = session.spotlightResponseId
    ? session.responses.find((r) => r.id === session.spotlightResponseId)
    : null;

  const anonymousSpotlight = spotlightRaw
    ? {
        id: spotlightRaw.id,
        format: spotlightRaw.format,
        selectedOptionId: spotlightRaw.selectedOptionId,
        textValue: spotlightRaw.textValue,
        latexValue: spotlightRaw.latexValue,
        photoDataUrl: spotlightRaw.photoDataUrl,
        teacherComment: spotlightRaw.teacherComment,
      }
    : null;

  const canSeeSolution = session.questionState === "correction_shown";
  const canSeeResults =
    session.questionState === "results_shown" ||
    session.questionState === "correction_shown";

  const sanitizedSlide = currentSlide
    ? {
        ...currentSlide,
        revealSteps: currentSlide.revealSteps.slice(0, session.revealCount),
        question: currentSlide.question
          ? {
              ...currentSlide.question,
              expectedAnswerLatex: canSeeSolution
                ? currentSlide.question.expectedAnswerLatex
                : undefined,
              expectedNumeric: canSeeSolution
                ? currentSlide.question.expectedNumeric
                : undefined,
              options: currentSlide.question.options?.map((o) => ({
                id: o.id,
                label: o.label,
                text: o.text,
                latex: o.latex,
                isCorrect: canSeeSolution ? o.isCorrect : false,
              })),
            }
          : undefined,
      }
    : null;

  if (role === "projector") {
    return {
      code: session.code,
      chapterTitle: session.chapterTitle,
      track: session.track,
      status: session.status,
      totalSlides: session.slides.length,
      currentSlideIndex: session.currentSlideIndex,
      revealCount: session.revealCount,
      totalRevealSteps: currentSlide?.revealSteps.length ?? 0,
      questionState: session.questionState,
      questionEndsAt: session.questionEndsAt,
      participantsCount: session.participants.length,
      responsesCount: currentResponses.length,
      optionCounts: canSeeResults ? optionCounts : {},
      spotlight: anonymousSpotlight,
      currentSlide: sanitizedSlide,
      updatedAt: session.updatedAt,
    };
  }

  // Role === "student"
  const cleanCode = studentCode?.trim().toUpperCase();
  const myResponse =
    cleanCode && currentQId
      ? currentResponses.find((r) => r.studentCode === cleanCode) ?? null
      : null;

  return {
    code: session.code,
    chapterTitle: session.chapterTitle,
    track: session.track,
    status: session.status,
    totalSlides: session.slides.length,
    currentSlideIndex: session.currentSlideIndex,
    questionState: session.questionState,
    questionEndsAt: session.questionEndsAt,
    currentSlide: sanitizedSlide,
    myResponse: myResponse
      ? {
          id: myResponse.id,
          selectedOptionId: myResponse.selectedOptionId,
          textValue: myResponse.textValue,
          latexValue: myResponse.latexValue,
          hasPhoto: Boolean(myResponse.photoDataUrl),
          isCorrect: canSeeSolution ? myResponse.isCorrect : null,
          submittedAt: myResponse.submittedAt,
        }
      : null,
    updatedAt: session.updatedAt,
  };
}

/* --- Gestion des classes & élèves (état serveur partagé) --- */

export function listClassesAndStudents() {
  const store = getStore();
  return {
    classes: store.classes,
    students: store.students,
  };
}

export function addClassRecord(name: string, track: "2BAC_PC" | "2BAC_SVT") {
  const store = getStore();
  const record: ClassRecord = {
    id: `cls-${Date.now()}`,
    name: name.trim(),
    track,
    academicYear: "2026-2027",
    sessionsCount: 0,
    avgParticipation: 0,
  };
  store.classes.push(record);
  return record;
}

export function addStudentsBatch(
  classId: string,
  entries: { firstName: string; lastName: string; studentCode?: string }[]
) {
  const store = getStore();
  const cls = store.classes.find((c) => c.id === classId);
  const prefix = cls?.track === "2BAC_SVT" ? "SVT" : "PC";
  const existingCount = store.students.filter((s) => s.classId === classId).length;
  const created: StudentRecord[] = [];

  entries.forEach((e, idx) => {
    const code =
      e.studentCode?.trim().toUpperCase() ||
      `${prefix}-${String(existingCount + idx + 1).padStart(2, "0")}`;
    const student: StudentRecord = {
      id: `st-${Date.now()}-${idx}`,
      classId,
      studentCode: code,
      firstName: e.firstName.trim(),
      lastName: e.lastName.trim(),
      participationRate: 100,
    };
    store.students.push(student);
    created.push(student);
  });

  return created;
}


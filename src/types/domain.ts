export type SlideType =
  | "presentation"
  | "cours"
  | "definition"
  | "propriete"
  | "exemple"
  | "exercice"
  | "question"
  | "synthese";

export type QuestionFormat =
  | "mcq_single"
  | "true_false"
  | "numeric"
  | "math_free"
  | "text"
  | "photo";

export interface QuestionOption {
  id: string;
  label: string;
  text?: string;
  latex?: string;
  isCorrect: boolean;
}

export interface SlideQuestion {
  id: string;
  format: QuestionFormat;
  prompt: string;
  promptLatex?: string;
  hint?: string;
  defaultTimerSec?: number;
  options?: QuestionOption[];
  expectedAnswerLatex?: string;
  expectedNumeric?: string;
  competencyTag: string;
}

export interface RevealStep {
  id: string;
  label: string;
  text: string;
  latex?: string;
}

export interface CourseSlide {
  id: string;
  order: number;
  phase: string;
  type: SlideType;
  title: string;
  body: string;
  formulaLatex?: string;
  tableRows?: { fn: string; primitive: string; domain: string }[];
  revealSteps: RevealStep[];
  question?: SlideQuestion;
}

export interface StudentRecord {
  id: string;
  classId: string;
  studentCode: string;
  firstName: string;
  lastName: string;
  participationRate: number;
}

export interface ClassRecord {
  id: string;
  name: string;
  track: "2BAC_PC" | "2BAC_SVT";
  academicYear: string;
  sessionsCount: number;
  avgParticipation: number;
}

export type SessionStatus = "lobby" | "active" | "paused" | "ended";
export type QuestionState =
  | "idle"
  | "open"
  | "closed"
  | "results_shown"
  | "correction_shown";

export interface LiveParticipant {
  studentCode: string;
  studentName: string;
  joinedAt: string;
  lastSeenAt: string;
}

export interface LiveResponse {
  id: string;
  clientRequestId: string;
  questionId: string;
  studentCode: string;
  studentName: string;
  format: QuestionFormat;
  selectedOptionId?: string;
  textValue?: string;
  latexValue?: string;
  photoDataUrl?: string;
  isCorrect: boolean | null;
  teacherComment?: string;
  submittedAt: string;
}

export interface LiveSessionState {
  code: string;
  chapterTitle: string;
  track: string;
  status: SessionStatus;
  slides: CourseSlide[];
  currentSlideIndex: number;
  revealCount: number;
  questionState: QuestionState;
  questionEndsAt: string | null;
  spotlightResponseId: string | null;
  participants: LiveParticipant[];
  responses: LiveResponse[];
  updatedAt: string;
}


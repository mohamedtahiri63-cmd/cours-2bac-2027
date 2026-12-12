import type { ClassRecord, CourseSlide, StudentRecord } from "@/types/domain";

export const PILOT_CHAPTER = {
  id: "ch-primitives-2bac",
  title: "Les Fonctions Primitives",
  track: "2BAC SVT & PC",
  joinCode: "2BAC27",
  totalPdfPages: 41,
  sectionsCount: 11,
  guidelines:
    "Introduire la notion de fonction primitive comme opération réciproque de la dérivation, en reliant systématiquement les formes composées aux règles de dérivation vues au premier semestre.",
  prerequisites: [
    "Dérivabilité d'une fonction sur un intervalle I.",
    "Tableau des dérivées usuelles et dérivée d'une fonction composée.",
    "Continuité d'une fonction sur un intervalle.",
  ],
  objectives: [
    "Déterminer les fonctions primitives des fonctions usuelles sur un intervalle.",
    "Utiliser les formes u'u^n, u'/u^2, u'/\\sqrt{u} pour déterminer une primitive.",
    "Déterminer l'unique primitive F d'une fonction f vérifiant une condition initiale F(x_0) = y_0.",
  ],
};

export const INITIAL_CLASSES: ClassRecord[] = [
  {
    id: "pc-1",
    name: "2BAC PC — Groupe 1",
    track: "2BAC_PC",
    academicYear: "2026-2027",
    sessionsCount: 14,
    avgParticipation: 92,
  },
  {
    id: "svt-2",
    name: "2BAC SVT — Groupe 2",
    track: "2BAC_SVT",
    academicYear: "2026-2027",
    sessionsCount: 11,
    avgParticipation: 88,
  },
];

export const INITIAL_STUDENTS: StudentRecord[] = [
  { id: "st-1", classId: "pc-1", studentCode: "PC1-01", firstName: "Amina", lastName: "Benjelloun", participationRate: 95 },
  { id: "st-2", classId: "pc-1", studentCode: "PC1-02", firstName: "Hamza", lastName: "El Idrissi", participationRate: 88 },
  { id: "st-3", classId: "pc-1", studentCode: "PC1-03", firstName: "Salma", lastName: "Tazi", participationRate: 100 },
  { id: "st-4", classId: "pc-1", studentCode: "PC1-04", firstName: "Yassine", lastName: "Chraibi", participationRate: 84 },
  { id: "st-5", classId: "pc-1", studentCode: "PC1-05", firstName: "Kenza", lastName: "Berrada", participationRate: 91 },
  { id: "st-6", classId: "svt-2", studentCode: "SVT2-01", firstName: "Omar", lastName: "Alaoui", participationRate: 89 },
  { id: "st-7", classId: "svt-2", studentCode: "SVT2-02", firstName: "Inès", lastName: "Fassi", participationRate: 94 },
];

/**
 * Séance complète du Chapitre Pilote (Section 11 du cahier des charges) :
 * 1. Activité de découverte
 * 2. Présentation de la définition
 * 3. Question QCM
 * 4. Tableau & Exercice de calcul de primitive
 * 5. Activité avec saisie de formule mathématique
 * 6. Activité d'envoi de photographie du cahier
 * 7. Correction progressive détaillée
 * 8. Évaluation finale & synthèse
 */
export const PILOT_SLIDES: CourseSlide[] = [
  {
    id: "s1",
    order: 1,
    phase: "Phase 1 — Introduction & Découverte",
    type: "presentation",
    title: "Activité de découverte : Remonter à la fonction",
    body: "Soit f la fonction définie sur \\R par f(x) = 2x + 3. On cherche une fonction F dérivable sur \\R telle que F'(x) = f(x) pour tout x \\in \\R.",
    formulaLatex: "f(x) = 2x + 3 \\quad \\Longrightarrow \\quad F'(x) = 2x + 3",
    revealSteps: [
      {
        id: "s1-r1",
        label: "Observation 1",
        text: "La fonction F₁(x) = x² + 3x convient car (x² + 3x)' = 2x + 3.",
        latex: "F_1(x) = x^2 + 3x",
      },
      {
        id: "s1-r2",
        label: "Observation 2 — Infinité de primitives",
        text: "En ajoutant n'importe quelle constante réelle k, la dérivée reste inchangée.",
        latex: "F_k(x) = x^2 + 3x + k \\quad (k \\in \\R)",
      },
    ],
    question: {
      id: "q-discovery",
      format: "true_false",
      prompt:
        "Vrai ou Faux : Les fonctions F₁(x) = x² + 3x + 5 et F₂(x) = x² + 3x − 12 ont exactement la même dérivée sur ℝ.",
      promptLatex: "F_1'(x) = F_2'(x) = 2x + 3",
      defaultTimerSec: 45,
      competencyTag: "Comprendre l'unicité à une constante près",
      options: [
        { id: "VRAI", label: "VRAI", text: "Vrai — la dérivée d'une constante est nulle", isCorrect: true },
        { id: "FAUX", label: "FAUX", text: "Faux — les constantes changent la dérivée", isCorrect: false },
      ],
    },
  },
  {
    id: "s2",
    order: 2,
    phase: "Phase 2 — Construction du cours",
    type: "definition",
    title: "Définition & Théorème fondamental",
    body: "Soient f et F deux fonctions définies sur un intervalle I de \\R.",
    formulaLatex:
      "F \\text{ est une primitive de } f \\text{ sur } I \\iff F \\text{ est dérivable sur } I \\text{ et } \\forall x \\in I,\\; F'(x) = f(x)",
    revealSteps: [
      {
        id: "s2-r1",
        label: "Proposition 1 (Existence)",
        text: "Toute fonction continue sur un intervalle I admet au moins une primitive sur I.",
      },
      {
        id: "s2-r2",
        label: "Proposition 2 (Ensemble des primitives)",
        text: "Si F est une primitive de f sur I, alors toute autre primitive G de f sur I s'écrit G(x) = F(x) + k avec k ∈ ℝ.",
        latex: "G(x) = F(x) + k \\quad (k \\in \\R)",
      },
      {
        id: "s2-r3",
        label: "Proposition 3 (Condition initiale)",
        text: "Pour tout x₀ ∈ I et y₀ ∈ ℝ, il existe une unique primitive F de f sur I vérifiant F(x₀) = y₀.",
        latex: "\\exists!\\, F \\text{ primitive de } f \\text{ sur } I \\text{ telle que } F(x_0) = y_0",
      },
    ],
  },
  {
    id: "s3",
    order: 3,
    phase: "Phase 3 — Vérification (QCM)",
    type: "question",
    title: "QCM — Primitives des fonctions usuelles",
    body: "Vérifiez votre maîtrise immédiate des primitives usuelles sur l'intervalle ]0 ; +∞[.",
    formulaLatex: "f(x) = 3x^2 - \\frac{1}{x^2}, \\quad x \\in ]0 ; +\\infty[",
    revealSteps: [
      {
        id: "s3-r1",
        label: "Étape 1 : Terme polynomial",
        text: "Une primitive de 3x² est x³ car (x³)' = 3x².",
        latex: "\\int 3x^2 \\dx = x^3 + k_1",
      },
      {
        id: "s3-r2",
        label: "Étape 2 : Terme inverse",
        text: "Comme (1/x)' = −1/x², une primitive de −1/x² est directement +1/x.",
        latex: "F(x) = x^3 + \\frac{1}{x} + k \\quad (\\text{Réponse B})",
      },
    ],
    question: {
      id: "q-mcq-1",
      format: "mcq_single",
      prompt: "Quelle fonction F est une primitive de f(x) sur ]0 ; +∞[ ?",
      promptLatex: "f(x) = 3x^2 - \\frac{1}{x^2}",
      defaultTimerSec: 60,
      competencyTag: "Primitives des fonctions usuelles",
      options: [
        { id: "A", label: "A", latex: "F(x) = x^3 - \\frac{1}{x}", isCorrect: false },
        { id: "B", label: "B", latex: "F(x) = x^3 + \\frac{1}{x}", isCorrect: true },
        { id: "C", label: "C", latex: "F(x) = 6x + \\frac{2}{x^3}", isCorrect: false },
        { id: "D", label: "D", latex: "F(x) = \\frac{x^3}{3} + \\frac{1}{x}", isCorrect: false },
      ],
    },
  },
  {
    id: "s4",
    order: 4,
    phase: "Phase 4 — Tableau & Calcul de primitive",
    type: "propriete",
    title: "Tableau des primitives usuelles & Condition initiale",
    body: "Mémorisez les formes essentielles puis calculez la constante k vérifiant F(1) = 4.",
    tableRows: [
      { fn: "a \\;(a \\in \\R)", primitive: "ax + k", domain: "\\R" },
      { fn: "x^n \\;(n \\in \\N^*)", primitive: "\\frac{x^{n+1}}{n+1} + k", domain: "\\R" },
      { fn: "\\frac{1}{x^2}", primitive: "-\\frac{1}{x} + k", domain: "]0;+\\infty[ \\text{ ou } ]-\\infty;0[" },
      { fn: "\\frac{1}{2\\sqrt{x}}", primitive: "\\sqrt{x} + k", domain: "]0;+\\infty[" },
      { fn: "u'(x)\\,[u(x)]^n", primitive: "\\frac{[u(x)]^{n+1}}{n+1} + k", domain: "I" },
    ],
    revealSteps: [
      {
        id: "s4-r1",
        label: "Forme générale de F(x)",
        text: "Une primitive de f(x) = 4x³ − 2x + 1 est F(x) = x⁴ − x² + x + k.",
        latex: "F(x) = x^4 - x^2 + x + k",
      },
      {
        id: "s4-r2",
        label: "Détermination de k",
        text: "F(1) = 4 ⇔ 1 − 1 + 1 + k = 4 ⇔ 1 + k = 4 ⇔ k = 3.",
        latex: "k = 3 \\implies F(x) = x^4 - x^2 + x + 3",
      },
    ],
    question: {
      id: "q-numeric-1",
      format: "numeric",
      prompt:
        "Soit F la primitive de f(x) = 4x³ − 2x + 1 sur ℝ telle que F(1) = 4. Quelle est la valeur de la constante k dans F(x) = x⁴ − x² + x + k ?",
      promptLatex: "f(x) = 4x^3 - 2x + 1, \\quad F(1) = 4 \\implies k = ?",
      expectedNumeric: "3",
      defaultTimerSec: 90,
      competencyTag: "Condition initiale F(x0) = y0",
    },
  },
  {
    id: "s5",
    order: 5,
    phase: "Phase 5 — Saisie de formule mathématique",
    type: "exercice",
    title: "Activité — Saisir une primitive (Forme u' · uⁿ)",
    body: "Utilisez le clavier mathématique de votre téléphone pour saisir une primitive F(x) de f sur ℝ.",
    formulaLatex: "f(x) = (2x + 1)(x^2 + x + 1)^3",
    revealSteps: [
      {
        id: "s5-r1",
        label: "Étape 1 : Identifier u(x) et u'(x)",
        text: "Posons u(x) = x² + x + 1. On a bien u'(x) = 2x + 1.",
        latex: "f(x) = u'(x)\\cdot [u(x)]^3",
      },
      {
        id: "s5-r2",
        label: "Étape 2 : Appliquer la règle u'·uⁿ",
        text: "Une primitive de u'·u³ est (1/4)·u⁴.",
        latex: "F(x) = \\frac{1}{4}(x^2 + x + 1)^4 + k",
      },
    ],
    question: {
      id: "q-math-1",
      format: "math_free",
      prompt:
        "Saisissez une expression mathématique pour F(x), primitive de f(x) = (2x + 1)(x² + x + 1)³ :",
      promptLatex: "f(x) = (2x + 1)(x^2 + x + 1)^3",
      hint: "Indice : posez u(x) = x² + x + 1",
      expectedAnswerLatex: "\\frac{1}{4}(x^2 + x + 1)^4",
      defaultTimerSec: 120,
      competencyTag: "Forme composée u'·u^n",
    },
  },
  {
    id: "s6",
    order: 6,
    phase: "Phase 6 — Envoi de photographie du cahier",
    type: "exercice",
    title: "Rédaction sur cahier & Envoi photo",
    body: "Rédigez la solution complète sur votre cahier puis photographiez votre copie. Le professeur sélectionnera une ou deux copies à projeter anonymement pour la correction collective.",
    formulaLatex:
      "f(x) = \\frac{2x}{\\sqrt{x^2 + 3}} \\quad \\text{sur } \\R. \\quad \\text{Déterminer } F \\text{ telle que } F(1) = 5.",
    revealSteps: [
      {
        id: "s6-r1",
        label: "Étape 1 : Reconnaître u'/√u",
        text: "En posant u(x) = x² + 3 > 0, on a u'(x) = 2x. Or (2√u)' = u'/√u.",
        latex: "f(x) = \\frac{u'(x)}{\\sqrt{u(x)}} \\implies F(x) = 2\\sqrt{x^2 + 3} + k",
      },
      {
        id: "s6-r2",
        label: "Étape 2 : Condition initiale F(1) = 5",
        text: "F(1) = 2√(1 + 3) + k = 2×2 + k = 4 + k = 5 ⇒ k = 1.",
        latex: "F(x) = 2\\sqrt{x^2 + 3} + 1",
      },
    ],
    question: {
      id: "q-photo-1",
      format: "photo",
      prompt:
        "Photographiez votre rédaction complète sur le cahier (compression automatique avant envoi) :",
      promptLatex: "f(x) = \\frac{2x}{\\sqrt{x^2 + 3}}, \\quad F(1) = 5",
      defaultTimerSec: 180,
      competencyTag: "Forme u'/√u et rédaction complète",
    },
  },
  {
    id: "s7",
    order: 7,
    phase: "Phase 7 — Évaluation finale & Synthèse",
    type: "synthese",
    title: "Évaluation finale — Bilan de séance",
    body: "Dernière vérification individuelle avant la clôture et l'enregistrement des résultats du chapitre.",
    formulaLatex: "f(x) = \\cos(2x) + e^{3x}, \\quad x \\in \\R",
    revealSteps: [
      {
        id: "s7-r1",
        label: "Rappel cos(ax)",
        text: "Une primitive de cos(ax) est (1/a)·sin(ax), donc ici (1/2)·sin(2x).",
        latex: "\\left(\\frac{1}{2}\\sin(2x)\\right)' = \\cos(2x)",
      },
      {
        id: "s7-r2",
        label: "Rappel e^(ax)",
        text: "Une primitive de e^(3x) est (1/3)·e^(3x).",
        latex: "F(x) = \\frac{1}{2}\\sin(2x) + \\frac{1}{3}e^{3x} + k \\quad (\\text{Réponse C})",
      },
    ],
    question: {
      id: "q-eval-final",
      format: "mcq_single",
      prompt: "Quelle fonction est une primitive de f(x) = cos(2x) + e^(3x) sur ℝ ?",
      promptLatex: "f(x) = \\cos(2x) + e^{3x}",
      defaultTimerSec: 75,
      competencyTag: "Primitives trigonométriques et exponentielles",
      options: [
        { id: "A", label: "A", latex: "F(x) = -2\\sin(2x) + 3e^{3x}", isCorrect: false },
        { id: "B", label: "B", latex: "F(x) = -\\frac{1}{2}\\sin(2x) + \\frac{1}{3}e^{3x}", isCorrect: false },
        { id: "C", label: "C", latex: "F(x) = \\frac{1}{2}\\sin(2x) + \\frac{1}{3}e^{3x}", isCorrect: true },
        { id: "D", label: "D", latex: "F(x) = \\sin(2x) + e^{3x}", isCorrect: false },
      ],
    },
  },
];

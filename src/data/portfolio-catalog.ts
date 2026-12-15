export type LevelSlug =
  | "2bacsef"
  | "2bacsm"
  | "1bacsef"
  | "1bacsm"
  | "tcsf";

export type ResourceCategory =
  | "devoir_libre"
  | "devoir_surveille"
  | "cours"
  | "exercices"
  | "examen_national";

export interface EducationLevel {
  slug: LevelSlug;
  code: string;
  name: string;
  shortDesc: string;
  badge: string;
  chaptersCount: number;
  devoirsCount: number;
}

export interface PortfolioResource {
  id: string;
  level: LevelSlug;
  levelCode: string;
  semester: "S1" | "S2";
  category: ResourceCategory;
  categoryLabel: string;
  title: string;
  subtitle: string;
  topics: string[];
  academicYear: string;
  dueDate?: string;
  points?: number;
  pdfUrl?: string;
  interactiveUrl?: string;
  featured?: boolean;
  status: "disponible" | "bientot";
}

export interface DevoirQuestionItem {
  number: string;
  points: string;
  statementParts: { text?: string; latex?: string; display?: boolean }[];
  hint: string;
  correctionSteps: { text?: string; latex?: string }[];
}

export interface DevoirSection {
  id: string;
  title: string;
  points?: string;
  introText?: string;
  introLatex?: string;
  questions: DevoirQuestionItem[];
}

export const TEACHER_PROFILE = {
  brandName: "Pr. Mohamed Tahiri",
  shortBrand: "Pr. M. TAHIRI",
  title: "Professeur de Mathématiques — Lycée Qualifiant",
  subtitle: "Portail pédagogique officiel • Cours, Séries, Devoirs & Examens Nationaux",
  academicYear: "2026 / 2027",
  bio: "Enseignant de mathématiques au cycle secondaire qualifiant au Maroc. Ce portail rassemble l'ensemble de mes supports structurés en LaTeX pour tous les niveaux (Tronc Commun, 1ère BAC et 2ème BAC BIOF), les devoirs libres et surveillés par semestre, ainsi que des séances interactives en classe.",
  specialties: [
    "2BAC Sciences Expérimentales (PC & SVT — BIOF)",
    "2BAC Sciences Mathématiques (A & B)",
    "1ère BAC & Tronc Commun Sciences BIOF",
    "Préparation intensive à l'Examen National",
  ],
};

export const EDUCATION_LEVELS: EducationLevel[] = [
  {
    slug: "2bacsef",
    code: "2BACSEF",
    name: "2ème BAC Sciences Expérimentales (PC & SVT)",
    shortDesc:
      "Limites & Continuité, Dérivation, Étude de fonctions, Suites numériques, Primitives, Logarithmes, Exponentielles, Intégrales, Complexes & Probabilités.",
    badge: "PC & SVT • BIOF",
    chaptersCount: 12,
    devoirsCount: 8,
  },
  {
    slug: "2bacsm",
    code: "2BACSM",
    name: "2ème BAC Sciences Mathématiques (A & B)",
    shortDesc:
      "Analyse approfondie, Théorème des accroissements finis, Suites & Intégrales, Arithmétique dans Z, Structures algébriques et Nombres complexes.",
    badge: "SM A & B • BIOF",
    chaptersCount: 14,
    devoirsCount: 8,
  },
  {
    slug: "1bacsef",
    code: "1BACSEF",
    name: "1ère BAC Sciences Expérimentales",
    shortDesc:
      "Logique mathématique, Généralités sur les fonctions, Barycentre, Produit scalaire, Suites numériques, Limites, Dérivation et Étude de fonctions.",
    badge: "1BAC BIOF",
    chaptersCount: 10,
    devoirsCount: 6,
  },
  {
    slug: "1bacsm",
    code: "1BACSM",
    name: "1ère BAC Sciences Mathématiques",
    shortDesc:
      "Logique et Ensembles, Applications, Barycentre, Produit scalaire, Trigonométrie, Suites, Limites, Dérivation et Dénombrement.",
    badge: "1BAC SM",
    chaptersCount: 12,
    devoirsCount: 6,
  },
  {
    slug: "tcsf",
    code: "TCSF",
    name: "Tronc Commun Scientifique (BIOF)",
    shortDesc:
      "Arithmétique dans N, Calcul vectoriel, Ensembles de nombres, Ordre dans R, Polynômes, Équations & Systèmes, Trigonométrie et Fonctions.",
    badge: "Tronc Commun",
    chaptersCount: 10,
    devoirsCount: 6,
  },
];

export const PORTFOLIO_RESOURCES: PortfolioResource[] = [
  // === 2BACSEF — Semestre 1 ===
  {
    id: "2bacsef-dl2-s1",
    level: "2bacsef",
    levelCode: "2BACSEF",
    semester: "S1",
    category: "devoir_libre",
    categoryLabel: "Devoir Libre",
    title: "Devoir Libre N° 2 — Semestre 1 (2BACSEF)",
    subtitle: "Étude complète d'une fonction irrationnelle, fonction réciproque & Suites numériques",
    topics: [
      "Limites & Branches infinies",
      "Dérivabilité & TVI",
      "Fonction réciproque f⁻¹",
      "Suite u_{n+1} = f(u_n)",
      "Suite homographique & géométrique",
    ],
    academicYear: "2026 / 2027",
    dueDate: "14/12/2026",
    points: 20,
    pdfUrl: "/documents/devoir-libre-2-s1-2bacsef-2026-2027.pdf",
    interactiveUrl: "/devoirs/2bacsef-devoir-libre-2-s1",
    featured: true,
    status: "disponible",
  },
  {
    id: "2bacsef-ds2-s1",
    level: "2bacsef",
    levelCode: "2BACSEF",
    semester: "S1",
    category: "devoir_surveille",
    categoryLabel: "Devoir Surveillé",
    title: "Devoir Surveillé N° 2 — Semestre 1 (2BACSEF)",
    subtitle: "Dérivation, Étude de fonctions, Fonction réciproque & Suites récurrentes (Durée : 2h)",
    topics: ["Dérivée & Convexité", "Branches infinies", "Suites numériques"],
    academicYear: "2026 / 2027",
    points: 20,
    status: "bientot",
  },
  {
    id: "2bacsef-dl1-s1",
    level: "2bacsef",
    levelCode: "2BACSEF",
    semester: "S1",
    category: "devoir_libre",
    categoryLabel: "Devoir Libre",
    title: "Devoir Libre N° 1 — Semestre 1 (2BACSEF)",
    subtitle: "Limites, Continuité, Théorème des Valeurs Intermédiaires & Fonction racine n-ième",
    topics: ["Continuité", "TVI", "Fonction réciproque", "Racine n-ième"],
    academicYear: "2026 / 2027",
    points: 20,
    status: "bientot",
  },
  {
    id: "2bacsef-ds1-s1",
    level: "2bacsef",
    levelCode: "2BACSEF",
    semester: "S1",
    category: "devoir_surveille",
    categoryLabel: "Devoir Surveillé",
    title: "Devoir Surveillé N° 1 — Semestre 1 (2BACSEF)",
    subtitle: "Limites & Continuité — Dérivation et étude des fonctions (Modèle A & B)",
    topics: ["Limites", "Continuité", "Dérivation"],
    academicYear: "2026 / 2027",
    points: 20,
    status: "bientot",
  },
  {
    id: "2bacsef-cours-primitives",
    level: "2bacsef",
    levelCode: "2BACSEF",
    semester: "S1",
    category: "cours",
    categoryLabel: "Cours Interactif",
    title: "Chapitre : Les Fonctions Primitives (2BAC SVT & PC)",
    subtitle: "Cours complet (41 pages) : définitions, tableau des primitives usuelles, formes u'uⁿ et exercices interactifs",
    topics: ["Primitives usuelles", "Formes composées", "Condition initiale"],
    academicYear: "2026 / 2027",
    interactiveUrl: "/join?code=2BAC27",
    status: "disponible",
  },
  {
    id: "2bacsef-dl3-s1",
    level: "2bacsef",
    levelCode: "2BACSEF",
    semester: "S1",
    category: "devoir_libre",
    categoryLabel: "Devoir Libre",
    title: "Devoir Libre N° 3 — Semestre 1 (2BACSEF)",
    subtitle: "Fonctions Primitives & Fonctions Logarithmes Népériens",
    topics: ["Primitives", "Fonction ln", "Étude de fonctions"],
    academicYear: "2026 / 2027",
    points: 20,
    status: "bientot",
  },
  // === 2BACSEF — Semestre 2 ===
  {
    id: "2bacsef-dl1-s2",
    level: "2bacsef",
    levelCode: "2BACSEF",
    semester: "S2",
    category: "devoir_libre",
    categoryLabel: "Devoir Libre",
    title: "Devoir Libre N° 1 — Semestre 2 (2BACSEF)",
    subtitle: "Nombres Complexes (Partie I & II) & Fonctions Exponentielles",
    topics: ["Nombres complexes", "Forme exponentielle", "Transformations"],
    academicYear: "2026 / 2027",
    points: 20,
    status: "bientot",
  },
  {
    id: "2bacsef-exam-nat",
    level: "2bacsef",
    levelCode: "2BACSEF",
    semester: "S2",
    category: "examen_national",
    categoryLabel: "Examen National",
    title: "Examens Nationaux Corrigés (2015 – 2026) — PC & SVT",
    subtitle: "Annales classées par thème avec barèmes officiels et rédaction type Baccalauréat",
    topics: ["Problème d'analyse", "Complexes", "Géométrie dans l'espace", "Probabilités"],
    academicYear: "2026 / 2027",
    status: "bientot",
  },
  // === 2BACSM ===
  {
    id: "2bacsm-dl1-s1",
    level: "2bacsm",
    levelCode: "2BACSM",
    semester: "S1",
    category: "devoir_libre",
    categoryLabel: "Devoir Libre",
    title: "Devoir Libre N° 1 — Semestre 1 (2BACSM)",
    subtitle: "Continuité, Dérivabilité, Théorème de Rolle & Accroissements Finis (TAF)",
    topics: ["Continuité", "Théorème de Rolle", "TAF"],
    academicYear: "2026 / 2027",
    points: 20,
    status: "bientot",
  },
  {
    id: "2bacsm-dl2-s1",
    level: "2bacsm",
    levelCode: "2BACSM",
    semester: "S1",
    category: "devoir_libre",
    categoryLabel: "Devoir Libre",
    title: "Devoir Libre N° 2 — Semestre 1 (2BACSM)",
    subtitle: "Suites numériques récurrentes, Fonction Arctan & Logarithmes",
    topics: ["Suites adjacentes", "Arctan", "Logarithmes"],
    academicYear: "2026 / 2027",
    points: 20,
    status: "bientot",
  },
  {
    id: "2bacsm-ds2-s1",
    level: "2bacsm",
    levelCode: "2BACSM",
    semester: "S1",
    category: "devoir_surveille",
    categoryLabel: "Devoir Surveillé",
    title: "Devoir Surveillé N° 2 — Semestre 1 (2BACSM)",
    subtitle: "Arithmétique dans Z & Étude complète de fonctions",
    topics: ["Congruences", "Bézout & Gauss", "Analyse"],
    academicYear: "2026 / 2027",
    points: 20,
    status: "bientot",
  },
  // === 1BACSEF ===
  {
    id: "1bacsef-dl1-s1",
    level: "1bacsef",
    levelCode: "1BACSEF",
    semester: "S1",
    category: "devoir_libre",
    categoryLabel: "Devoir Libre",
    title: "Devoir Libre N° 1 — Semestre 1 (1BACSEF)",
    subtitle: "Notions de logique & Généralités sur les fonctions numériques",
    topics: ["Logique", "Raisonnement par récurrence", "Fonctions"],
    academicYear: "2026 / 2027",
    points: 20,
    status: "bientot",
  },
  {
    id: "1bacsef-dl2-s1",
    level: "1bacsef",
    levelCode: "1BACSEF",
    semester: "S1",
    category: "devoir_libre",
    categoryLabel: "Devoir Libre",
    title: "Devoir Libre N° 2 — Semestre 1 (1BACSEF)",
    subtitle: "Barycentre dans le plan & Analytique du produit scalaire",
    topics: ["Barycentre", "Produit scalaire", "Équation de cercle"],
    academicYear: "2026 / 2027",
    points: 20,
    status: "bientot",
  },
  // === 1BACSM ===
  {
    id: "1bacsm-dl2-s1",
    level: "1bacsm",
    levelCode: "1BACSM",
    semester: "S1",
    category: "devoir_libre",
    categoryLabel: "Devoir Libre",
    title: "Devoir Libre N° 2 — Semestre 1 (1BACSM)",
    subtitle: "Ensembles, Applications & Généralités sur les fonctions",
    topics: ["Ensembles", "Injectivité & Bijectivité", "Fonctions"],
    academicYear: "2026 / 2027",
    points: 20,
    status: "bientot",
  },
  // === TCSF ===
  {
    id: "tcsf-dl1-s1",
    level: "tcsf",
    levelCode: "TCSF",
    semester: "S1",
    category: "devoir_libre",
    categoryLabel: "Devoir Libre",
    title: "Devoir Libre N° 1 — Semestre 1 (TCSF)",
    subtitle: "Arithmétique dans N & Calcul vectoriel dans le plan",
    topics: ["Divisibilité", "Nombres premiers", "Vecteurs"],
    academicYear: "2026 / 2027",
    points: 20,
    status: "bientot",
  },
  {
    id: "tcsf-dl2-s1",
    level: "tcsf",
    levelCode: "TCSF",
    semester: "S1",
    category: "devoir_libre",
    categoryLabel: "Devoir Libre",
    title: "Devoir Libre N° 2 — Semestre 1 (TCSF)",
    subtitle: "Ensembles de nombres, Ordre dans R & La droite dans le plan",
    topics: ["Ensembles", "Encadrement & Valeur absolue", "Droite dans le plan"],
    academicYear: "2026 / 2027",
    points: 20,
    status: "bientot",
  },
];

/**
 * Contenu intégral et fidèle du PDF officiel :
 * Devoir Libre N° 2 — Semestre 1 — Sur 20 points — Prof : M. TAHIRI
 * Année scolaire : 2026 / 2027 — Date limite : 14/12/2026 (7 pages)
 */
export const DEVOIR_LIBRE_2_S1_2BACSEF = {
  slug: "2bacsef-devoir-libre-2-s1",
  title: "Devoir Libre N° 2 — Semestre 1",
  level: "2BACSEF (Sciences Expérimentales — PC & SVT)",
  teacher: "Pr. Mohamed TAHIRI",
  academicYear: "2026 / 2027",
  totalPoints: 20,
  pagesCount: 7,
  dueDate: "14/12/2026",
  pdfUrl: "/documents/devoir-libre-2-s1-2bacsef-2026-2027.pdf",
  sections: [
    {
      id: "ex1-p1",
      title: "Exercice 1 (12,5 points) — Partie I : Étude de fonction",
      points: "8,5 points",
      introText:
        "Soit f la fonction définie sur ]0, +∞[ par la formule ci-dessous, et (Cf) sa courbe représentative dans un repère orthonormé (O, i, j) :",
      introLatex: "f(x) = \\sqrt{x} - \\frac{3}{\\sqrt{x}} + 3, \\quad x \\in ]0, +\\infty[",
      questions: [
        {
          number: "1.a",
          points: "0,75 pt",
          statementParts: [
            { text: "Calculer " },
            { latex: "\\lim_{x \\to 0^+} f(x)" },
            { text: ", puis interpréter géométriquement le résultat obtenu." },
          ],
          hint: "Lorsque x → 0⁺, √x → 0⁺ donc −3/√x → −∞. Pensez à une asymptote verticale.",
          correctionSteps: [
            {
              text: "On a lim(x→0⁺) √x = 0⁺ donc lim(x→0⁺) (3/√x) = +∞.",
              latex: "\\lim_{x \\to 0^+} f(x) = 0 - (+\\infty) + 3 = -\\infty",
            },
            {
              text: "Interprétation géométrique : la droite d'équation x = 0 (axe des ordonnées) est une asymptote verticale à la courbe (Cf).",
            },
          ],
        },
        {
          number: "1.b",
          points: "1,5 pt",
          statementParts: [
            { text: "Calculer " },
            { latex: "\\lim_{x \\to +\\infty} f(x)" },
            { text: " et " },
            { latex: "\\lim_{x \\to +\\infty} \\frac{f(x)}{x}" },
            { text: ", puis en déduire la nature de la branche infinie de (Cf) au voisinage de +∞." },
          ],
          hint: "Simplifiez f(x)/x = 1/√x − 3/(x√x) + 3/x. Si lim f(x)/x = 0, c'est une branche parabolique.",
          correctionSteps: [
            {
              latex: "\\lim_{x \\to +\\infty} f(x) = +\\infty - 0 + 3 = +\\infty",
            },
            {
              latex:
                "\\lim_{x \\to +\\infty} \\frac{f(x)}{x} = \\lim_{x \\to +\\infty} \\left(\\frac{1}{\\sqrt{x}} - \\frac{3}{x\\sqrt{x}} + \\frac{3}{x}\\right) = 0",
            },
            {
              text: "Donc (Cf) admet au voisinage de +∞ une branche parabolique de direction l'axe des abscisses (Ox).",
            },
          ],
        },
        {
          number: "2.a",
          points: "1 pt",
          statementParts: [
            { text: "Montrer que pour tout x de ]0, +∞[ : " },
            { latex: "f'(x) = \\frac{x + 3}{2x\\sqrt{x}}" },
            { text: "." },
          ],
          hint: "Utilisez (√x)' = 1/(2√x) et (1/√x)' = −1/(2x√x), puis réduisez au même dénominateur 2x√x.",
          correctionSteps: [
            {
              latex:
                "f'(x) = \\frac{1}{2\\sqrt{x}} - 3\\left(-\\frac{1}{2x\\sqrt{x}}\\right) = \\frac{x}{2x\\sqrt{x}} + \\frac{3}{2x\\sqrt{x}} = \\frac{x + 3}{2x\\sqrt{x}}",
            },
          ],
        },
        {
          number: "2.b",
          points: "0,75 pt",
          statementParts: [
            { text: "Dresser le tableau de variations de f sur ]0, +∞[." },
          ],
          hint: "Pour tout x > 0, x + 3 > 0 et 2x√x > 0, donc f'(x) > 0.",
          correctionSteps: [
            {
              text: "Pour tout x ∈ ]0, +∞[, f'(x) > 0. La fonction f est donc strictement croissante sur ]0, +∞[, variant de −∞ à +∞.",
            },
          ],
        },
        {
          number: "3",
          points: "1 pt",
          statementParts: [
            { text: "Montrer que la courbe (Cf) coupe l'axe des abscisses en un point unique d'abscisse " },
            { latex: "\\alpha" },
            { text: " tel que " },
            { latex: "0 < \\alpha < 1" },
            { text: " (on pourra calculer f(1))." },
          ],
          hint: "Appliquez le Théorème des Valeurs Intermédiaires (TVI) : f continue, strictement croissante sur ]0, 1], f(1) = 1 > 0 et lim(0⁺) f = −∞.",
          correctionSteps: [
            {
              latex: "f(1) = 1 - 3 + 3 = 1 > 0 \\quad \\text{et} \\quad \\lim_{x \\to 0^+} f(x) = -\\infty",
            },
            {
              text: "f est continue et strictement croissante sur ]0, 1] et 0 ∈ ]−∞, 1] = f(]0, 1]). D'après le TVI, l'équation f(x) = 0 admet une unique solution α ∈ ]0, 1[.",
            },
          ],
        },
        {
          number: "4.a",
          points: "0,75 pt",
          statementParts: [
            { text: "Montrer que pour tout x de ]0, +∞[ : " },
            { latex: "f(x) - x = \\frac{(x - 3)(1 - \\sqrt{x})}{\\sqrt{x}}" },
            { text: "." },
          ],
          hint: "Développez le numérateur (x − 3)(1 − √x) ou réduisez f(x) − x au dénominateur √x puis factorisez.",
          correctionSteps: [
            {
              latex:
                "f(x) - x = \\frac{x - 3 + 3\\sqrt{x} - x\\sqrt{x}}{\\sqrt{x}} = \\frac{(x - 3) - \\sqrt{x}(x - 3)}{\\sqrt{x}} = \\frac{(x - 3)(1 - \\sqrt{x})}{\\sqrt{x}}",
            },
          ],
        },
        {
          number: "4.b",
          points: "0,75 pt",
          statementParts: [
            { text: "En déduire la position relative de (Cf) et de la droite (Δ) d'équation y = x sur ]0, +∞[ (on précisera les points d'intersection)." },
          ],
          hint: "Étudiez le signe du produit (x − 3)(1 − √x) sur ]0, 1[, ]1, 3[ et ]3, +∞[. Points d'intersection : A(1, 1) et B(3, 3).",
          correctionSteps: [
            {
              text: "f(x) − x = 0 ⇔ x = 1 ou x = 3. Points d'intersection : A(1, 1) et B(3, 3).",
            },
            {
              text: "Sur ]0, 1[ et ]3, +∞[ : f(x) − x < 0, donc (Cf) est au-dessous de (Δ). Sur ]1, 3[ : f(x) − x > 0, donc (Cf) est au-dessus de (Δ).",
            },
          ],
        },
        {
          number: "5",
          points: "1 pt",
          statementParts: [
            { text: "Tracer la droite (Δ) et la courbe (Cf) dans le repère orthonormé (on prendra " },
            { latex: "\\alpha \\approx 0,6,\\; f\\!\\left(\\frac{1}{4}\\right) = -\\frac{5}{2},\\; f(4) = \\frac{7}{2} \\text{ et } f(9) = 5" },
            { text: " ; unité : 1 cm)." },
          ],
          hint: "Placez les points remarquables (1/4 ; −2,5), (α ; 0), (1 ; 1), (3 ; 3), (4 ; 3,5), (9 ; 5), l'asymptote verticale x = 0 et la branche parabolique.",
          correctionSteps: [
            {
              text: "La courbe passe par les points donnés, coupe (Δ) en A(1, 1) et B(3, 3), longe x = 0 vers −∞ et s'incurve vers l'axe (Ox) en +∞.",
            },
          ],
        },
        {
          number: "6.a",
          points: "0,5 pt",
          statementParts: [
            { text: "Montrer que f admet une réciproque " },
            { latex: "f^{-1}" },
            { text: " définie sur un intervalle J à déterminer." },
          ],
          hint: "f est continue et strictement croissante sur ]0, +∞[, donc elle réalise une bijection sur J = f(]0, +∞[) = ℝ.",
          correctionSteps: [
            {
              latex: "J = f(]0, +\\infty[) = ]\\lim_{0^+} f, \\lim_{+\\infty} f[ = ]-\\infty, +\\infty[ = \\R",
            },
          ],
        },
        {
          number: "6.b",
          points: "0,5 pt",
          statementParts: [
            { text: "Construire dans le même repère (celui de la question 5) la courbe " },
            { latex: "(\\mathcal{C}_{f^{-1}})" },
            { text: " de la fonction " },
            { latex: "f^{-1}" },
            { text: "." },
          ],
          hint: "La courbe de f⁻¹ est la symétrique de (Cf) par rapport à la première bissectrice (Δ) : y = x.",
          correctionSteps: [
            {
              text: "Construisez le symétrique de chaque point remarquable par rapport à y = x : (−2,5 ; 0,25), (0 ; 0,6), (1 ; 1), (3 ; 3), (3,5 ; 4), (5 ; 9) et l'asymptote horizontale y = 0 en −∞.",
            },
          ],
        },
      ],
    },
    {
      id: "ex1-p2",
      title: "Exercice 1 — Partie II : Suite définie par u_{n+1} = f(u_n)",
      points: "4 points",
      introText: "Soit (u_n) la suite définie sur ℕ par :",
      introLatex: "u_0 = 2 \\quad \\text{et} \\quad \\forall n \\in \\N,\\; u_{n+1} = f(u_n)",
      questions: [
        {
          number: "1",
          points: "1,5 pt",
          statementParts: [
            { text: "Montrer par récurrence que pour tout n ∈ ℕ : " },
            { latex: "1 \\le u_n \\le 3" },
            { text: " (on pourra utiliser la monotonie de f ainsi que f(1) = 1 et f(3) = 3)." },
          ],
          hint: "Initialisation : u₀ = 2 ∈ [1, 3]. Hérédité : f croissante sur [1, 3] ⇒ f(1) ≤ f(u_n) ≤ f(3).",
          correctionSteps: [
            {
              latex: "1 \\le u_n \\le 3 \\implies f(1) \\le f(u_n) \\le f(3) \\implies 1 \\le u_{n+1} \\le 3",
            },
          ],
        },
        {
          number: "2",
          points: "1 pt",
          statementParts: [
            { text: "Montrer que la suite (u_n) est croissante (on pourra utiliser la question 4.b de la partie I)." },
          ],
          hint: "Comme u_n ∈ [1, 3] et d'après 4.b f(x) ≥ x sur [1, 3], on a u_{n+1} − u_n = f(u_n) − u_n ≥ 0.",
          correctionSteps: [
            {
              latex: "\\forall n \\in \\N,\\; u_n \\in [1, 3] \\implies u_{n+1} - u_n = f(u_n) - u_n \\ge 0",
            },
          ],
        },
        {
          number: "3",
          points: "0,5 pt",
          statementParts: [
            { text: "En déduire que la suite (u_n) est convergente." },
          ],
          hint: "Toute suite croissante et majorée (ici par 3) est convergente.",
          correctionSteps: [
            {
              text: "(u_n) est croissante et majorée par 3, donc elle converge vers une limite finie ℓ ∈ [1, 3].",
            },
          ],
        },
        {
          number: "4",
          points: "1 pt",
          statementParts: [
            { text: "Déterminer " },
            { latex: "\\lim_{n \\to +\\infty} u_n" },
            { text: " (on pourra utiliser la question 4.a de la partie I)." },
          ],
          hint: "f est continue sur [1, 3], f([1, 3]) ⊂ [1, 3], donc ℓ vérifie f(ℓ) = ℓ ⇒ ℓ ∈ {1, 3}. Or (u_n) croissante et u₀ = 2 ⇒ ℓ ≥ 2 ⇒ ℓ = 3.",
          correctionSteps: [
            {
              latex: "f(\\ell) = \\ell \\iff \\ell = 1 \\text{ ou } \\ell = 3. \\quad \\text{Or } u_n \\ge u_0 = 2 \\implies \\lim_{n \\to +\\infty} u_n = 3.",
            },
          ],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 (7,5 points) — Suite homographique & géométrique",
      points: "7,5 points",
      introText: "Soit (u_n) la suite numérique définie sur ℕ par :",
      introLatex: "u_0 = \\frac{3}{2} \\quad \\text{et} \\quad u_{n+1} = \\frac{2u_n}{2u_n + 5} \\quad (\\forall n \\in \\N)",
      questions: [
        {
          number: "1",
          points: "0,25 pt",
          statementParts: [{ text: "Calculer " }, { latex: "u_1" }, { text: "." }],
          hint: "Remplacez u₀ = 3/2 dans la formule : 2u₀ = 3 et 2u₀ + 5 = 8.",
          correctionSteps: [
            {
              latex: "u_1 = \\frac{2 \\times \\frac{3}{2}}{2 \\times \\frac{3}{2} + 5} = \\frac{3}{3 + 5} = \\frac{3}{8}",
            },
          ],
        },
        {
          number: "2",
          points: "1 pt",
          statementParts: [
            { text: "Montrer par récurrence que pour tout n de ℕ : " },
            { latex: "u_n > 0" },
            { text: "." },
          ],
          hint: "u₀ = 3/2 > 0. Si u_n > 0 alors 2u_n > 0 et 2u_n + 5 > 0, donc le quotient u_{n+1} > 0.",
          correctionSteps: [
            {
              text: "Par récurrence immédiate : u₀ > 0 et si u_n > 0 alors 2u_n > 0 et 2u_n + 5 > 5 > 0, d'où u_{n+1} > 0.",
            },
          ],
        },
        {
          number: "3.a",
          points: "2 pts",
          statementParts: [
            { text: "Montrer que pour tout n de ℕ : " },
            { latex: "0 < u_{n+1} \\le \\frac{2}{5} u_n" },
            { text: ", puis en déduire que pour tout n de ℕ : " },
            { latex: "0 < u_n \\le \\frac{3}{2}\\left(\\frac{2}{5}\\right)^n" },
            { text: "." },
          ],
          hint: "Comme u_n > 0, on a 2u_n + 5 > 5 ⇒ 1/(2u_n + 5) < 1/5, puis multipliez par 2u_n > 0. Terminez par récurrence.",
          correctionSteps: [
            {
              latex: "u_n > 0 \\implies 2u_n + 5 > 5 \\implies \\frac{2u_n}{2u_n + 5} \\le \\frac{2}{5}u_n",
            },
            {
              latex: "\\text{Par récurrence : } 0 < u_n \\le u_0\\left(\\frac{2}{5}\\right)^n = \\frac{3}{2}\\left(\\frac{2}{5}\\right)^n",
            },
          ],
        },
        {
          number: "3.b",
          points: "0,75 pt",
          statementParts: [
            { text: "Calculer " },
            { latex: "\\lim_{n \\to +\\infty} u_n" },
            { text: "." },
          ],
          hint: "Comme −1 < 2/5 < 1, lim (2/5)^n = 0. Appliquez le théorème des gendarmes.",
          correctionSteps: [
            {
              latex: "\\lim_{n \\to +\\infty} \\left(\\frac{2}{5}\\right)^n = 0 \\implies \\lim_{n \\to +\\infty} u_n = 0 \\text{ (gendarmes)}",
            },
          ],
        },
        {
          number: "4.a",
          points: "1,75 pt",
          statementParts: [
            { text: "On considère la suite " },
            { latex: "(v_n)_{n \\in \\N}" },
            { text: " définie par " },
            { latex: "v_n = \\frac{4u_n}{2u_n + 3}" },
            { text: ". Montrer que (v_n) est une suite géométrique de raison " },
            { latex: "\\frac{2}{5}" },
            { text: "." },
          ],
          hint: "Remplacez u_{n+1} = 2u_n/(2u_n + 5) dans v_{n+1} = 4u_{n+1}/(2u_{n+1} + 3) et simplifiez par (2u_n + 5).",
          correctionSteps: [
            {
              latex:
                "v_{n+1} = \\frac{4 \\cdot \\frac{2u_n}{2u_n + 5}}{2 \\cdot \\frac{2u_n}{2u_n + 5} + 3} = \\frac{8u_n}{4u_n + 6u_n + 15} = \\frac{8u_n}{10u_n + 15} = \\frac{2}{5} \\cdot \\frac{4u_n}{2u_n + 3} = \\frac{2}{5}v_n",
            },
          ],
        },
        {
          number: "4.b",
          points: "1,75 pt",
          statementParts: [
            { text: "Déterminer " },
            { latex: "v_n" },
            { text: " en fonction de n, et en déduire " },
            { latex: "u_n" },
            { text: " en fonction de n pour tout n de ℕ." },
          ],
          hint: "Calculez v₀ = 4(3/2)/(2(3/2)+3) = 6/6 = 1, donc v_n = (2/5)^n. Puis isolez u_n dans v_n(2u_n + 3) = 4u_n.",
          correctionSteps: [
            {
              latex: "v_0 = \\frac{4 \\times \\frac{3}{2}}{3 + 3} = 1 \\implies v_n = \\left(\\frac{2}{5}\\right)^n",
            },
            {
              latex:
                "v_n(2u_n + 3) = 4u_n \\iff u_n(4 - 2v_n) = 3v_n \\iff u_n = \\frac{3v_n}{4 - 2v_n} = \\frac{3\\left(\\frac{2}{5}\\right)^n}{4 - 2\\left(\\frac{2}{5}\\right)^n}",
            },
          ],
        },
      ],
    },
  ] as DevoirSection[],
};

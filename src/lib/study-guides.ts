export type ExamPart = "core" | "type1" | "type2" | "type3";

export type StudyGuide = {
  id: "ham" | "epa";
  title: string;
  /** Visible names for the Amazon links: the English paperback of one guide. */
  paperback: { en: string; es: string };
  notice?: { en: string; es: string };
  /** Short reminder shown and printed above the first session. */
  planNote?: { en: string; es: string };
  isbn: string;
  amazonHref: string;
  chapters: number;
  practiceExams: readonly { label: string; part?: ExamPart }[];
  questionsPerExam: number;
  summary: { en: string; es: string };
  /** Which question pool changes the paperback manuscript was checked against. */
  edition?: { en: string; es: string };
  topics: { href: string; en: string; es: string };
};

export const studyGuides: readonly StudyGuide[] = [
  {
    id: "ham",
    title: "Pass the Technician Ham Radio Exam 2026-2030",
    paperback: {
      en: "Ham paperback on Amazon",
      es: "Libro Ham en inglés en Amazon",
    },
    isbn: "9798165344961",
    amazonHref: "https://www.amazon.com/dp/B0HPHRNTKK",
    chapters: 16,
    practiceExams: [1, 2, 3, 4].map((n) => ({ label: `${n}` })),
    questionsPerExam: 35,
    summary: {
      en: "The official question pool is free. This book helps you learn it: 16 short chapter summaries, explanations for 409 pool questions and 4 untimed 35-question practice exams.",
      es: "El banco oficial de preguntas es gratuito. Este libro te ayuda a aprenderlo: 16 resúmenes breves de capítulo, explicaciones de 409 preguntas del banco y 4 exámenes de práctica de 35 preguntas sin límite de tiempo.",
    },
    edition: {
      en: "The paperback manuscript includes all four wording changes made to the official pool on February 19, 2026.",
      es: "El manuscrito del libro en rústica incluye los cuatro cambios de redacción hechos al banco oficial el 19 de febrero de 2026.",
    },
    topics: {
      href: "https://ncvec.org/index.php/2026-2030-technician-question-pool",
      en: "NCVEC: official free question pool, 2026-2030",
      es: "NCVEC: banco oficial y gratuito de preguntas, 2026-2030 (en inglés)",
    },
  },
  {
    id: "epa",
    title: "EPA 608 Certification Study Guide and Practice Tests 2026-2027",
    paperback: {
      en: "EPA 608 paperback on Amazon",
      es: "Libro EPA 608 en inglés en Amazon",
    },
    notice: {
      en: "From January 2027, testing providers use only the updated EPA 608 question bank. Coverage of it in this guide hasn’t been verified. Before you buy, compare your provider’s topics with this guide.",
      es: "A partir de enero de 2027, los proveedores del examen usan solo el banco de preguntas actualizado de EPA 608. No se ha verificado si esta guía lo cubre. Antes de comprar, compara los temas de tu proveedor con esta guía.",
    },
    planNote: {
      en: "Before Session 1: ask your testing provider for its current exam topics and compare them with this guide.",
      es: "Antes de la sesión 1: pide a tu proveedor los temas actuales del examen y compáralos con esta guía.",
    },
    isbn: "9798141016844",
    amazonHref: "https://www.amazon.com/dp/B0HQY81J3G",
    chapters: 11,
    practiceExams: (
      [
        ["core", "Core"],
        ["type1", "Type I"],
        ["type2", "Type II"],
        ["type3", "Type III"],
      ] as const
    ).flatMap(([part, name]) =>
      [1, 2].map((n) => ({ label: `${name} ${n}`, part })),
    ),
    questionsPerExam: 25,
    summary: {
      en: "Study one section at a time, then check yourself with two 25-question practice exams each for Core, Type I, Type II and Type III. 11 chapters and 360 explained questions in total, including the 8 practice exams.",
      es: "Estudia una sección a la vez y ponte a prueba con dos exámenes de práctica de 25 preguntas para cada una: Core, Type I, Type II y Type III. 11 capítulos y 360 preguntas explicadas en total, incluidos los 8 exámenes de práctica.",
    },
    topics: {
      href: "https://www.epa.gov/section608/test-topics",
      en: "EPA: Section 608 test topics",
      es: "EPA: temas del examen de la Sección 608",
    },
  },
];

export type StudyTask =
  | { kind: "chapter"; chapter: number }
  | { kind: "exam"; label: string }
  | { kind: "revisit"; chapter: number }
  | { kind: "review" };

/**
 * Spread the chapters, then the chosen practice exams, over the sessions.
 * Spare sessions become review. Marked chapters are revisited at the end.
 */
export function buildStudyPlan({
  guide,
  sessions,
  parts,
  revisit,
}: {
  guide: StudyGuide;
  sessions: number;
  parts: readonly ExamPart[];
  revisit: readonly number[];
}): StudyTask[][] {
  const tasks: StudyTask[] = [
    ...Array.from({ length: guide.chapters }, (_, i) => ({
      kind: "chapter" as const,
      chapter: i + 1,
    })),
    ...guide.practiceExams
      .filter((exam) => !exam.part || parts.includes(exam.part))
      .map((exam) => ({ kind: "exam" as const, label: exam.label })),
  ];
  const used = Math.min(sessions, tasks.length);
  const plan: StudyTask[][] = Array.from({ length: used }, (_, i) =>
    tasks.slice(
      Math.floor((i * tasks.length) / used),
      Math.floor(((i + 1) * tasks.length) / used),
    ),
  );
  const spare: StudyTask[][] = Array.from(
    { length: sessions - used },
    () => [],
  );
  const targets = spare.length ? spare : [plan[plan.length - 1]];

  [...revisit]
    .sort((a, b) => a - b)
    .forEach((chapter, i) => {
      targets[i % targets.length].push({ kind: "revisit", chapter });
    });

  for (const session of spare) {
    if (!session.length) session.push({ kind: "review" });
  }

  return [...plan, ...spare];
}

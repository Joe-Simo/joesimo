export type ExamPart = "core" | "type1" | "type2" | "type3";

export type StudyGuide = {
  id: "ham" | "epa";
  title: string;
  /** Visible names for the Amazon links: the English paperback of one guide. */
  paperback: { en: string; es: string };
  notice?: { en: string; es: string };
  isbn: string;
  amazonHref: string;
  chapters: number;
  practiceExams: readonly { label: string; part?: ExamPart }[];
  questionsPerExam: number;
  summary: { en: string; es: string };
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
      en: "16 chapters, each with a summary, 409 explained pool questions and 4 untimed 35-question practice exams.",
      es: "16 capítulos, cada uno con un resumen, 409 preguntas del banco explicadas y 4 exámenes de práctica de 35 preguntas sin límite de tiempo.",
    },
    topics: {
      href: "https://www.arrl.org/news/view/new-technician-class-question-pool-released-effective-july-1-2026",
      en: "ARRL: Technician question pool effective July 1, 2026",
      es: "ARRL: banco de preguntas Technician vigente desde el 1 de julio de 2026",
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
      en: "This book does not claim to cover every recent exam change. Ask your testing provider which exam version you will take and compare its topics with the book.",
      es: "Este libro no pretende cubrir todos los cambios recientes del examen. Pregunta a tu proveedor del examen qué versión vas a tomar y compara sus temas con el libro.",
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
      en: "11 chapters, 8 practice exams of 25 questions (two each for Core, Type I, Type II and Type III) and 360 explained questions in total, practice exams included.",
      es: "11 capítulos, 8 exámenes de práctica de 25 preguntas (dos de Core, Type I, Type II y Type III) y 360 preguntas explicadas en total, incluidos los exámenes de práctica.",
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

import { describe, expect, test } from "bun:test";

import { buildStudyPlan, studyGuides } from "../../src/lib/study-guides";

const [ham, epa, pharmacy] = studyGuides;

describe("study planner", () => {
  test("links the three paperbacks and other formats without tracking parameters", () => {
    expect(studyGuides.map((guide) => guide.amazonHref)).toEqual([
      "https://www.amazon.com/dp/B0HPHRNTKK",
      "https://www.amazon.com/dp/B0HQY81J3G",
      "https://www.amazon.com/dp/B0HQXM1BM8",
    ]);
    expect(pharmacy.formats?.map((format) => [format.en, format.href])).toEqual([
      ["Kindle e-book", "https://www.amazon.com/dp/B0HQ1RZVNF"],
      ["Hardcover", "https://www.amazon.com/dp/B0HRV9M72M"],
    ]);
  });

  test("adds up the pharmacy problems and claims nothing about an exam", () => {
    expect(pharmacy.chapterNames).toHaveLength(pharmacy.chapters);
    expect(new Set(pharmacy.chapterNames).size).toBe(12);
    // 735 in the book: pretest, 543 in the chapters, mixed problems, practice tests.
    expect(
      pharmacy.pretest! +
        543 +
        pharmacy.mixedProblems! +
        pharmacy.practiceExams.length * pharmacy.questionsPerExam,
    ).toBe(735);
    for (const language of ["en", "es"] as const) {
      expect(pharmacy.summary[language]).toMatch(/735 .*12.*12 .*30 .*50/);
      expect(pharmacy.summary[language]).not.toMatch(/PTC|ExCPT|certif|guarant|garant/i);
      expect(pharmacy.planNote?.[language]).toBeTruthy();
    }
    expect(pharmacy.notice?.en).toMatch(/no claim about any certification exam.*not guidance for real patients/);
    expect(pharmacy.notice?.es).toMatch(/no afirma nada sobre ningún examen de certificación.*pacientes/);
    expect(pharmacy.topics).toBeUndefined();
  });

  test("starts the pharmacy plan with the pretest and mixes before the practice tests", () => {
    for (const sessions of [1, 5, 10, 17, 20, 30]) {
      const kinds = buildStudyPlan({ guide: pharmacy, sessions, parts: ["core"], revisit: [] })
        .flat()
        .map((task) => task.kind)
        .filter((kind) => kind !== "review");
      expect(kinds).toEqual([
        "pretest",
        ...Array.from({ length: 12 }, () => "chapter" as const),
        "mixed",
        "exam",
        "exam",
        "exam",
      ]);
    }
  });

  test("links the official pool and warns about the updated EPA question bank", () => {
    expect(ham.topics?.href).toBe(
      "https://ncvec.org/index.php/2026-2030-technician-question-pool",
    );
    expect(ham.notice).toBeUndefined();
    expect(ham.planNote).toBeUndefined();
    expect(ham.edition?.en).toContain("paperback manuscript");
    expect(ham.edition?.es).toContain("manuscrito del libro en rústica");
    expect(epa.edition).toBeUndefined();
    for (const language of ["en", "es"] as const) {
      expect(ham.summary[language]).toMatch(/16 .*409 .*4 .*35/);
      expect(epa.summary[language]).toMatch(/25.*11 .*360 .*8/);
      expect(epa.planNote?.[language]).toBeTruthy();
    }
    // Stays true before and after providers drop the previous bank.
    expect(epa.notice?.en).toMatch(/^From January 2027.*hasn’t been verified/);
    expect(epa.notice?.es).toMatch(/^A partir de enero de 2027.*No se ha verificado/);
  });

  test("keeps every chapter and chosen exam exactly once for any length", () => {
    for (const guide of studyGuides) {
      for (let sessions = 1; sessions <= 30; sessions += 1) {
        const plan = buildStudyPlan({
          guide,
          sessions,
          parts: ["core", "type1", "type2", "type3"],
          revisit: [2, 1],
        });
        const tasks = plan.flat();

        expect(plan).toHaveLength(sessions);
        expect(plan.every((session) => session.length > 0)).toBe(true);
        expect(tasks.filter((task) => task.kind === "chapter")).toHaveLength(
          guide.chapters,
        );
        expect(tasks.filter((task) => task.kind === "exam")).toHaveLength(
          guide.practiceExams.length,
        );
        expect(tasks.filter((task) => task.kind === "revisit")).toHaveLength(2);
      }
    }
  });

  test("includes only the chosen EPA exam parts", () => {
    const plan = buildStudyPlan({
      guide: epa,
      sessions: 10,
      parts: ["core", "type2"],
      revisit: [],
    });
    const labels = plan
      .flat()
      .flatMap((task) => (task.kind === "exam" ? [task.label] : []));

    expect(labels).toEqual(["Core 1", "Core 2", "Type II 1", "Type II 2"]);
    expect([ham.chapters, epa.chapters, epa.practiceExams.length]).toEqual([
      16, 11, 8,
    ]);
  });
});

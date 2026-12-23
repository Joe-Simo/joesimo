import { describe, expect, test } from "bun:test";

import { buildStudyPlan, studyGuides } from "../../src/lib/study-guides";

const [ham, epa] = studyGuides;

describe("study planner", () => {
  test("links the two paperbacks without tracking parameters", () => {
    expect(studyGuides.map((guide) => guide.amazonHref)).toEqual([
      "https://www.amazon.com/dp/B0HPHRNTKK",
      "https://www.amazon.com/dp/B0HQY81J3G",
    ]);
  });

  test("links the official pool and warns about the updated EPA question bank", () => {
    expect(ham.topics.href).toBe(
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

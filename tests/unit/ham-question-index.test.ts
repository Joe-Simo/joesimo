import { describe, expect, test } from "bun:test";

import { hamQuestionGroups, lookUpHamQuestion } from "../../src/lib/ham-question-index";

// Written separately from the source table: group, first ID, last ID, chapter.
const expectedRanges = `
T0A 1 12 16|T0B 1 11 16|T0C 1 13 16|T1A 1 11 3|T1B 1 12 2|T1C 1 11 3|T1D 1 12 4
T1E 1 11 4|T1F 1 11 5|T2A 1 11 6|T2B 1 14 6|T2C 1 12 8|T3A 1 12 15|T3B 1 12 1
T3C 1 11 15|T4A 1 12 7|T4B 1 11 7|T5A 1 11 9|T5B 1 8 1|T5B 9 11 9|T5B 12 13 1
T5C 1 4 10|T5C 5 5 9|T5C 6 7 1|T5C 8 12 9|T5D 1 14 9|T6A 1 11 10|T6B 1 12 10
T6C 1 12 10|T6D 1 11 10|T7A 1 11 11|T7B 1 11 11|T7C 1 11 14|T7D 1 11 11|T8A 1 12 12
T8B 1 12 13|T8C 1 11 13|T8D 1 12 12|T9A 1 11 14|T9B 1 12 14`;

const expected = new Map(
  expectedRanges
    .trim()
    .split(/[|\n]/)
    .flatMap((row) => {
      const [group, first, last, chapter] = row.split(" ");
      return Array.from({ length: Number(last) - Number(first) + 1 }, (_, i) => [
        `${group}${String(Number(first) + i).padStart(2, "0")}`,
        Number(chapter),
      ] as const);
    }),
);

describe("ham question lookup", () => {
  test("gives the right chapter for all 409 IDs and nothing else", () => {
    expect(expected.size).toBe(409);
    expect(Object.keys(hamQuestionGroups)).toHaveLength(35);

    const totals = Array<number>(16).fill(0);
    // Every ID that has the right shape, in or out of the pool.
    for (let subelement = 0; subelement <= 9; subelement += 1) {
      for (const letter of "ABCDEFGHIJKLMNOPQRSTUVWXYZ") {
        for (let n = 0; n <= 99; n += 1) {
          const id = `T${subelement}${letter}${String(n).padStart(2, "0")}`;
          const chapter = expected.get(id);
          expect(lookUpHamQuestion(id)).toEqual(
            chapter ? { kind: "found", id, chapter } : { kind: "unknown", id },
          );
          if (chapter) totals[chapter - 1] += 1;
        }
      }
    }
    expect(totals).toEqual([
      24, 12, 22, 23, 11, 25, 23, 12, 34, 50, 33, 24, 23, 34, 23, 36,
    ]);
  });

  test("accepts case, spaces and simple separators", () => {
    for (const input of [
      "t5c05", " T5C05 ", "T5C 05", "T5C-05", "t 5 c 05", "T5C.05", "T5C/05",
      "T5C_05", "T5C – 05", "T-5-C-05", "\tT5C05\n", "T5C\u00a005",
    ]) {
      expect(lookUpHamQuestion(input)).toEqual({
        kind: "found",
        id: "T5C05",
        chapter: 9,
      });
    }
  });

  test("rejects anything that is not one full ID", () => {
    for (const input of [
      "", " ", "T", "T5", "T5C", "T5C5", "T5C005", "T5C055", "5C05", "TT5C05",
      "T5C05A", "T5C05 T5C06", "T5C05,T5C06", "T5C--05", "T5C0-5", "TOA10", "T5CO5",
      "T5C0S", "G1A01", "E1A01", "2026-02-19", "02/19/2026", "T5C05?", "#T5C05",
      "<b>T5C05</b>", "constructor", "__proto__", "Т5C05", "T5C０5", "x".repeat(10_000),
      `T${" ".repeat(10_000)}x`,
    ]) {
      expect(lookUpHamQuestion(input)).toEqual({ kind: "invalid" });
    }
  });
});

/**
 * Which chapter of the 2026-2030 Technician paperback explains each pool question.
 * Pool group -> [last question number in the range, chapter]. Numbers start at 01.
 */
export const hamQuestionGroups: Readonly<
  Record<string, readonly (readonly [last: number, chapter: number])[]>
> = {
  T0A: [[12, 16]],
  T0B: [[11, 16]],
  T0C: [[13, 16]],
  T1A: [[11, 3]],
  T1B: [[12, 2]],
  T1C: [[11, 3]],
  T1D: [[12, 4]],
  T1E: [[11, 4]],
  T1F: [[11, 5]],
  T2A: [[11, 6]],
  T2B: [[14, 6]],
  T2C: [[12, 8]],
  T3A: [[12, 15]],
  T3B: [[12, 1]],
  T3C: [[11, 15]],
  T4A: [[12, 7]],
  T4B: [[11, 7]],
  T5A: [[11, 9]],
  T5B: [[8, 1], [11, 9], [13, 1]],
  T5C: [[4, 10], [5, 9], [7, 1], [12, 9]],
  T5D: [[14, 9]],
  T6A: [[11, 10]],
  T6B: [[12, 10]],
  T6C: [[12, 10]],
  T6D: [[11, 10]],
  T7A: [[11, 11]],
  T7B: [[11, 11]],
  T7C: [[11, 14]],
  T7D: [[11, 11]],
  T8A: [[12, 12]],
  T8B: [[12, 13]],
  T8C: [[11, 13]],
  T8D: [[12, 12]],
  T9A: [[11, 14]],
  T9B: [[12, 14]],
};

export type QuestionLookup =
  | { kind: "found"; id: string; chapter: number }
  | { kind: "unknown"; id: string }
  | { kind: "invalid" };

// One full ID. Spaces, or one hyphen, dot, slash or underscore, may separate its parts.
const gap = String.raw`\s*[-\u2010-\u2015./_]?\s*`;
const questionId = new RegExp(
  String.raw`^\s*(T)${gap}(\d)${gap}([A-Z])${gap}(\d{2})\s*$`,
  "i",
);

export function lookUpHamQuestion(input: string): QuestionLookup {
  const match = questionId.exec(input);
  if (!match) return { kind: "invalid" };

  const [, prefix, subelement, letter, digits] = match;
  const group = `${prefix}${subelement}${letter}`.toUpperCase();
  const id = `${group}${digits}`;
  const number = Number(digits);
  const ranges = Object.hasOwn(hamQuestionGroups, group)
    ? hamQuestionGroups[group]
    : [];
  const range = number > 0 ? ranges.find(([last]) => number <= last) : undefined;

  return range ? { kind: "found", id, chapter: range[1] } : { kind: "unknown", id };
}

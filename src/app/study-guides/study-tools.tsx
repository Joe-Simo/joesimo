"use client";

import { useState } from "react";

import { studyGuides, type StudyGuide } from "@/lib/study-guides";

import { QuestionLookupForm } from "./question-lookup";
import { StudyPlanner } from "./study-planner";

/** Chapters marked for review, kept separately for each guide. */
export type RevisitMarks = Partial<Record<StudyGuide["id"], number[]>>;

const ham = studyGuides.find((guide) => guide.id === "ham")!;

/** The lookup can mark a ham chapter in the planner; nothing else is shared. */
export function StudyTools() {
  const [revisit, setRevisit] = useState<RevisitMarks>({});

  return (
    <>
      <QuestionLookupForm
        bookTitle={ham.title}
        marked={revisit.ham ?? []}
        onMark={(chapter) =>
          setRevisit((current) => {
            const marks = current.ham ?? [];
            return marks.includes(chapter)
              ? current
              : { ...current, ham: [...marks, chapter] };
          })
        }
      />

      <StudyPlanner revisit={revisit} setRevisit={setRevisit} />
    </>
  );
}

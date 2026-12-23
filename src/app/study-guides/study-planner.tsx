"use client";

import { Fragment, useState, useSyncExternalStore } from "react";

import { useSiteLanguage } from "@/components/site/use-site-language";
import {
  buildStudyPlan,
  studyGuides,
  type ExamPart,
  type StudyGuide,
  type StudyTask,
} from "@/lib/study-guides";

import type { RevisitMarks } from "./study-tools";

const sessionPresets = [
  { sessions: 5, en: "1 week (5 sessions)", es: "1 semana (5 sesiones)" },
  { sessions: 10, en: "2 weeks (10 sessions)", es: "2 semanas (10 sesiones)" },
  { sessions: 20, en: "4 weeks (20 sessions)", es: "4 semanas (20 sesiones)" },
] as const;

const examParts = [
  { value: "type1", label: "Type I" },
  { value: "type2", label: "Type II" },
  { value: "type3", label: "Type III" },
] as const;

const subscribeNever = () => () => {};

export function StudyPlanner({
  revisit,
  setRevisit,
}: {
  revisit: RevisitMarks;
  setRevisit: (marks: RevisitMarks) => void;
}) {
  const es = useSiteLanguage() === "es";
  const t = (en: string, spanish: string) => (es ? spanish : en);
  // Controls stay disabled until scripts run, so they never look usable without them.
  const ready = useSyncExternalStore(
    subscribeNever,
    () => true,
    () => false,
  );
  const [guideId, setGuideId] = useState<StudyGuide["id"]>("ham");
  const [sessions, setSessions] = useState(10);
  const [parts, setParts] = useState<readonly ExamPart[]>([
    "type1",
    "type2",
    "type3",
  ]);
  const guide = studyGuides.find((item) => item.id === guideId)!;
  const marked = revisit[guide.id] ?? [];
  const plan = buildStudyPlan({
    guide,
    sessions,
    parts: ["core", ...parts],
    revisit: marked,
  });

  /** The chapter names are English in both languages, like the book. */
  const withName = (text: string, chapter: number) => {
    const name = guide.chapterNames?.[chapter - 1];
    return name ? (
      <>
        {text}: <span lang="en">{name}</span>
      </>
    ) : (
      text
    );
  };

  const describe = (task: StudyTask) => {
    switch (task.kind) {
      case "pretest":
        return t(
          `Pretest (${guide.pretest} questions)`,
          `Prueba inicial (${guide.pretest} preguntas)`,
        );
      case "chapter":
        return withName(
          t(`Chapter ${task.chapter}`, `Capítulo ${task.chapter}`),
          task.chapter,
        );
      case "mixed":
        return t(
          `Mixed problems from all chapters (${guide.mixedProblems})`,
          `Problemas mixtos de todos los capítulos (${guide.mixedProblems})`,
        );
      case "exam": {
        const name = guide.practiceName ?? {
          en: "Practice exam",
          es: "Examen de práctica",
        };
        return t(
          `${name.en} ${task.label} (${guide.questionsPerExam} questions)`,
          `${name.es} ${task.label} (${guide.questionsPerExam} preguntas)`,
        );
      }
      case "revisit":
        return withName(
          t(`Revisit chapter ${task.chapter}`, `Repasar el capítulo ${task.chapter}`),
          task.chapter,
        );
      default:
        return t(
          "Review the questions you missed",
          "Repasa las preguntas que fallaste",
        );
    }
  };

  return (
    <section
      aria-labelledby="planner-title"
      className="study-planner"
      id="planner"
    >
      <div className="study-planner-intro">
        <h2 id="planner-title">{t("Study planner", "Plan de estudio")}</h2>
        <p>
          {t(
            "Pick a guide and how many sessions you have. Nothing you choose is saved or sent.",
            "Elige una guía y cuántas sesiones tienes. Nada de lo que elijas se guarda ni se envía.",
          )}
        </p>
        <noscript>
          <p>
            The planner needs JavaScript to change. A two-week ham radio sample
            plan is shown below.
          </p>
        </noscript>
      </div>

      <form
        className="study-controls"
        onSubmit={(event) => event.preventDefault()}
      >
        <fieldset disabled={!ready}>
          <legend>{t("Guide", "Guía")}</legend>
          {studyGuides.map((item) => (
            <label key={item.id}>
              <input
                checked={item.id === guideId}
                name="guide"
                onChange={() => setGuideId(item.id)}
                type="radio"
              />
              <span lang="en">{item.title}</span>
            </label>
          ))}
        </fieldset>

        <fieldset disabled={!ready}>
          <legend>{t("Time", "Tiempo")}</legend>
          {sessionPresets.map((preset) => (
            <label key={preset.sessions}>
              <input
                checked={sessions === preset.sessions}
                name="preset"
                onChange={() => setSessions(preset.sessions)}
                type="radio"
              />
              <span>{t(preset.en, preset.es)}</span>
            </label>
          ))}
          <label className="study-sessions">
            <span>{t("Sessions left", "Sesiones que quedan")}</span>
            <select
              onChange={(event) => setSessions(Number(event.target.value))}
              value={sessions}
            >
              {Array.from({ length: 30 }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </label>
        </fieldset>

        {guide.id === "epa" ? (
          <fieldset disabled={!ready}>
            <legend>
              {t(
                "Practice exams to include (Core is always in)",
                "Exámenes de práctica a incluir (Core siempre está)",
              )}
            </legend>
            {examParts.map((part) => (
              <label key={part.value}>
                <input
                  checked={parts.includes(part.value)}
                  onChange={(event) =>
                    setParts(
                      event.target.checked
                        ? [...parts, part.value]
                        : parts.filter((value) => value !== part.value),
                    )
                  }
                  type="checkbox"
                />
                <span lang="en">{part.label}</span>
              </label>
            ))}
          </fieldset>
        ) : null}

        <fieldset
          className={
            guide.chapterNames ? "study-chapters study-chapters-named" : "study-chapters"
          }
          disabled={!ready}
        >
          <legend>
            {t(
              "Weak spots: mark chapters to revisit",
              "Puntos débiles: marca capítulos para repasar",
            )}
          </legend>
          {Array.from({ length: guide.chapters }, (_, i) => ({
            n: i + 1,
            // The visible text is part of the spoken name.
            shown: guide.chapterNames ? `${i + 1}. ${guide.chapterNames[i]}` : `${i + 1}`,
          })).map(({ n, shown }) => (
            <label key={`${guide.id}-${n}`}>
              <input
                aria-label={t(`Revisit chapter ${shown}`, `Repasar el capítulo ${shown}`)}
                checked={marked.includes(n)}
                onChange={(event) =>
                  setRevisit({
                    ...revisit,
                    [guide.id]: event.target.checked
                      ? [...marked, n]
                      : marked.filter((value) => value !== n),
                  })
                }
                type="checkbox"
              />
              <span aria-hidden>{shown}</span>
            </label>
          ))}
        </fieldset>
      </form>

      <div className="study-plan">
        <h3>{t("Your plan", "Tu plan")}</h3>
        <p className="study-plan-book" lang="en">
          {guide.title}
        </p>
        <p aria-live="polite">
          {t(
            `${plan.length} sessions, ${guide.chapters} chapters, ${marked.length} marked to revisit.`,
            `${plan.length} sesiones, ${guide.chapters} capítulos, ${marked.length} marcados para repasar.`,
          )}
        </p>
        {guide.planNote ? (
          <p className="study-notice study-plan-note">
            {t(guide.planNote.en, guide.planNote.es)}
          </p>
        ) : null}
        <ol>
          {plan.map((session, i) => (
            <li key={i}>
              <strong>{t(`Session ${i + 1}`, `Sesión ${i + 1}`)}</strong>
              <span>
                {session.map((task, k) => (
                  <Fragment key={k}>
                    {k ? " · " : null}
                    {describe(task)}
                  </Fragment>
                ))}
              </span>
              {session.some((task) =>
                ["exam", "pretest", "mixed"].includes(task.kind),
              ) ? (
                <span className="study-plan-record">
                  {t("Score or missed topic:", "Puntaje o tema fallado:")}
                </span>
              ) : null}
            </li>
          ))}
        </ol>
        <div className="study-plan-actions">
          <button
            disabled={!ready}
            onClick={() => window.print()}
            type="button"
          >
            {t("Print this plan", "Imprimir este plan")}
          </button>
          <a
            aria-describedby={guide.notice ? `${guide.id}-notice` : undefined}
            className="study-source study-plan-paperback"
            href={guide.amazonHref}
          >
            {t(guide.paperback.en, guide.paperback.es)}
            <span className="sr-only">: {guide.title}</span>
          </a>
        </div>
      </div>
    </section>
  );
}

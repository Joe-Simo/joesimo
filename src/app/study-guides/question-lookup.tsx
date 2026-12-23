"use client";

import { useRef, useState, useSyncExternalStore } from "react";

import { useSiteLanguage } from "@/components/site/use-site-language";
import { lookUpHamQuestion, type QuestionLookup } from "@/lib/ham-question-index";

const subscribeNever = () => () => {};

/** Finds the paperback chapter for one question ID. Runs entirely on the page. */
export function QuestionLookupForm({
  bookTitle,
  marked,
  onMark,
}: {
  bookTitle: string;
  marked: readonly number[];
  onMark: (chapter: number) => void;
}) {
  const es = useSiteLanguage() === "es";
  const t = (en: string, spanish: string) => (es ? spanish : en);
  // Disabled until scripts run, so it never looks usable without them.
  const ready = useSyncExternalStore(
    subscribeNever,
    () => true,
    () => false,
  );
  const input = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState("");
  const [result, setResult] = useState<QuestionLookup | null>(null);
  const chapter = result?.kind === "found" ? result.chapter : null;
  const isMarked = chapter !== null && marked.includes(chapter);
  const failed = result !== null && result.kind !== "found";

  const message = () => {
    switch (result?.kind) {
      case "found":
        return (
          <>
            <strong>
              {t(
                `${result.id}: Chapter ${result.chapter}`,
                `${result.id}: Capítulo ${result.chapter}`,
              )}
            </strong>{" "}
            <span>
              {t(
                "For the exact page, see the printed question index, pages ",
                "Para la página exacta, consulta el índice de preguntas impreso, páginas ",
              )}
              <span className="whitespace-nowrap">230–239.</span>
            </span>
          </>
        );
      case "unknown":
        return t(
          `${result.id} is not in the 2026-2030 Technician pool. Check the ID and try again.`,
          `${result.id} no está en el banco Technician 2026-2030. Revisa el ID e inténtalo de nuevo.`,
        );
      case "invalid":
        return t(
          "Enter one full ID: T, a number, a letter and two digits, like T1A05.",
          "Escribe un solo ID completo: T, un número, una letra y dos dígitos, como T1A05.",
        );
      default:
        return null;
    }
  };

  return (
    <section aria-labelledby="lookup-title" className="study-lookup" id="lookup">
      <div>
        <h2 id="lookup-title">
          {t("Find a ham radio chapter", "Busca el capítulo")}
        </h2>
        <p className="study-meta">
          {t("For the paperback ", "Para el libro en rústica ")}
          <span lang="en">{bookTitle}</span>
        </p>
      </div>
      <form
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          setResult(lookUpHamQuestion(value));
          // Enter keeps the cursor here, ready for the next ID.
          if (document.activeElement === input.current) input.current?.select();
        }}
      >
        <label htmlFor="lookup-id">{t("Question ID", "ID de la pregunta")}</label>
        <div className="study-lookup-row">
          <input
            aria-describedby={
              failed ? "lookup-hint lookup-result" : "lookup-hint"
            }
            aria-invalid={failed || undefined}
            autoCapitalize="characters"
            autoComplete="off"
            autoCorrect="off"
            disabled={!ready}
            enterKeyHint="search"
            id="lookup-id"
            onChange={(event) => {
              setValue(event.target.value);
              if (failed) setResult(null);
            }}
            onFocus={(event) => event.target.select()}
            ref={input}
            spellCheck={false}
            type="text"
            value={value}
          />
          <button disabled={!ready} type="submit">
            {t("Find chapter", "Buscar capítulo")}
          </button>
        </div>
        <p className="study-meta" id="lookup-hint">
          {t("For example, T1A05", "Por ejemplo, T1A05")}
        </p>
        <p className="study-lookup-result" id="lookup-result" role="status">
          {message()}
        </p>
        {chapter !== null ? (
          <div className="study-lookup-next">
            {/* Stays focusable once marked, so keyboard users keep their place. */}
            <button
              aria-disabled={isMarked || undefined}
              className="study-lookup-mark"
              onClick={() => {
                if (!isMarked) onMark(chapter);
              }}
              type="button"
            >
              {isMarked
                ? t(
                    `Chapter ${chapter} marked for review`,
                    `Capítulo ${chapter} marcado para repasar`,
                  )
                : t(
                    `Mark chapter ${chapter} for review`,
                    `Marcar el capítulo ${chapter} para repasar`,
                  )}
            </button>
            <p className="study-meta" role="status">
              {isMarked
                ? t(
                    "Added to the ham plan in the study planner below.",
                    "Añadido a tu plan de radio, más abajo.",
                  )
                : null}
            </p>
          </div>
        ) : null}
        <noscript>
          <p>This lookup needs JavaScript. The book links above work without it.</p>
        </noscript>
      </form>
    </section>
  );
}

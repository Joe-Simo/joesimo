import type { Metadata } from "next";

import { LocalizedText as T } from "@/components/site/localized-text";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { socialChannels } from "@/lib/site-data";
import { studyGuides } from "@/lib/study-guides";

import { StudyTools } from "./study-tools";

const title = "Technician ham and EPA 608 study guides, printable planner";
const description =
  "Technician ham radio and EPA 608 exam study: a free printable study planner and two independent English paperback guides by Joe Simo.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/study-guides" },
  openGraph: {
    title,
    description,
    url: "/study-guides",
    siteName: "joesimo.com",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@joesimo",
    title,
    description,
    images: ["/twitter-image"],
  },
};

export default function StudyGuidesPage() {
  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:border focus:border-border focus:bg-background focus:px-4 focus:py-3"
      >
        <T en="Skip to content" es="Saltar al contenido" />
      </a>

      <SiteHeader homeHref="/" sectionPrefix="/" />

      <main id="main-content" tabIndex={-1} className="study-page">
        <div className="site-page-shell study-shell">
          <header className="study-heading">
            <h1>
              <T en="Study guides" es="Guías de estudio" />
            </h1>
            <p>
              <T
                en="Plan your Technician ham radio or EPA 608 exam study and print the plan. It follows two independent guides written in English by Joe Simo."
                es="Planifica tu estudio para el examen Technician de radioaficionado o el EPA 608 e imprime el plan. Sigue dos guías independientes escritas en inglés por Joe Simo."
              />
            </p>
          </header>

          <div className="study-books">
            {studyGuides.map((guide) => (
              <article id={guide.id} key={guide.id}>
                <h2 lang="en">{guide.title}</h2>
                <p>
                  <T en={guide.summary.en} es={guide.summary.es} />
                </p>
                <p className="study-meta">
                  <T en="Paperback in English" es="Libro en rústica en inglés" />
                  {" · ISBN "}
                  {guide.isbn}
                </p>
                {guide.edition ? (
                  <p className="study-edition">
                    <T en={guide.edition.en} es={guide.edition.es} />
                  </p>
                ) : null}
                {guide.id === "ham" ? (
                  <a className="study-source study-lookup-link" href="#lookup">
                    <T
                      en="Missed a question? Find its chapter"
                      es="¿Fallaste una pregunta? Busca su capítulo"
                    />
                  </a>
                ) : null}
                {guide.notice ? (
                  <p className="study-notice" id={`${guide.id}-notice`}>
                    <T en={guide.notice.en} es={guide.notice.es} />
                  </p>
                ) : null}
                <div className="study-actions">
                  <a
                    aria-describedby={
                      guide.notice ? `${guide.id}-notice` : undefined
                    }
                    className="study-buy"
                    href={guide.amazonHref}
                  >
                    <T en={guide.paperback.en} es={guide.paperback.es} />
                    <span className="sr-only">: {guide.title}</span>
                  </a>
                  <a className="study-source" href={guide.topics.href}>
                    <T en={guide.topics.en} es={guide.topics.es} />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <StudyTools />
        </div>
      </main>

      <SiteFooter homeHref="/" socialChannels={socialChannels} />
    </div>
  );
}

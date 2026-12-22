import type { Metadata } from "next";

import { LocalizedText as T } from "@/components/site/localized-text";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { socialChannels } from "@/lib/site-data";
import { studyGuides } from "@/lib/study-guides";

import { StudyPlanner } from "./study-planner";

const title = "Ham Technician and EPA 608 study guides and planner";
const description =
  "Two independent English study guides by Joe Simo, with a free printable study planner for the Technician ham radio and EPA 608 paperbacks.";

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
                en="Two independent study guides written in English by Joe Simo, plus a planner to split either one into study sessions."
                es="Dos guías de estudio independientes, escritas en inglés por Joe Simo, y un planificador para dividir cualquiera de ellas en sesiones."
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
                <a className="study-buy" href={guide.amazonHref}>
                  <T
                    en="View paperback on Amazon"
                    es="Ver el libro en Amazon"
                  />
                  <span className="sr-only">: {guide.title}</span>
                </a>
                <p>
                  <a className="study-source" href={guide.topics.href}>
                    <T en={guide.topics.en} es={guide.topics.es} />
                  </a>
                </p>
              </article>
            ))}
          </div>

          <StudyPlanner />
        </div>
      </main>

      <SiteFooter homeHref="/" socialChannels={socialChannels} />
    </div>
  );
}

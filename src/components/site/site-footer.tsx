"use client";

import { LocalizedText } from "@/components/site/localized-text";
import { SiteIcon } from "@/components/site/site-icons";
import type { SocialChannel } from "@/lib/site-data";

const studyGuidesHref = "/study-guides";

export function SiteFooter({
  homeHref = "#joe",
  socialChannels = [],
}: {
  homeHref?: string;
  sectionPrefix?: string;
  socialChannels?: readonly SocialChannel[];
}) {
  return (
    <footer
      id="contact"
      aria-label="Contact links"
      className="site-footer-shell"
    >
      <div className="site-footer-links">
        <a
          href={homeHref}
          className="site-footer-home"
        >
          Joe Simo
        </a>
        <a
          href={studyGuidesHref}
          className="site-footer-home"
        >
          <LocalizedText
            en="Study guides"
            es="Guías de estudio"
          />
        </a>
      </div>
      <p className="site-footer-note">
        <LocalizedText
          en="Available for "
          es="Disponible para "
        />
        <a
          href="https://www.upwork.com/services/product/2111907589295199878"
          rel="noopener noreferrer"
          target="_blank"
        >
          <LocalizedText
            en="Next.js launch-readiness audits"
            es="auditorías de preparación para el lanzamiento con Next.js"
          />
          <span className="sr-only">
            <LocalizedText
              en=", opens in a new tab"
              es=", abre en una pestaña nueva"
            />
          </span>
        </a>
        <LocalizedText
          en=" on Upwork"
          es=" en Upwork"
        />
      </p>
      {socialChannels.length ? (
        <nav
          aria-label="Social links"
          className="site-footer-social"
        >
          {socialChannels.map((channel) => (
            <a
              href={channel.href}
              key={channel.label}
              rel="noopener noreferrer"
              target="_blank"
            >
              <SiteIcon
                aria-hidden
                iconKey={channel.iconKey}
              />
              <span className="sr-only">
                <LocalizedText
                  en={`${channel.label} ${channel.handle}, opens in a new tab`}
                  es={`${channel.label} ${channel.handle}, abre en una pestaña nueva`}
                />
              </span>
            </a>
          ))}
        </nav>
      ) : null}
    </footer>
  );
}

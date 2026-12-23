import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Boxes, ServerCog, ShieldCheck, Workflow } from "lucide-react";
import {
  siComptia,
  siDatto,
  siSemrush,
  siVercel,
  type SimpleIcon,
} from "simple-icons";

import { HashFocus } from "@/components/site/hash-focus";
import {
  LocalizedText as T,
  navLabelEs,
} from "@/components/site/localized-text";
import {
  PortfolioRuntime,
  type ProjectTranslationMap,
} from "@/components/site/portfolio-runtime";
import { HeroNameParticles } from "@/components/site/hero-name-particles";
import { SiteIcon } from "@/components/site/site-icons";
import {
  affiliateDisclosure,
  credentialIssuers,
  credentialGroups,
  blogPosts,
  finishedPrivateProductSlugs,
  hubStores,
  iphoneApps,
  nordVpnAffiliateLink,
  standaloneLiveProducts,
  isHomepageProject,
  latestBlogPost,
  portfolioSections,
  type CommunityArtifact,
  type BlogPost,
  type CredentialIssuerLogo,
  type GithubRepository,
  type JoeProfile,
  type LearningCredential,
  type ProudRole,
  type PublicEvidenceAsset,
  type PublicProjectCaseStudy,
  type PortfolioSection,
  type SiteAction,
  type StandaloneProduct,
} from "@/lib/site-data";
import { studyGuides } from "@/lib/study-guides";

type JoeHomeAppProps = {
  communityHighlights: CommunityArtifact[];
  githubRepositories: GithubRepository[];
  joeProfile: JoeProfile;
  learningCredentials: LearningCredential[];
  projects: PublicProjectCaseStudy[];
  proudRoles: ProudRole[];
};

function ExternalCue({ show }: { show?: boolean }) {
  return show ? (
    <span className="sr-only">
      <T en="opens in a new tab" es="abre en una pestaña nueva" />
    </span>
  ) : null;
}

function isImageAsset(asset: PublicEvidenceAsset | undefined) {
  return Boolean(asset && !asset.media.src.endsWith(".webm"));
}

function getPreferredImageAsset(project: PublicProjectCaseStudy) {
  const requestedIds = project.homepageFeature?.mediaAssetIds ?? [];
  const requestedAssets = requestedIds
    .map((assetId) => project.assets.find((asset) => asset.id === assetId))
    .filter((asset): asset is PublicEvidenceAsset => isImageAsset(asset));

  return requestedAssets[0] ?? project.assets.find((asset) => isImageAsset(asset));
}

function orderedProjects(projects: readonly PublicProjectCaseStudy[]) {
  const tierOrder = {
    featured: 0,
    case: 1,
    supporting: 2,
    specimen: 3,
  } satisfies Record<PublicProjectCaseStudy["tier"], number>;

  return [...projects]
    .filter(isHomepageProject)
    .filter((project) => Boolean(getPreferredImageAsset(project)))
    .sort((left, right) => {
      const tierDelta = tierOrder[left.tier] - tierOrder[right.tier];
      const rankDelta =
        (left.homepageFeature?.rank ?? Number.POSITIVE_INFINITY) -
        (right.homepageFeature?.rank ?? Number.POSITIVE_INFINITY);
      const dateOrder = right.started.sortKey.localeCompare(left.started.sortKey);

      return tierDelta || rankDelta || dateOrder || left.title.localeCompare(right.title);
    });
}

function portfolioSection(id: PortfolioSection["id"]) {
  const section = portfolioSections.find((item) => item.id === id);

  if (!section) {
    throw new Error(`Missing public section: ${id}`);
  }

  return section;
}

function SectionLabel({ section }: { section: PortfolioSection }) {
  return (
    <p className="joe-section-label">
      <T en={section.label} es={navLabelEs(section.label)} />
    </p>
  );
}

const simpleCredentialIssuerIcons: Partial<
  Record<CredentialIssuerLogo["mark"], SimpleIcon>
> = {
  comptia: siComptia,
  datto: siDatto,
  semrush: siSemrush,
  vercel: siVercel,
};

function credentialIssuerForCredential(credential: LearningCredential) {
  return credentialIssuers.find((issuer) =>
    issuer.issuerNames.includes(credential.issuer),
  );
}

function CompanyLogoFallback({ issuer }: { issuer: CredentialIssuerLogo }) {
  const simpleIcon = simpleCredentialIssuerIcons[issuer.mark];

  if (simpleIcon) {
    return (
      <svg
        aria-hidden="true"
        className="joe-certification-mark-image joe-certification-company-logo"
        data-mark={issuer.mark}
        focusable="false"
        style={{ color: `#${simpleIcon.hex}` }}
        viewBox="0 0 24 24"
      >
        <path d={simpleIcon.path} fill="currentColor" />
      </svg>
    );
  }

  if (issuer.mark === "microsoft") {
    return (
      <svg
        aria-hidden="true"
        className="joe-certification-mark-image joe-certification-company-logo"
        data-mark={issuer.mark}
        focusable="false"
        viewBox="0 0 24 24"
      >
        <rect fill="#f25022" height="9.8" width="9.8" x="1.2" y="1.2" />
        <rect fill="#7fba00" height="9.8" width="9.8" x="13" y="1.2" />
        <rect fill="#00a4ef" height="9.8" width="9.8" x="1.2" y="13" />
        <rect fill="#ffb900" height="9.8" width="9.8" x="13" y="13" />
      </svg>
    );
  }

  if (issuer.mark === "linkedin") {
    return (
      <svg
        aria-hidden="true"
        className="joe-certification-mark-image joe-certification-company-logo"
        data-mark={issuer.mark}
        focusable="false"
        viewBox="0 0 24 24"
      >
        <path
          d="M20.45 20.45h-3.56v-5.58c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.68H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.32 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.1 20.45H3.54V9H7.1v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0Z"
          fill="#0a66c2"
        />
      </svg>
    );
  }

  if (issuer.mark === "faa") {
    return (
      <svg
        aria-hidden="true"
        className="joe-certification-mark-image joe-certification-company-logo"
        data-mark={issuer.mark}
        focusable="false"
        viewBox="0 0 96 64"
      >
        <path
          d="M48 4c14.9 0 27 12.1 27 27S62.9 58 48 58 21 45.9 21 31 33.1 4 48 4Z"
          fill="#1f4e8c"
        />
        <path
          d="M17 33c14.8-2 27.8-7.1 39-15.3-5.1 10.2-12.8 17.4-23.1 21.5 16.4-.3 31.8-3.7 46.1-10.3-10.5 9.1-22.4 15.2-35.8 18.3C31 50 19.6 45.3 9 33.2c2.7.3 5.4.2 8-.2Z"
          fill="#ffffff"
        />
      </svg>
    );
  }

  if (issuer.mark === "unitrends") {
    return (
      <svg
        aria-hidden="true"
        className="joe-certification-mark-image joe-certification-company-logo"
        data-mark={issuer.mark}
        focusable="false"
        viewBox="0 0 64 64"
      >
        <rect fill="#f47721" height="14" rx="2" width="14" x="8" y="25" />
        <rect fill="#f47721" height="14" rx="2" width="14" x="25" y="12" />
        <rect fill="#f47721" height="14" rx="2" width="14" x="25" y="38" />
        <rect fill="#f47721" height="14" rx="2" width="14" x="42" y="25" />
      </svg>
    );
  }

  if (issuer.mark === "barracuda") {
    return (
      <svg
        aria-hidden="true"
        className="joe-certification-mark-image joe-certification-company-logo"
        data-mark={issuer.mark}
        focusable="false"
        viewBox="0 0 88 88"
      >
        <path
          d="M14 58h35c15 0 25-9 25-22 0-12-10-21-25-21H14v15h33c5 0 8 3 8 7s-3 7-8 7H14Z"
          fill="#0072ce"
        />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      className="joe-certification-mark-image joe-certification-company-logo"
      data-mark={issuer.mark}
      focusable="false"
      viewBox="0 0 24 24"
    >
      <circle cx="12" cy="12" fill="currentColor" r="10" />
    </svg>
  );
}

const projectTranslations: ProjectTranslationMap = {
  "love-presentation": {
    es: {
      role: "Construí la app de presentaciones con Next.js",
      status: "Código abierto",
      summary: "Una app pequeña para enlaces privados de presentaciones.",
      evidence: [
        "Sitio activo en lovepresentation.com",
        "Repositorio público MIT en GitHub",
        "Flujo ligero de presentación animada",
        "Sin cuentas, subidas ni base de datos en el flujo público",
      ],
    },
  },
  garden0: {
    es: {
      role: "Construí pantallas en Unity y la landing web",
      status: "Prototipo de juego",
      summary:
        "Un proyecto de juego con Unity, controles móviles, revisiones de entrega y landing web.",
      evidence: [
        "Captura del menú en Unity",
        "Captura de la landing page",
        "Captura de preview en navegador",
        "Registro de progreso con lint, build, export de iOS y revisiones móviles",
      ],
    },
  },
  astrosimo: {
    es: {
      role: "Construí pantallas de planificación y guía para iOS",
      status: "App iOS",
      summary:
        "Una app de observación del cielo con planificación nocturna, captura verificada y guía en vivo.",
      evidence: [
        "Sitio oficial en astrosimo.com",
        "Flujo de captura verificada",
        "Pantalla de planificación nocturna",
        "Pantalla de guía del cielo en vivo",
      ],
    },
  },
  chesslm: {
    es: {
      role: "Producto de entrenamiento de ajedrez",
      status: "Producto de entrenamiento",
      summary:
        "Un producto de entrenamiento de ajedrez hecho como app web en Next.js, con espacio de entrenamiento y tablero 3D.",
      evidence: [
        "Sitio oficial en chesslm.com",
        "App web/backend en Next.js y espacio clásico de entrenamiento",
        "Tablero 3D en WebGL",
        "Límite de API de producción primero en servidor",
        "Soporte para ajedrez clásico y Chess960",
      ],
    },
  },
  sim0: {
    es: {
      role: "Diseñé y construí la interfaz del producto",
      status: "Producto activo",
      summary:
        "Un espacio de trabajo en navegador para previsualizar, editar y revisar una app.",
      evidence: [
        "Importación y preview de una app en navegador",
        "Edición visual conectada a cambios de código",
        "Sitio público en sim0.com",
      ],
    },
  },
  "next-flights": {
    es: {
      role: "Aplicación de seguimiento de vuelos",
      status: "App de vuelos",
      summary:
        "Una app de seguimiento de vuelos con búsqueda, mapas, contenido desde CMS y estructura tipada.",
      evidence: [
        "README con tracking en tiempo real, búsqueda, mapas y CMS",
        "Arte de producto propio",
        "Estructura tipada de aplicación Next.js",
      ],
    },
  },
};

function roleTitleEs(title: string) {
  const translations: Record<string, string> = {
    "Disaster Recovery Engineer": "Ingeniero de recuperación ante desastres",
    "IT Systems Administrator": "Administrador de sistemas IT",
    "System Administrator": "Administrador de sistemas",
  };

  return translations[title] ?? title;
}

function HeroSection({
  joeProfile,
}: {
  joeProfile: JoeProfile;
}) {
  return (
    <section
      aria-labelledby="joe-title"
      className="joe-hero"
      data-section-id="joe"
      id="joe"
    >
      <div className="site-shell">
        <Link className="joe-hero-news" href={latestBlogPost.href}>
          <span className="joe-hero-news-label">
            <T en="Latest blog" es="Blog reciente" />
          </span>
          <span className="joe-hero-news-copy">
            <T
              en={latestBlogPost.title}
              es="Cuando encontre un bug de billing en v0"
            />
          </span>
          <ArrowRight aria-hidden className="joe-hero-news-icon" />
        </Link>
        <div className="joe-hero-stage" data-joe-reveal>
          <div className="joe-signature-stage">
            <div className="joe-identity-core">
              <div className="joe-hero-title-group">
                <HeroNameParticles id="joe-title" text="Joe Simo" />
                <p className="joe-hero-subhead">
                  <T en={joeProfile.headline} es="Diseñador/desarrollador, FL." />
                </p>
              </div>
              <p className="joe-hero-stack">
                React / Next.js / TypeScript / JavaScript / Tailwind CSS / shadcn/ui / Three.js / Motion
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function isPublicGithubRepository(
  repository: GithubRepository,
): repository is GithubRepository & { href: string } {
  return (
    repository.kind !== "Profile" &&
    repository.visibility === "public" &&
    Boolean(repository.href)
  );
}

function primaryProductLink(project: PublicProjectCaseStudy) {
  return project.links.find((link) => link.kind === "primary" && link.external);
}

function domainLabel(href: string) {
  try {
    return new URL(href).hostname.replace(/^www\./, "");
  } catch {
    return href;
  }
}

function actionTitle(label: string) {
  return label.replace(/^Open\s+/, "");
}

function orderedFinishedProducts(projects: readonly PublicProjectCaseStudy[]) {
  const projectsBySlug = new Map(projects.map((project) => [project.slug, project]));

  return finishedPrivateProductSlugs
    .map((slug) => projectsBySlug.get(slug))
    .filter((project): project is PublicProjectCaseStudy => Boolean(project));
}

function hasPublicRepository(
  post: BlogPost,
): post is BlogPost & { repository: NonNullable<BlogPost["repository"]> } {
  return Boolean(post.repository);
}

function GitHubSection({
  projects,
  repositories,
}: {
  projects: readonly PublicProjectCaseStudy[];
  repositories: readonly GithubRepository[];
}) {
  const section = portfolioSection("work");
  const publicRepositories = repositories.filter(isPublicGithubRepository);
  const liveProducts = orderedFinishedProducts(projects);
  const repositoryBuildStories = blogPosts.filter(hasPublicRepository);

  const renderRepositoryCard = (repository: GithubRepository & { href: string }) => (
    <a
      aria-label={`${repository.name} GitHub repository, opens in a new tab`}
      className="joe-github-card"
      data-visibility={repository.visibility}
      href={repository.href}
      key={repository.name}
      rel="noreferrer"
      target="_blank"
    >
      <span className="joe-github-card-mark">
        <SiteIcon aria-hidden iconKey="github" />
      </span>
      <div className="joe-github-card-copy">
        <h3>{repository.name}</h3>
        <p>{repository.description}</p>
        {repository.note ? (
          <p className="joe-github-card-note">{repository.note}</p>
        ) : null}
      </div>
      <span className="joe-github-card-meta">
        {repository.meta.slice(1, 4).join(" / ")}
      </span>
      <ArrowRight aria-hidden className="joe-github-card-icon" />
      <ExternalCue show />
    </a>
  );

  const renderProductCard = ({
    slug,
    link,
    summary,
    summaryEs,
    awwwardsNomination,
  }: Omit<StandaloneProduct, "link"> & { link: SiteAction | undefined }) => {
    if (!link) {
      return null;
    }

    const title = actionTitle(link.label);
    const content = (
      <>
        <span className="joe-product-card-mark">
          <SiteIcon aria-hidden iconKey="appWindow" />
        </span>
        <div className="joe-product-card-copy">
          <h3>
            {awwwardsNomination ? (
              <a
                className="joe-product-title-link"
                href={link.href}
                rel="noreferrer"
                target="_blank"
              >
                {title} <ExternalCue show />
              </a>
            ) : (
              title
            )}
          </h3>
          <p>{summaryEs ? <T en={summary} es={summaryEs} /> : summary}</p>
        </div>
        <span className="joe-product-card-meta">
          {domainLabel(link.href)}
          {awwwardsNomination ? (
            <a
              className="joe-product-nomination"
              href={awwwardsNomination}
              rel="noreferrer"
              target="_blank"
            >
              <span className="sr-only">{title}, </span>
              <T en="Awwwards Nominee" es="Nominado en Awwwards" />{" "}
              <ExternalCue show />
            </a>
          ) : null}
        </span>
        <ArrowRight aria-hidden className="joe-product-card-icon" />
      </>
    );

    if (awwwardsNomination) {
      return (
        <article
          className="joe-product-card"
          data-product-slug={slug}
          id={slug}
          key={slug}
        >
          {content}
        </article>
      );
    }

    return (
      <a
        aria-label={link.ariaLabel ?? `${link.label} in a new tab`}
        className="joe-product-card"
        data-product-slug={slug}
        href={link.href}
        key={slug}
        rel="noreferrer"
        target="_blank"
      >
        {content}
        <ExternalCue show={link.external} />
      </a>
    );
  };

  return (
    <section
      aria-labelledby="work-title"
      className="joe-section joe-github"
      data-section-id="work"
      data-section-trace="product"
      id="work"
    >
      <div className="site-shell">
        <div
          className="joe-section-head joe-section-head-compact"
          data-joe-reveal
        >
          <SectionLabel section={section} />
          <h2 id="work-title" tabIndex={-1}>
            <T en="GitHub projects" es="Proyectos en GitHub" />
          </h2>
        </div>
        <div aria-label="GitHub repositories" className="joe-github-grid">
          {publicRepositories.map((repository) =>
            renderRepositoryCard(repository),
          )}
        </div>
        <div className="joe-product-block">
          <div className="joe-product-block-head joe-product-block-head-compact">
            <p className="joe-section-label">
              <T en="Live products" es="Productos activos" />
            </p>
            <h3 id="work-products-title">
              <T en="Official product links" es="Enlaces oficiales" />
            </h3>
          </div>
          <div
            aria-labelledby="work-products-title"
            className="joe-product-grid"
          >
            {liveProducts.map((project) =>
              renderProductCard({
                slug: project.slug,
                link: primaryProductLink(project),
                summary: project.summary,
              }),
            )}
            {standaloneLiveProducts.map((product) =>
              renderProductCard(product),
            )}
          </div>
        </div>
        <div className="joe-case-study-block">
          <div className="joe-case-study-block-head">
            <p className="joe-section-label">
              <T en="Case studies" es="Casos" />
            </p>
            <h3 id="work-case-studies-title">
              <T en="Proof pages" es="Páginas de prueba" />
            </h3>
          </div>
          <div
            aria-labelledby="work-case-studies-title"
            className="joe-case-study-grid"
          >
            {projects.map((project) => (
              <Link
                className="joe-case-study-link"
                href={`/work/${project.slug}`}
                key={project.slug}
              >
                <span>
                  <strong>{project.title}</strong>
                  <small>{project.role}</small>
                </span>
                <ArrowRight aria-hidden />
              </Link>
            ))}
            {repositoryBuildStories.map((post) => (
              <Link
                className="joe-case-study-link"
                href={post.href}
                key={post.slug}
              >
                <span>
                  <strong>{post.title}</strong>
                  <small>{post.kicker} · public repository</small>
                </span>
                <ArrowRight aria-hidden />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function HubSection() {
  const renderStoreCard = ({
    slug,
    link,
    summary,
    summaryEs,
    previewLink,
  }: StandaloneProduct) => {
    const title = actionTitle(link.label);
    const content = (
      <>
        <span className="joe-product-card-mark">
          <SiteIcon aria-hidden iconKey="appWindow" />
        </span>
        <div className="joe-product-card-copy">
          <h3>
            {previewLink ? (
              <a
                className="joe-product-title-link"
                href={link.href}
                rel="noreferrer"
                target="_blank"
              >
                {title} <ExternalCue show />
              </a>
            ) : (
              title
            )}
          </h3>
          <p>{summaryEs ? <T en={summary} es={summaryEs} /> : summary}</p>
        </div>
        <span className="joe-product-card-meta">
          {domainLabel(link.href)}
          {previewLink ? (
            <a
              className="joe-product-nomination"
              href={previewLink.href}
              rel="noreferrer"
              target="_blank"
            >
              <T en={previewLink.en} es={previewLink.es} />{" "}
              <ExternalCue show />
            </a>
          ) : null}
        </span>
        <ArrowRight aria-hidden className="joe-product-card-icon" />
      </>
    );

    // Two links cannot nest, so a card with a second link is not one big anchor.
    if (previewLink) {
      return (
        <article className="joe-product-card" data-product-slug={slug} key={slug}>
          {content}
        </article>
      );
    }

    return (
      <a
        aria-label={link.ariaLabel ?? `${link.label} in a new tab`}
        className="joe-product-card"
        data-product-slug={slug}
        href={link.href}
        key={slug}
        rel="noreferrer"
        target="_blank"
      >
        {content}
        <ExternalCue show={link.external} />
      </a>
    );
  };

  return (
    <section
      aria-labelledby="hub-title"
      className="joe-section joe-hub"
      data-section-id="hub"
      id="hub"
    >
      <div className="site-shell">
        <div
          className="joe-section-head joe-section-head-compact"
          data-joe-reveal
        >
          <p className="joe-section-label">
            <T en="Hub" es="Centro" />
          </p>
          <h2 id="hub-title" tabIndex={-1}>
            <T
              en="Apps, stores and links"
              es="Apps, tiendas y enlaces"
            />
          </h2>
        </div>
        <div className="joe-product-block">
          <div className="joe-product-block-head joe-product-block-head-compact">
            <p className="joe-section-label">
              <T en="Apps" es="Apps" />
            </p>
            <h3 id="hub-apps-title">
              <T en="My iPhone apps" es="Mis apps para iPhone" />
            </h3>
          </div>
          <div aria-labelledby="hub-apps-title" className="joe-product-grid">
            {iphoneApps.map((product) => renderStoreCard(product))}
          </div>
        </div>
        <div className="joe-product-block">
          <div className="joe-product-block-head joe-product-block-head-compact">
            <p className="joe-section-label">
              <T en="Books" es="Libros" />
            </p>
            <h3 id="hub-books-title">
              <T en="My study guides" es="Mis guías de estudio" />
            </h3>
          </div>
          <div aria-labelledby="hub-books-title" className="joe-product-grid">
            {studyGuides.map((guide) => (
              <a
                className="joe-product-card"
                data-product-slug={`guide-${guide.id}`}
                href={`/study-guides#${guide.id}`}
                key={guide.id}
              >
                <span className="joe-product-card-mark">
                  <SiteIcon aria-hidden iconKey="bookOpen" />
                </span>
                <div className="joe-product-card-copy">
                  <h3 lang="en">{guide.title}</h3>
                  <p>
                    <T
                      en="Independent guide in English, with a free study planner."
                      es="Guía independiente en inglés, con planificador gratis."
                    />
                  </p>
                </div>
                <span className="joe-product-card-meta">
                  <T en="Study guide" es="Guía de estudio" />
                </span>
                <ArrowRight aria-hidden className="joe-product-card-icon" />
              </a>
            ))}
          </div>
        </div>
        <div className="joe-product-block">
          <div className="joe-product-block-head joe-product-block-head-compact">
            <p className="joe-section-label">
              <T en="Stores" es="Tiendas" />
            </p>
            <h3 id="hub-stores-title">
              <T en="Shops I run" es="Tiendas que opero" />
            </h3>
          </div>
          <div aria-labelledby="hub-stores-title" className="joe-product-grid">
            {hubStores.map((product) => renderStoreCard(product))}
          </div>
        </div>
        <div className="joe-product-block">
          <div className="joe-product-block-head joe-product-block-head-compact">
            <p className="joe-section-label">
              <T en="External" es="Externo" />
            </p>
            <h3 id="hub-affiliate-title">
              <T en="Affiliate link" es="Enlace de afiliado" />
            </h3>
          </div>
          <div aria-labelledby="hub-affiliate-title" className="joe-product-grid">
            <article className="joe-vpn-card">
              <div className="joe-vpn-card-copy">
                <h3>NordVPN</h3>
                <p>
                  <T
                    en="Check current VPN plans and prices with the provider."
                    es="Consulta los planes y precios de VPN en el sitio del proveedor."
                  />
                </p>
                <p className="joe-vpn-disclosure" id="nordvpn-disclosure">
                  <T
                    en={affiliateDisclosure}
                    es="Si compras a través de este enlace de afiliado, puedo ganar una comisión."
                  />
                </p>
              </div>
              <a
                aria-describedby="nordvpn-disclosure"
                className="joe-vpn-button"
                href={nordVpnAffiliateLink.href}
                rel="noreferrer sponsored"
                target="_blank"
              >
                <T en="Visit NordVPN" es="Visitar NordVPN" />
                <ArrowRight aria-hidden className="joe-vpn-button-icon" />
                <ExternalCue show />
              </a>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

function SystemsSection({ roles }: { roles: readonly ProudRole[] }) {
  const section = portfolioSection("systems");
  const systemNodes = [
    { label: "Server", icon: ServerCog },
    { label: "Backup", icon: Boxes },
    { label: "Security", icon: ShieldCheck },
    { label: "Workflow", icon: Workflow },
  ] as const;

  return (
    <section
      aria-labelledby="systems-title"
      className="joe-section joe-systems"
      data-section-id="systems"
      data-section-trace="systems"
      id="systems"
    >
      <div className="site-shell">
        <div
          className="joe-section-head joe-section-head-compact"
          data-joe-reveal
        >
          <SectionLabel section={section} />
          <h2 id="systems-title" tabIndex={-1}>
            <T en="Systems that keep moving." es="Sistemas que siguen moviéndose." />
          </h2>
        </div>
        <div className="joe-timeline">
          <article aria-label="Systems capability diagram" className="joe-systems-diagram">
            <div className="joe-diagram-stack" aria-hidden="true">
              <span className="joe-diagram-core">JS</span>
              {systemNodes.map(({ label, icon: Icon }) => (
                <span className="joe-diagram-node" data-node={label} key={label}>
                  <Icon aria-hidden />
                  {label}
                </span>
              ))}
            </div>
            <p>
              <T
                en="Databases, Windows Server, VPN, backups, virtualization, endpoint security, and restores."
                es="Bases de datos, Windows Server, VPN, respaldos, virtualización, seguridad endpoint y restauraciones."
              />
            </p>
          </article>
          {roles.map((role, index) => (
            <article className="joe-system-role-card" key={role.id}>
              <span className="joe-timeline-index">{String(index + 1).padStart(2, "0")}</span>
              <span aria-hidden="true" className="joe-timeline-node" />
              <div>
                <h3>
                  <T en={role.title} es={roleTitleEs(role.title)} />
                </h3>
                <p>{role.organization}</p>
              </div>
              <small>
                <T
                  en={role.detail}
                  es={
                    role.id === "macromedica-system-administrator"
                      ? "Administré bases de datos, infraestructura Windows Server, servicios de directorio, telefonía, acceso VPN, virtualización, cableado e infraestructura principal de oficina."
                      : role.id === "neveroff-disaster-recovery-engineer"
                        ? "Instalé, apoyé y diagnostiqué recuperación ante desastres, alta disponibilidad, continuidad de negocio, virtualización, appliances de respaldo, restauraciones y seguridad."
                        : "Manejé revisiones diarias de infraestructura, salud de servidores, acceso de red, respaldos, seguridad endpoint, actualizaciones programadas, snapshots y soporte a sistemas de manufactura."
                  }
                />
              </small>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CredentialsSection({
  credentials,
}: {
  credentials: readonly LearningCredential[];
}) {
  const section = portfolioSection("credentials");
  const credentialRecordsByLabel = new Map(
    credentials.map((credential) => [
      credential.label,
      {
        credential,
        issuer: credentialIssuerForCredential(credential),
      },
    ]),
  );
  const certificationTiles = credentialGroups.flatMap((group) =>
    group.credentialLabels
      .map((label) => credentialRecordsByLabel.get(label))
      .filter(
        (
          record,
        ): record is {
          credential: LearningCredential;
          issuer: CredentialIssuerLogo | undefined;
        } => Boolean(record),
      )
      .map((record) => ({
        ...record,
        group,
      })),
  );

  return (
    <section
      aria-labelledby="credentials-title"
      className="joe-section joe-credentials"
      data-section-id="credentials"
      data-section-trace="telematics"
      id="credentials"
    >
      <div className="site-shell">
        <div
          className="joe-section-head joe-section-head-compact"
          data-joe-reveal
        >
          <SectionLabel section={section} />
          <h2 id="credentials-title" tabIndex={-1}>
            <T en="Certifications" es="Certificaciones" />
          </h2>
        </div>
        <div aria-label="Certifications" className="joe-certification-grid">
          {certificationTiles.map(({ credential, issuer }) => (
            <article
              aria-label={credential.label}
              className="joe-certification-tile"
              data-artwork={credential.badge ? "certification-badge" : "issuer-logo"}
              key={credential.label}
            >
              <div className="joe-certification-tile-mark">
                {credential.badge ? (
                  <Image
                    alt={credential.badge.alt}
                    className="joe-certification-mark-image joe-certification-badge-image"
                    height={credential.badge.height}
                    sizes="2.75rem"
                    src={credential.badge.src}
                    width={credential.badge.width}
                  />
                ) : issuer ? (
                  <CompanyLogoFallback issuer={issuer} />
                ) : null}
              </div>
              <div className="joe-certification-tile-copy">
                <h3 className="joe-certification-name">{credential.label}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CommunitySection({
  moments,
}: {
  moments: readonly CommunityArtifact[];
}) {
  const featuredMoments = moments.filter(
    (moment) => moment.title === "ThePrimeagen",
  );
  const supportingMoments = moments.filter(
    (moment) => moment.title !== "ThePrimeagen",
  );
  const visibleMoments = [...featuredMoments, ...supportingMoments];

  const renderMoment = (moment: CommunityArtifact) => {
    const photoData = {
      "data-photo-alt": moment.media.alt,
      "data-photo-height": String(moment.media.height),
      "data-photo-src": moment.media.src,
      "data-photo-title": moment.title,
      "data-photo-width": String(moment.media.width),
    };

    return (
      <figure
        className="joe-photo-card"
        data-photo-copy="accessible"
        data-featured={moment.title === "ThePrimeagen"}
        key={`${moment.code}-${moment.media.src}`}
        role="listitem"
      >
        <button
          aria-label={moment.media.alt}
          className="joe-photo-card-trigger"
          data-photo-open
          type="button"
          {...photoData}
        >
          <span className="joe-photo-frame">
            <Image
              alt={moment.media.alt}
              className="joe-cover-image"
              fill
              sizes="(max-width: 760px) 82vw, (max-width: 1180px) 34vw, 25vw"
              src={moment.media.src}
            />
          </span>
        </button>
      </figure>
    );
  };

  return (
    <section
      aria-label="Community photos"
      className="joe-section joe-community"
      data-section-id="community"
      data-section-trace="product"
      id="community"
    >
      <div className="site-shell">
        <p className="sr-only" id="community-photo-rail-help">
          <T
            en="Use the arrow keys to browse the React Miami photo rail."
            es="Usa las flechas para navegar las fotos de React Miami."
          />
        </p>
        <div
          aria-describedby="community-photo-rail-help"
          aria-keyshortcuts="ArrowLeft ArrowRight Home End"
          aria-label="React Miami photo rail"
          className="joe-photo-marquee"
          data-photo-rail
          id="community-photo-rail"
          role="region"
          tabIndex={0}
        >
          <div className="joe-photo-marquee-track">
            <div
              className="joe-photo-marquee-copy joe-photo-sheet"
              data-photo-copy="accessible"
              role="list"
            >
              {visibleMoments.map((moment) => renderMoment(moment))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BlogSection() {
  const section = portfolioSection("blog");

  return (
    <section
      aria-labelledby="blog-title"
      className="joe-section joe-blog"
      data-section-id="blog"
      data-section-trace="product"
      id="blog"
    >
      <div className="site-shell">
        <div className="joe-section-head joe-section-head-minimal" data-joe-reveal>
          <SectionLabel section={section} />
          <h2 id="blog-title" tabIndex={-1}>
            <T en="Blog" es="Blog" />
          </h2>
          <p>
            <T en={section.copy.detail} es="Notas cortas y escritura." />
          </p>
        </div>
        <article className="joe-blog-row">
          <span>
            <T en={latestBlogPost.kicker} es="Reporte" />
          </span>
          <div>
            <h3>
              <T
                en={latestBlogPost.title}
                es="Cuando encontre un bug de billing en v0"
              />
            </h3>
            <p>
              <T
                en={latestBlogPost.summary}
                es="Reporte privado, evidencia tecnica y confirmacion del equipo de v0."
              />
            </p>
          </div>
          <Link href={latestBlogPost.href}>
            <T en="Read post" es="Leer post" />
          </Link>
        </article>
      </div>
    </section>
  );
}

export function JoeHomeApp(props: JoeHomeAppProps) {
  const featuredProjects = orderedProjects(props.projects);

  return (
    <div className="joe-site">
      <HashFocus />
      <HeroSection
        joeProfile={props.joeProfile}
      />
      <div className="site-shell joe-grid-shell">
        <div className="joe-page-grid">
          <GitHubSection
            projects={props.projects}
            repositories={props.githubRepositories}
          />
          <HubSection />
          <SystemsSection roles={props.proudRoles} />
          <CredentialsSection credentials={props.learningCredentials} />
          <CommunitySection moments={props.communityHighlights} />
          <BlogSection />
        </div>
      </div>
      <PortfolioRuntime
        projectTranslations={projectTranslations}
        projects={featuredProjects}
        sections={portfolioSections}
      />
    </div>
  );
}

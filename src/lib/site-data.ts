export type IconKey =
  | "appWindow"
  | "arrowUpRight"
  | "bookOpen"
  | "briefcase"
  | "camera"
  | "code"
  | "github"
  | "home"
  | "linkedin"
  | "mail"
  | "menu"
  | "v0"
  | "youtube"
  | "x"
  | "xLogo";

export type AccentKey = "ink" | "signal" | "fault" | "live";

export type PortfolioSectionId =
  | "joe"
  | "work"
  | "systems"
  | "credentials"
  | "community"
  | "blog"
  | "contact";

export type PortfolioSection = {
  id: PortfolioSectionId;
  code: string;
  label: string;
  anchor: `#${string}`;
  copy: {
    title: string;
    detail: string;
  };
};

export type SiteAction = {
  id?: string;
  label: string;
  href: string;
  external?: boolean;
  ariaLabel?: string;
  kind?: "primary" | "secondary" | "section";
};

export type SiteMedia = {
  kind: "portrait" | "artifact";
  src: string;
  alt: string;
  width: number;
  height: number;
  tone: "mono" | "desaturated";
};

export type ProofMedia = {
  id: string;
  kind: "image" | "video";
  src: string;
  posterSrc?: string;
  alt: string;
  width: number;
  height: number;
  label: string;
  sourceLabel: string;
  treatment: "machine-state" | "route-replay" | "release-reel" | "progression-reel";
};

export type SocialChannel = {
  label: string;
  handle: string;
  href: string;
  iconKey: IconKey;
  description: string;
};

export type EducationRecord = {
  school: string;
  focus: string;
  period: string;
  detail: string;
  sourceLabel: string;
  href?: string;
};

export type LearningCredential = {
  label: string;
  issuer: string;
  issued?: string;
  period?: string;
  sourceLabel: string;
  href?: string;
  badge?: {
    alt: string;
    height: number;
    sourceLabel: string;
    src: string;
    width: number;
  };
};

export type CredentialGroupId =
  | "web"
  | "systems-networking"
  | "vendor-tools"
  | "drone-operations";

export type CredentialIssuerMark =
  | "barracuda"
  | "comptia"
  | "datto"
  | "faa"
  | "linkedin"
  | "microsoft"
  | "semrush"
  | "unitrends"
  | "vercel";

export type CredentialIssuerLogo = {
  id: string;
  label: string;
  mark: CredentialIssuerMark;
  issuerNames: readonly string[];
  groupIds: readonly CredentialGroupId[];
};

export type CredentialGroup = {
  id: CredentialGroupId;
  label: string;
  detail: string;
  credentialLabels: readonly string[];
};

export type ProudRole = {
  id: string;
  title: string;
  organization: string;
  detail: string;
};

export type JoeProfile = {
  name: string;
  kicker: string;
  headline: string;
  detail: string;
  routeLabel: string;
  receiptTitle: string;
  receiptDetail: string;
  contactPrompt: string;
};

export type GithubRepository = {
  name: string;
  href?: string;
  description: string;
  kind: string;
  source: string;
  homepage?: string;
  meta: string[];
  /** Short, sourced credibility line shown under the description. */
  note?: string;
  visibility: "private" | "profile" | "public";
};

export type WorkArtifact = {
  label: string;
  title: string;
  detail: string;
  href: string;
  actionLabel: string;
  iconKey: IconKey;
  signal: [string, string, string];
  media?: SiteMedia;
};

export type ArtifactProofPoint = {
  id: string;
  code: string;
  label: string;
  visibleLabel: string;
  title: string;
  detail: string;
  lens: MethodLens;
  readout: string;
  sourceLabel: string;
  x: number;
  y: number;
  zoom: {
    x: number;
    y: number;
  };
};

export type InvestigationPhase =
  | "breakage"
  | "signal"
  | "handoff"
  | "surface"
  | "ship";

export type InvestigationStatus =
  | "idle"
  | "briefing"
  | "tracing"
  | "inspecting"
  | "synthesizing"
  | "shipped";

export type CaseActionId = "find" | "trace" | "ship";

export type CaseAction = {
  id: CaseActionId;
  label: string;
  hook: string;
  primaryProofPointId: string;
  supportingProofPointIds: readonly string[];
  completionLabel: string;
};

export type InvestigationStep = ArtifactProofPoint & {
  action: CaseActionId;
  phase: InvestigationPhase;
  prompt: string;
  finding: string;
  interfaceDecision: string;
  completionLabel: string;
  hotspot: {
    x: number;
    y: number;
    zoomX: number;
    zoomY: number;
  };
};

export type HumanStake = {
  blockedPerson: string;
  confusion: string;
  madeVisible: string;
  whyItMatters: string;
};

export type MachineStateId = CaseActionId | "receipt";

export type MachineState = {
  id: MachineStateId;
  label: string;
  title: string;
  detail: string;
  proofPointIds: readonly string[];
  mediaId: string;
  accent: "fault" | "signal" | "proof" | "live";
};

export type InvestigationCase = {
  slug: "sim0";
  title: string;
  hook: string;
  emotionalStake: string;
  humanStake: HumanStake;
  premise: string;
  outcome: string;
  artifact: SiteMedia;
  actions: readonly CaseAction[];
  machineStates: readonly MachineState[];
  proofMedia: readonly ProofMedia[];
  steps: readonly InvestigationStep[];
  signature: {
    label: string;
    title: string;
    detail: string;
    requiredStepIds: readonly string[];
  };
};

export type ProofItem = {
  id: string;
  label: string;
  claim: string;
  detail?: string;
  proofType:
    | "identity"
    | "artifact"
    | "code"
    | "profile"
    | "background"
    | "contact";
  sourceLabel: string;
  href?: string;
  media?: SiteMedia;
  crop?: {
    aspectRatio?: string;
    objectPosition?: string;
  };
};

export type MethodLens = "breakage" | "signals" | "surface";

export type MethodStage = MethodLens;

export type ProjectProofMode = "operated" | "reel" | "anatomy" | "specimen";

export type WorkTier = "featured" | "case" | "supporting" | "specimen";

export type EvidenceStatus =
  | "verified"
  | "local-proof"
  | "redacted"
  | "needs-media";

export type ProjectStoryboardPanelId =
  | "problem-scene"
  | "proof-operation"
  | "decision-moment"
  | "outcome";

export type CaseStory = {
  signal: string;
  problem: string;
  constraint: string;
  approach: string[];
  outcome: string;
  limitation?: string;
};

export type ProofCaption = {
  eyebrow: string;
  title: string;
  detail: string;
  sourceLabel: string;
  evidenceStatus: EvidenceStatus;
};

export type ProjectStoryboardPanel = {
  id: ProjectStoryboardPanelId;
  label: string;
  title: string;
  body: string;
  assetId?: string;
  mediaId?: string;
  captionId?: string;
  claimIds: string[];
  evidenceStatus?: EvidenceStatus;
};

export type CompletedRouteCopy = {
  label: string;
  title: string;
  detail: string;
};

export type EvidenceAsset = {
  id: string;
  captionId: string;
  label: string;
  claimIds: string[];
  media: SiteMedia;
  sourcePath: string;
  treatment: "hero" | "supporting" | "strip";
};

export type ProjectMiniWorld = {
  hook: string;
  humanStake: HumanStake;
  media: readonly ProofMedia[];
  panels: readonly ProjectStoryboardPanel[];
};

export type ProjectCaseStudy = {
  slug: string;
  code: string;
  title: string;
  started: {
    label: string;
    sortKey: string;
    sourceLabel: string;
  };
  role: string;
  methodStage: MethodStage;
  schemaType: "SoftwareApplication" | "VideoGame" | "CreativeWork";
  applicationCategory?: string;
  summary: string;
  evidence: string[];
  assets: EvidenceAsset[];
  links: SiteAction[];
  status: string;
  sourcePath: string;
  tier: WorkTier;
  story: CaseStory;
  humanStake?: HumanStake;
  miniWorld?: ProjectMiniWorld;
  proofCaptions: Record<string, ProofCaption>;
  storyboard?: ProjectStoryboardPanel[];
  completedRoute: CompletedRouteCopy;
  safeClaimIds: string[];
  proofMode: ProjectProofMode;
  proofSummary: string;
  homepageFeature?: {
    rank: number;
    mediaAssetIds: readonly string[];
    thumbnailMedia?: SiteMedia;
    treatment:
      | "operated-surface"
      | "mobile-strip"
      | "progression-strip"
      | "site-snapshot"
      | "training-strip";
  };
};

export type PublicEvidenceAsset = Omit<EvidenceAsset, "sourcePath"> & {
  sourceLabel: string;
};

export type PublicProjectCaseStudy = Omit<
  ProjectCaseStudy,
  "assets" | "sourcePath"
> & {
  assets: PublicEvidenceAsset[];
  sourceLabel: string;
};

export function publicSourceLabel(sourcePath: string) {
  if (sourcePath.includes("sim0")) {
    return "Interface still";
  }

  if (sourcePath.includes("astro")) {
    return "Release reel";
  }

  if (sourcePath.includes("love-presentation")) {
    return "Live site snapshot";
  }

  if (sourcePath.includes("garden0") || sourcePath.includes("video")) {
    return "Playable capture";
  }

  if (sourcePath.includes("next-flights")) {
    return "Product anatomy";
  }

  if (sourcePath.includes("grimgreen-watch")) {
    return "Process trace";
  }

  if (sourcePath.includes("royal-shell")) {
    return "Brand utility still";
  }

  if (sourcePath.includes("signature-copier")) {
    return "Signature utility";
  }

  if (sourcePath.includes("printer-scripts")) {
    return "Redacted process trace";
  }

  if (sourcePath.includes("chesslm")) {
    return "Training capture";
  }

  return "Owned work sample";
}

export type ArchiveArtifact = {
  code: string;
  title: string;
  body: string;
  sourceLabel: string;
  media: SiteMedia;
};

export type CommunityArtifact = {
  code: string;
  title: string;
  body: string;
  sourceLabel: string;
  media: SiteMedia;
};

export type BlogPostMedia = SiteMedia & {
  naturalAspect?: boolean;
  caption: string;
  sourceLabel: string;
};

export type BlogPostFact = {
  label: string;
  value: string;
};

export type BlogPostSection = {
  heading: string;
  body: readonly string[];
};

export type BlogPost = {
  slug: string;
  title: string;
  kicker: string;
  summary: string;
  excerpt: string;
  publishedAt: string;
  dateLabel: string;
  readingTime: string;
  href: `/blog/${string}`;
  links?: readonly { href: `https://${string}`; label: string }[];
  videoHref?: string;
  videoLabel?: string;
  repository?: {
    href: `https://github.com/${string}`;
    label: string;
  };
  heroMedia: BlogPostMedia;
  gallery: readonly BlogPostMedia[];
  facts: readonly BlogPostFact[];
  timeline: readonly BlogPostFact[];
  sections: readonly BlogPostSection[];
  tags: readonly string[];
  evidenceTitle?: string;
  disclosure?: {
    title: string;
    body: string;
  };
};

export const heroCopy = {
  title: "Joe Simo",
  intro: "AI-Native Full-Stack Product Engineer, FL.",
  detail:
    "TypeScript, Next.js & React products / an open-source Rust OS / 10+ years operating production systems.",
};

export const siteDescription =
  "Joe Simo is an AI-native full-stack product engineer in Florida building TypeScript/Next.js products and an open-source Rust operating system, backed by 10+ years operating production systems.";

export const joeProfile: JoeProfile = {
  name: heroCopy.title,
  kicker: "FL / AI-native product engineer / systems background",
  headline: heroCopy.intro,
  detail: heroCopy.detail,
  routeLabel: "Work / Systems / Certifications / Community / Blog.",
  receiptTitle: "Support -> Recovery -> Interfaces",
  receiptDetail:
    "Practical work shaped by support rooms, disaster recovery, and product interfaces.",
  contactPrompt:
    "Web projects, interface work, systems questions, or useful introductions.",
};

export const portfolioSections = [
  {
    id: "joe",
    code: "00",
    label: "Profile",
    anchor: "#joe",
    copy: {
      title: "Joe Simo",
      detail: "AI-Native Full-Stack Product Engineer, FL.",
    },
  },
  {
    id: "work",
    code: "01",
    label: "Work",
    anchor: "#work",
    copy: {
      title: "Work",
      detail: "Public GitHub projects and live product surfaces.",
    },
  },
  {
    id: "systems",
    code: "02",
    label: "Systems",
    anchor: "#systems",
    copy: {
      title: "Systems",
      detail: "Systems roles that shaped how I design and build.",
    },
  },
  {
    id: "credentials",
    code: "03",
    label: "Certifications",
    anchor: "#credentials",
    copy: {
      title: "Certifications",
      detail: "Certification issuers.",
    },
  },
  {
    id: "community",
    code: "04",
    label: "Community",
    anchor: "#community",
    copy: {
      title: "Community",
      detail: "Photos from React Miami 2026.",
    },
  },
  {
    id: "blog",
    code: "05",
    label: "Blog",
    anchor: "#blog",
    copy: {
      title: "Blog",
      detail: "Short notes and writing.",
    },
  },
  {
    id: "contact",
    code: "06",
    label: "Contact",
    anchor: "#contact",
    copy: {
      title: "Contact",
      detail:
        "Message me on X. LinkedIn, GitHub, v0, and YouTube are public ways to reach or review my work.",
    },
  },
] as const satisfies readonly PortfolioSection[];

export const sim0Link: SiteAction = {
  id: "open-sim0",
  label: "Open sim0",
  href: "https://sim0.com",
  external: true,
  ariaLabel: "Open sim0 in a new tab",
  kind: "primary",
};

export const lovePresentationLink: SiteAction = {
  id: "open-love-presentation",
  label: "Open Love Presentation",
  href: "https://lovepresentation.com",
  external: true,
  ariaLabel: "Open Love Presentation in a new tab",
  kind: "primary",
};

export const lovePresentationRepoLink: SiteAction = {
  id: "open-love-presentation-repo",
  label: "View Love Presentation repo",
  href: "https://github.com/Joe-Simo/love-presentation",
  external: true,
  ariaLabel: "Open Love Presentation on GitHub in a new tab",
  kind: "secondary",
};

export const signature0Link: SiteAction = {
  id: "open-signature0",
  label: "Open Signature0",
  href: "https://signature0.com",
  external: true,
  ariaLabel: "Open Signature0 in a new tab",
  kind: "primary",
};

export const chessLmLink: SiteAction = {
  id: "open-chesslm",
  label: "Open ChessLM",
  href: "https://chesslm.com",
  external: true,
  ariaLabel: "Open ChessLM in a new tab",
  kind: "primary",
};

export const astrosimoLink: SiteAction = {
  id: "open-astrosimo",
  label: "Open Astrosimo",
  href: "https://astrosimo.com",
  external: true,
  ariaLabel: "Open Astrosimo in a new tab",
  kind: "primary",
};

export type StandaloneProduct = {
  slug: string;
  summary: string;
  summaryEs?: string;
  link: SiteAction;
  awwwardsNomination?: string;
  // A second link on the card, for trying something before visiting the store.
  previewLink?: { href: string; en: string; es: string };
};

// Live products without a case study yet. They render in the same
// "Official product links" grid after the case-study-backed products.
export const standaloneLiveProducts: readonly StandaloneProduct[] = [
  {
    slug: "rivetport",
    summary:
      "Keeps your existing API contract working while the backend changes underneath it.",
    link: {
      id: "open-rivetport",
      label: "Open Rivetport",
      href: "https://rivetport.com",
      external: true,
      ariaLabel: "Open Rivetport in a new tab",
      kind: "primary",
    },
  },
  {
    slug: "flaregit",
    summary:
      "Git for people and coding agents: isolated workspaces, and only approved commits land.",
    link: {
      id: "open-flaregit",
      label: "Open FlareGit",
      href: "https://flaregit.com",
      external: true,
      ariaLabel: "Open FlareGit in a new tab",
      kind: "primary",
    },
  },
  {
    slug: "a0",
    summary:
      "A typed programming language for AI that compiles to native code, WebAssembly, and C.",
    link: {
      id: "open-a0",
      label: "Open A0",
      href: "https://a0lang.com",
      external: true,
      ariaLabel: "Open A0 in a new tab",
      kind: "primary",
    },
  },
  {
    slug: "goblins-os",
    summary:
      "An open Linux desktop, written in Rust, for turning ideas into working software.",
    link: {
      id: "open-goblins-os",
      label: "Open Goblins OS",
      href: "https://goblinsos.com",
      external: true,
      ariaLabel: "Open Goblins OS in a new tab",
      kind: "primary",
    },
  },
  {
    slug: "kind-helps",
    summary: "A free app for parish volunteers who make home visits.",
    summaryEs: "Una app gratuita para voluntarios de parroquias que visitan hogares.",
    link: {
      id: "open-kind-helps",
      label: "Open Kind Helps",
      href: "https://kindhelps.com",
      external: true,
      kind: "primary",
    },
    awwwardsNomination: "https://www.awwwards.com/sites/kind-helps",
  },
];

// iPhone apps with their own product pages, shown first in the homepage hub.
export const iphoneApps: readonly StandaloneProduct[] = [
  {
    slug: "billstub",
    summary: "Bill reminders. Unlimited bills free; optional Pro.",
    summaryEs: "Recordatorios de facturas. Gratis; Pro opcional.",
    link: {
      id: "open-billstub",
      label: "Open Billstub",
      href: "https://joe-simo.github.io/billstub/",
      external: true,
      ariaLabel: "Open Billstub in a new tab",
      kind: "primary",
    },
  },
  {
    slug: "rowpad",
    summary: "Knitting row counter. One project free; optional Pro.",
    summaryEs: "Contador de vueltas. Un proyecto gratis; Pro opcional.",
    link: {
      id: "open-rowpad",
      label: "Open Rowpad",
      href: "https://joe-simo.github.io/rowpad/",
      external: true,
      ariaLabel: "Open Rowpad in a new tab",
      kind: "primary",
    },
  },
  {
    slug: "hourstub",
    summary: "Hours and gross pay. One job free; optional Pro.",
    summaryEs: "Horas y pago bruto. Un empleo gratis; Pro opcional.",
    link: {
      id: "open-hourstub",
      label: "Open Hourstub",
      href: "https://joe-simo.github.io/hourstub/",
      external: true,
      ariaLabel: "Open Hourstub in a new tab",
      kind: "primary",
    },
  },
  {
    slug: "tankstub",
    summary: "Fuel economy log. One vehicle free; optional Pro.",
    summaryEs: "Consumo de gasolina. Un auto gratis; Pro opcional.",
    link: {
      id: "open-tankstub",
      label: "Open Tankstub",
      href: "https://joe-simo.github.io/tankstub/",
      external: true,
      ariaLabel: "Open Tankstub in a new tab",
      kind: "primary",
    },
  },
  {
    slug: "kindlynoted",
    summary: "Birthdays and gift ideas. Free; optional Pro.",
    summaryEs: "Cumpleaños y regalos. Gratis; Pro opcional.",
    link: {
      id: "open-kindlynoted",
      label: "Open Kindly Noted",
      href: "https://joe-simo.github.io/kindlynoted/",
      external: true,
      ariaLabel: "Open Kindly Noted in a new tab",
      kind: "primary",
    },
  },
];

// Stores Joe runs, shown in the homepage hub section with the same card
// treatment as the live products above.
export const hubStores: readonly StandaloneProduct[] = [
  {
    slug: "wagwoven",
    summary: "Ready-made gifts for dog lovers, printed to order.",
    summaryEs: "Regalos listos para amantes de los perros, impresos por encargo.",
    link: {
      id: "open-wagwoven",
      label: "Open WagWoven",
      href: "https://wagwoven.com",
      external: true,
      ariaLabel: "Open WagWoven in a new tab",
      kind: "primary",
    },
  },
  {
    slug: "gumroad-store",
    summary: "Digital templates, planners, and packs from the joesimo store.",
    summaryEs: "Plantillas, planificadores y paquetes digitales de la tienda joesimo.",
    link: {
      id: "open-gumroad-store",
      label: "Open Gumroad store",
      href: "https://joesimo.gumroad.com",
      external: true,
      ariaLabel: "Open the joesimo Gumroad store in a new tab",
      kind: "primary",
    },
    previewLink: {
      href: "https://linework-meridian.pages.dev/",
      en: "Preview the Meridian Next.js template",
      es: "Ver la plantilla Meridian de Next.js",
    },
  },
];

// NordVPN affiliate recommendation (affiliate ID 163270). The disclosure
// copy must stay next to the link wherever it renders.
export const nordVpnAffiliateLink: SiteAction = {
  id: "get-nordvpn",
  label: "Get NordVPN",
  href: "https://go.nordvpn.net/aff_c?offer_id=15&aff_id=163270&url_id=902&aff_sub=hub",
  external: true,
  ariaLabel: "Get NordVPN in a new tab",
  kind: "primary",
};

export const affiliateDisclosure =
  "Disclosure: this is an affiliate link. If you buy through it, I may earn a commission at no extra cost to you.";

// sim0.com serves a coming-soon page. Note: the page's particle canvas
// throws an uncaught IndexSizeError (getImageData on a zero-width canvas) in
// automated/headless Chromium contexts, though interactive browsers render
// fine; worth a one-line width guard whenever the sim0 landing is touched.
export const finishedPrivateProductSlugs = [
  "sim0",
  "signature-copier",
  "chesslm",
  "astrosimo",
] as const;

export const profileMedia: SiteMedia = {
  kind: "portrait",
  src: "/media/joe-simo-headshot.webp",
  alt: "Joe Simo portrait",
  width: 512,
  height: 512,
  tone: "mono",
};

export const sim0Media: SiteMedia = {
  kind: "artifact",
  src: "/media/sim0-editor-artifact.png",
  alt: "sim0 editor capture",
  width: 1495,
  height: 900,
  tone: "desaturated",
};

export const sim0HeroCropMedia: SiteMedia = {
  kind: "artifact",
  src: "/media/work/sim0-hero-crop.webp",
  alt: "Redacted sim0 editor workspace with preview and review state",
  width: 1600,
  height: 900,
  tone: "desaturated",
};

export const sim0WorkThumbMedia: SiteMedia = {
  kind: "artifact",
  src: "/media/work/sim0-work-thumb.webp",
  alt: "Redacted sim0 editor workspace thumbnail",
  width: 960,
  height: 540,
  tone: "desaturated",
};

export const sim0CurrentEditorMedia: SiteMedia = {
  kind: "artifact",
  src: "/media/work/sim0-current-editor.webp",
  alt: "Redacted sim0 editor workspace capture",
  width: 1710,
  height: 900,
  tone: "desaturated",
};

export const sim0ShipSurfaceMedia: SiteMedia = {
  kind: "artifact",
  src: "/media/work/sim0-machine-ship.webp",
  alt: "Redacted sim0 review and shipping state",
  width: 1600,
  height: 900,
  tone: "desaturated",
};

export const lovePresentationHomeMedia: SiteMedia = {
  kind: "artifact",
  src: "/media/work/love-presentation-home.png",
  alt: "Love Presentation homepage with hero copy and slideshow preview",
  width: 1440,
  height: 520,
  tone: "desaturated",
};

export const lovePresentationWorkThumbMedia: SiteMedia = {
  kind: "artifact",
  src: "/media/work/love-presentation-work-thumb.webp",
  alt: "Love Presentation homepage thumbnail",
  width: 960,
  height: 540,
  tone: "desaturated",
};

export const astrosimoSignalStripMedia: SiteMedia = {
  kind: "artifact",
  src: "/media/work/astrosimo-signal-strip.webp",
  alt: "Astrosimo release screens shown in one row",
  width: 1600,
  height: 900,
  tone: "desaturated",
};

export const astrosimoWorkThumbMedia: SiteMedia = {
  kind: "artifact",
  src: "/media/work/astrosimo-work-thumb.webp",
  alt: "Astrosimo planning screens thumbnail",
  width: 960,
  height: 540,
  tone: "desaturated",
};

export const astrosimoVerifiedCaptureMedia: SiteMedia = {
  kind: "artifact",
  src: "/media/work/astrosimo-verified-capture.webp",
  alt: "Astrosimo verified in-app capture screen",
  width: 560,
  height: 1214,
  tone: "desaturated",
};

export const astrosimoNightPlannerMedia: SiteMedia = {
  kind: "artifact",
  src: "/media/work/astrosimo-night-planner.webp",
  alt: "Astrosimo night planner screen",
  width: 560,
  height: 1214,
  tone: "desaturated",
};

export const astrosimoLiveGuidanceMedia: SiteMedia = {
  kind: "artifact",
  src: "/media/work/astrosimo-live-guidance.webp",
  alt: "Astrosimo live sky guidance screen",
  width: 560,
  height: 1214,
  tone: "desaturated",
};

export const garden0UnityMedia: SiteMedia = {
  kind: "artifact",
  src: "/media/work/garden0-unity.webp",
  alt: "garden0 Unity gameplay capture",
  width: 1440,
  height: 950,
  tone: "desaturated",
};

export const garden0WorkThumbMedia: SiteMedia = {
  kind: "artifact",
  src: "/media/work/garden0-work-thumb.webp",
  alt: "garden0 gameplay thumbnail",
  width: 960,
  height: 540,
  tone: "desaturated",
};

export const garden0LandingMedia: SiteMedia = {
  kind: "artifact",
  src: "/media/work/garden0-landing.webp",
  alt: "garden0 landing page capture",
  width: 1440,
  height: 1072,
  tone: "desaturated",
};

export const garden0PreviewMedia: SiteMedia = {
  kind: "artifact",
  src: "/media/work/garden0-preview.webp",
  alt: "garden0 browser preview capture",
  width: 1280,
  height: 800,
  tone: "desaturated",
};

export const nextFlightsOverviewMedia: SiteMedia = {
  kind: "artifact",
  src: "/media/work/next-flights-overview.webp",
  alt: "Next Flights product overview artwork",
  width: 1600,
  height: 840,
  tone: "desaturated",
};

export const nextFlightsCtaMedia: SiteMedia = {
  kind: "artifact",
  src: "/media/work/next-flights-cta.webp",
  alt: "Next Flights interface background artwork",
  width: 1600,
  height: 524,
  tone: "desaturated",
};

export const signatureCopierMedia: SiteMedia = {
  kind: "artifact",
  src: "/media/work/signature-copier.webp",
  alt: "Redacted signature copier application capture",
  width: 1440,
  height: 1200,
  tone: "desaturated",
};

export const royalShellLogoMedia: SiteMedia = {
  kind: "artifact",
  src: "/media/work/royal-shell-logo.webp",
  alt: "Royal Shell signature generator logo asset",
  width: 180,
  height: 60,
  tone: "desaturated",
};

export const chessLmBoardMedia: SiteMedia = {
  kind: "artifact",
  src: "/media/work/chesslm-board.webp",
  alt: "ChessLM 3D chessboard capture",
  width: 1440,
  height: 900,
  tone: "desaturated",
};

export const chessLmWorkspaceMedia: SiteMedia = {
  kind: "artifact",
  src: "/media/work/chesslm-workspace.webp",
  alt: "ChessLM web training workspace capture",
  width: 1280,
  height: 1259,
  tone: "desaturated",
};

export const chessLmWorkThumbMedia: SiteMedia = {
  kind: "artifact",
  src: "/media/work/chesslm-work-thumb.webp",
  alt: "ChessLM training workspace thumbnail",
  width: 960,
  height: 540,
  tone: "desaturated",
};

export const sim0MachineProofMedia: ProofMedia[] = [
  {
    id: "sim0-machine-find",
    kind: "image",
    src: "/media/work/sim0-machine-find.webp",
    alt: "Redacted sim0 preview state crop",
    width: 1600,
    height: 900,
    label: "Stuck preview crop",
    sourceLabel: "Interface still",
    treatment: "machine-state",
  },
  {
    id: "sim0-machine-trace",
    kind: "image",
    src: "/media/work/sim0-machine-trace.webp",
    alt: "Redacted sim0 runtime trace crop",
    width: 1600,
    height: 900,
    label: "Runtime trace crop",
    sourceLabel: "Interface still",
    treatment: "machine-state",
  },
  {
    id: "sim0-machine-ship",
    kind: "image",
    src: "/media/work/sim0-machine-ship.webp",
    alt: "Redacted sim0 review and changes state crop",
    width: 1600,
    height: 900,
    label: "Ship state crop",
    sourceLabel: "Interface still",
    treatment: "machine-state",
  },
  {
    id: "sim0-machine-surface",
    kind: "image",
    src: "/media/work/sim0-machine-surface.webp",
    alt: "Redacted sim0 completed surface crop",
    width: 1600,
    height: 900,
    label: "Completed surface crop",
    sourceLabel: "Interface still",
    treatment: "machine-state",
  },
  {
    id: "sim0-route-replay",
    kind: "video",
    src: "/media/work/sim0-route-replay.webm",
    posterSrc: "/media/work/sim0-machine-surface.webp",
    alt: "Redacted sim0 route replay from preview to shipped surface",
    width: 1600,
    height: 900,
    label: "Route replay",
    sourceLabel: "Case replay",
    treatment: "route-replay",
  },
];

export const astrosimoReleaseReelMedia: ProofMedia = {
  id: "astrosimo-release-reel",
  kind: "video",
  src: "/media/work/astrosimo-release-reel.webm",
  posterSrc: astrosimoSignalStripMedia.src,
  alt: "Astrosimo release reel from owned phone captures",
  width: 1600,
  height: 900,
  label: "Release reel",
  sourceLabel: "Release reel",
  treatment: "release-reel",
};

export const garden0ProgressionReelMedia: ProofMedia = {
  id: "garden0-progression-reel",
  kind: "video",
  src: "/media/work/garden0-progression-reel.webm",
  posterSrc: garden0UnityMedia.src,
  alt: "garden0 progression reel from landing to gameplay captures",
  width: 1600,
  height: 900,
  label: "Progression reel",
  sourceLabel: "Playable capture",
  treatment: "progression-reel",
};

export const chessLmTrainingReelMedia: ProofMedia = {
  id: "chesslm-training-reel",
  kind: "video",
  src: "/media/work/chesslm-training-reel.webm",
  posterSrc: chessLmBoardMedia.src,
  alt: "ChessLM training reel from web workspace and 3D board captures",
  width: 1600,
  height: 900,
  label: "Training reel",
  sourceLabel: "Training capture",
  treatment: "progression-reel",
};

export const socialChannels: SocialChannel[] = [
  {
    label: "X",
    handle: "@joesimo",
    href: "https://x.com/joesimo",
    iconKey: "xLogo",
    description: "Public notes and short thinking.",
  },
  {
    label: "GitHub",
    handle: "@Joe-Simo",
    href: "https://github.com/Joe-Simo",
    iconKey: "github",
    description: "Code, systems, and experiments.",
  },
  {
    label: "v0",
    handle: "@joesimo",
    href: "https://v0.app/@joesimo",
    iconKey: "v0",
    description: "v0 profile and UI experiments.",
  },
  {
    label: "LinkedIn",
    handle: "josephsimo",
    href: "https://www.linkedin.com/in/josephsimo/",
    iconKey: "linkedin",
    description: "Work graph and public context.",
  },
  {
    label: "YouTube",
    handle: "@JoeSimo",
    href: "https://www.youtube.com/@JoeSimo",
    iconKey: "youtube",
    description: "Video and public channel updates.",
  },
];

const githubChannel = socialChannels.find((channel) => channel.label === "GitHub");
const linkedinChannel = socialChannels.find((channel) => channel.label === "LinkedIn");

if (!githubChannel || !linkedinChannel) {
  throw new Error("Missing required profile channels.");
}

export const educationRecords: EducationRecord[] = [
  {
    school: "Pontificia Universidad Católica Madre y Maestra",
    focus: "Bachelor of Science, Telematics Engineering",
    period: "2006 - 2014",
    detail:
      "Reference degree for developing and programming networks and applications that make the Information Society possible.",
    sourceLabel: "LinkedIn profile export",
    href: linkedinChannel.href,
  },
  {
    school: "Cisco Networking Academy",
    focus: "CCNA 1, IT",
    period: "2004 - 2005",
    detail: "Networking Basics",
    sourceLabel: "LinkedIn profile export",
    href: linkedinChannel.href,
  },
  {
    school: "Cisco Networking Academy",
    focus: "CCNA 2, IT",
    period: "2004 - 2005",
    detail: "Routers and Routing Basics",
    sourceLabel: "LinkedIn profile export",
    href: linkedinChannel.href,
  },
  {
    school: "Cisco Networking Academy",
    focus: "CCNA 3, IT",
    period: "2004 - 2005",
    detail: "Switching Basics and Intermediate Routing",
    sourceLabel: "LinkedIn profile export",
    href: linkedinChannel.href,
  },
  {
    school: "Cisco Networking Academy",
    focus: "CCNA 4, IT",
    period: "2004 - 2005",
    detail: "WAN Technologies",
    href: linkedinChannel.href,
    sourceLabel: "LinkedIn profile export",
  },
  {
    school: "Cisco Networking Academy",
    focus: "IT 1, IT",
    period: "2004 - 2004",
    detail: "Hardware and Software",
    href: linkedinChannel.href,
    sourceLabel: "LinkedIn profile export",
  },
  {
    school: "Cisco Networking Academy",
    focus: "IT 2, IT",
    period: "2005 - 2005",
    detail: "Servers and Network OS",
    href: linkedinChannel.href,
    sourceLabel: "LinkedIn profile export",
  },
];

const unitrendsCertifiedAssociateBadge = {
  alt: "Unitrends Certified Associate badge",
  height: 199,
  sourceLabel: "Unitrends partner training badge image",
  src: "/media/credentials/unitrends-certified-associate.png",
  width: 199,
} satisfies NonNullable<LearningCredential["badge"]>;

const semrushPpcFundamentalsExamBadge = {
  alt: "PPC Fundamentals Exam badge",
  height: 382,
  sourceLabel: "Archived Semrush Academy exam artwork",
  src: "/media/credentials/semrush-ppc-fundamentals-exam.svg",
  width: 343,
} satisfies NonNullable<LearningCredential["badge"]>;

const semrushContentMarketingFundamentalsExamBadge = {
  alt: "Content Marketing Fundamentals Exam badge",
  height: 382,
  sourceLabel: "Archived Semrush Academy exam artwork",
  src: "/media/credentials/semrush-content-marketing-fundamentals-exam.svg",
  width: 343,
} satisfies NonNullable<LearningCredential["badge"]>;

const semrushTechnicalSeoExamBadge = {
  alt: "Technical SEO Exam badge",
  height: 382,
  sourceLabel: "Archived Semrush Academy exam artwork",
  src: "/media/credentials/semrush-technical-seo-exam.svg",
  width: 343,
} satisfies NonNullable<LearningCredential["badge"]>;

export const learningCredentials: LearningCredential[] = [
  {
    label: "Next.js Pages Router Fundamentals",
    issuer: "Vercel",
    issued: "Issued May 2025",
    sourceLabel: "User-provided LinkedIn certification",
    href: linkedinChannel.href,
  },
  {
    label: "Next.js App Router Fundamentals",
    issuer: "Vercel",
    issued: "Issued May 2025",
    sourceLabel: "User-provided LinkedIn certification",
    href: linkedinChannel.href,
  },
  {
    label: "Next.js SEO Fundamentals",
    issuer: "Vercel",
    issued: "Issued May 2025",
    sourceLabel: "User-provided LinkedIn certification",
    href: linkedinChannel.href,
  },
  {
    label: "React Foundations for Next.js",
    issuer: "Vercel",
    issued: "Issued May 2025",
    sourceLabel: "User-provided LinkedIn certification",
    href: linkedinChannel.href,
  },
  {
    label: "PPC Fundamentals Exam",
    issuer: "Semrush",
    period: "Issued Jan 2021 / Expired Jan 2022",
    sourceLabel: "User-provided LinkedIn certification",
    href: linkedinChannel.href,
    badge: semrushPpcFundamentalsExamBadge,
  },
  {
    label: "Content Marketing Fundamentals Exam",
    issuer: "Semrush",
    period: "Issued Jan 2021 / Expired Jan 2022",
    sourceLabel: "User-provided LinkedIn certification",
    href: linkedinChannel.href,
    badge: semrushContentMarketingFundamentalsExamBadge,
  },
  {
    label: "Technical SEO Exam",
    issuer: "Semrush",
    period: "Issued Dec 2020 / Expired Dec 2021",
    sourceLabel: "User-provided LinkedIn certification",
    href: linkedinChannel.href,
    badge: semrushTechnicalSeoExamBadge,
  },
  {
    label: "Local SEO Exam",
    issuer: "Semrush",
    period: "Issued Dec 2020 / Expired Dec 2021",
    sourceLabel: "User-provided LinkedIn certification",
    href: linkedinChannel.href,
  },
  {
    label: "Mobile SEO Exam",
    issuer: "Semrush",
    period: "Issued Dec 2020 / Expired Dec 2021",
    sourceLabel: "User-provided LinkedIn certification",
    href: linkedinChannel.href,
  },
  {
    label: "Backlink Management Exam",
    issuer: "Semrush",
    period: "Issued Dec 2020 / Expired Dec 2021",
    sourceLabel: "User-provided LinkedIn certification",
    href: linkedinChannel.href,
  },
  {
    label: "Keyword Research Exam",
    issuer: "Semrush",
    period: "Issued Dec 2020 / Expired Dec 2021",
    sourceLabel: "User-provided LinkedIn certification",
    href: linkedinChannel.href,
  },
  {
    label: "SEO Fundamentals Exam",
    issuer: "Semrush",
    period: "Issued Dec 2020 / Expired Dec 2021",
    sourceLabel: "User-provided LinkedIn certification",
    href: linkedinChannel.href,
  },
  {
    label: "Content Marketing and SEO Fundamentals Exam",
    issuer: "Semrush",
    period: "Issued Dec 2020 / Expired Dec 2021",
    sourceLabel: "User-provided LinkedIn certification",
    href: linkedinChannel.href,
  },
  {
    label: "Role of Content Exam",
    issuer: "Semrush",
    period: "Issued Dec 2020 / Expired Dec 2021",
    sourceLabel: "User-provided LinkedIn certification",
    href: linkedinChannel.href,
  },
  {
    label: "Part 107 Small Unmanned Aircraft Systems Initial",
    issuer: "FAA Safety Team Aviation Learning Center",
    issued: "Completed February 24, 2020",
    sourceLabel: "Local certificate",
    href: linkedinChannel.href,
  },
  {
    label: "Part 107 Small Unmanned Aircraft Systems Recurrent",
    issuer: "FAA Safety Team Aviation Learning Center",
    issued: "Completed February 24, 2020",
    sourceLabel: "Local certificate",
    href: linkedinChannel.href,
  },
  {
    label: "Commercial Drone Pilot: CFR Part 107 Explained",
    issuer: "FAA Safety Team Aviation Learning Center",
    issued: "Completed February 24, 2020",
    sourceLabel: "Local certificate",
    href: linkedinChannel.href,
  },
  {
    label: "Cert Prep: FAA Part 107 Commercial Drone License",
    issuer: "LinkedIn",
    issued: "Issued Feb 2020",
    sourceLabel: "Local certificate",
    href: linkedinChannel.href,
  },
  {
    label: "Unitrends Certified Associate (UCA)",
    issuer: "Unitrends",
    issued: "Issued Jun 2019",
    sourceLabel: "LinkedIn certification",
    href: linkedinChannel.href,
    badge: unitrendsCertifiedAssociateBadge,
  },
  {
    label: "Microsoft Technology Associate: Networking Fundamentals",
    issuer: "Microsoft",
    issued: "Issued Jun 2017",
    sourceLabel: "Local certificate",
    href: linkedinChannel.href,
    badge: {
      alt: "MTA: Networking Fundamentals certified 2018 badge",
      height: 352,
      sourceLabel: "Credly badge image",
      src: "/media/credentials/microsoft-mta-networking-fundamentals-2018.png",
      width: 352,
    },
  },
  {
    label: "CompTIA A+",
    issuer: "CompTIA",
    issued: "Issued Jun 2007",
    sourceLabel: "Local certificate",
    href: linkedinChannel.href,
    badge: {
      alt: "CompTIA A+ certification badge",
      height: 600,
      sourceLabel: "Credly badge image",
      src: "/media/credentials/comptia-a-plus-certification.png",
      width: 600,
    },
  },
  {
    label: "CompTIA Network+",
    issuer: "CompTIA",
    period: "Issued Sep 2017 / Expired Sep 2020",
    sourceLabel: "Local certificate",
    href: linkedinChannel.href,
    badge: {
      alt: "CompTIA Network+ CE certification badge",
      height: 601,
      sourceLabel: "Credly badge image",
      src: "/media/credentials/comptia-network-plus-ce-certification.png",
      width: 601,
    },
  },
  {
    label: "Barracuda SignNow",
    issuer: "Barracuda",
    sourceLabel: "User-provided LinkedIn certification",
    href: linkedinChannel.href,
  },
  {
    label: "Barracuda Web Security Service Certified Engineer",
    issuer: "Barracuda",
    period: "Issued May 2017 / Expired May 2020",
    sourceLabel: "Local certificate",
    href: linkedinChannel.href,
  },
  {
    label: "Barracuda Email Security Service Certified Engineer",
    issuer: "Barracuda",
    period: "Issued Apr 2017 / Expired Apr 2020",
    sourceLabel: "Local certificate",
    href: linkedinChannel.href,
  },
  {
    label: "Datto Technical Specialist I",
    issuer: "Datto, Inc.",
    period: "Issued Jan 2017 / Expired Jan 2020",
    sourceLabel: "LinkedIn certification",
    href: linkedinChannel.href,
  },
  {
    label: "Datto Technical Specialist II",
    issuer: "Datto, Inc.",
    sourceLabel: "LinkedIn certification",
    href: linkedinChannel.href,
  },
];

export const credentialIssuers: CredentialIssuerLogo[] = [
  {
    id: "vercel",
    label: "Vercel",
    mark: "vercel",
    issuerNames: ["Vercel"],
    groupIds: ["web"],
  },
  {
    id: "semrush",
    label: "Semrush",
    mark: "semrush",
    issuerNames: ["Semrush"],
    groupIds: ["web"],
  },
  {
    id: "microsoft",
    label: "Microsoft",
    mark: "microsoft",
    issuerNames: ["Microsoft"],
    groupIds: ["systems-networking"],
  },
  {
    id: "comptia",
    label: "CompTIA",
    mark: "comptia",
    issuerNames: ["CompTIA"],
    groupIds: ["systems-networking"],
  },
  {
    id: "unitrends",
    label: "Unitrends",
    mark: "unitrends",
    issuerNames: ["Unitrends"],
    groupIds: ["vendor-tools"],
  },
  {
    id: "datto",
    label: "Datto",
    mark: "datto",
    issuerNames: ["Datto, Inc."],
    groupIds: ["vendor-tools"],
  },
  {
    id: "barracuda",
    label: "Barracuda",
    mark: "barracuda",
    issuerNames: ["Barracuda"],
    groupIds: ["vendor-tools"],
  },
  {
    id: "faa",
    label: "FAA Safety Team",
    mark: "faa",
    issuerNames: ["FAA Safety Team Aviation Learning Center"],
    groupIds: ["drone-operations"],
  },
  {
    id: "linkedin-learning",
    label: "LinkedIn Learning",
    mark: "linkedin",
    issuerNames: ["LinkedIn"],
    groupIds: ["drone-operations"],
  },
];

export const credentialGroups: CredentialGroup[] = [
  {
    id: "web",
    label: "Web / Vercel / SEO",
    detail: "Web, Vercel, and SEO training records.",
    credentialLabels: [
      "Next.js Pages Router Fundamentals",
      "Next.js App Router Fundamentals",
      "Next.js SEO Fundamentals",
      "React Foundations for Next.js",
      "PPC Fundamentals Exam",
      "Content Marketing Fundamentals Exam",
      "Technical SEO Exam",
      "Local SEO Exam",
      "Mobile SEO Exam",
      "Backlink Management Exam",
      "Keyword Research Exam",
      "SEO Fundamentals Exam",
      "Content Marketing and SEO Fundamentals Exam",
      "Role of Content Exam",
    ],
  },
  {
    id: "systems-networking",
    label: "Systems & Networking",
    detail: "Networking and hardware fundamentals.",
    credentialLabels: [
      "Microsoft Technology Associate: Networking Fundamentals",
      "CompTIA A+",
      "CompTIA Network+",
    ],
  },
  {
    id: "vendor-tools",
    label: "Vendor Tools",
    detail: "Backup, recovery, and security service training.",
    credentialLabels: [
      "Unitrends Certified Associate (UCA)",
      "Datto Technical Specialist I",
      "Datto Technical Specialist II",
      "Barracuda SignNow",
      "Barracuda Web Security Service Certified Engineer",
      "Barracuda Email Security Service Certified Engineer",
    ],
  },
  {
    id: "drone-operations",
    label: "Drone Operations",
    detail: "FAA drone coursework completed in 2020.",
    credentialLabels: [
      "Part 107 Small Unmanned Aircraft Systems Initial",
      "Part 107 Small Unmanned Aircraft Systems Recurrent",
      "Commercial Drone Pilot: CFR Part 107 Explained",
      "Cert Prep: FAA Part 107 Commercial Drone License",
    ],
  },
];

export const proudSystemsRoles: ProudRole[] = [
  {
    id: "macromedica-system-administrator",
    title: "System Administrator",
    organization: "Macromedica Dominicana",
    detail:
      "Managed databases, Windows server infrastructure, directory services, telephony, VPN access, virtualization, cabling, and core office infrastructure.",
  },
  {
    id: "neveroff-disaster-recovery-engineer",
    title: "Disaster Recovery Engineer",
    organization: "Never Off Technology",
    detail:
      "Installed, supported, and troubleshot disaster recovery, high availability, business continuity, virtualization, backup appliances, restores, and security workflows.",
  },
  {
    id: "brox-system-administrator",
    title: "IT Systems Administrator",
    organization: "Brox Industries",
    detail:
      "Owned daily infrastructure checks, server health, network access, backups, endpoint security, scheduled updates, snapshots, and manufacturing systems support.",
  },
];

export const githubRepositories: GithubRepository[] = [
  {
    name: "world-of-vanilla",
    href: "https://github.com/Joe-Simo/world-of-vanilla",
    description:
      "Archival Next.js reconstruction of World of Vanilla, a World of Warcraft community site originally built in 2019.",
    kind: "Public repo",
    source: "github.com/Joe-Simo/world-of-vanilla",
    homepage: "https://joesimo.com/blog/world-of-vanilla-2019-restored",
    meta: ["github", "public repo", "TypeScript", "Next.js"],
    visibility: "public",
  },
  {
    name: "get-it-in-writing",
    href: "https://github.com/Joe-Simo/get-it-in-writing",
    description:
      "Checks what an official page actually promises and gets the gap confirmed in writing.",
    kind: "Public repo",
    source: "github.com/Joe-Simo/get-it-in-writing",
    homepage: "https://resilient-salamander-937.convex.site",
    meta: ["github", "public repo", "TypeScript", "Convex"],
    visibility: "public",
  },
  {
    name: "paradox-webmcp",
    href: "https://github.com/Joe-Simo/paradox-webmcp",
    description:
      "Deterministic temporal correctness testing for human-agent WebMCP applications.",
    kind: "Public repo",
    source: "github.com/Joe-Simo/paradox-webmcp",
    homepage: "https://www.paradoxwebmcp.com",
    meta: ["github", "public repo", "TypeScript", "WebMCP"],
    visibility: "public",
  },
  {
    name: "larder",
    href: "https://github.com/Joe-Simo/larder",
    description:
      "The kitchen memory Alexa+ is missing: an MCP server for a household's pantry, recipes, cart and confirmed orders",
    kind: "Public repo",
    source: "github.com/Joe-Simo/larder",
    homepage: "https://larder-pi-six.vercel.app",
    meta: ["github", "public repo", "TypeScript", "MCP"],
    visibility: "public",
  },
  {
    name: "undercard",
    href: "https://github.com/Joe-Simo/undercard",
    description:
      "Book the undercard your city actually wants. Show briefs from the Qloo taste graph.",
    kind: "Public repo",
    source: "github.com/Joe-Simo/undercard",
    homepage: "https://undercard-phi.vercel.app",
    meta: ["github", "public repo", "TypeScript", "Qloo"],
    visibility: "public",
  },
  {
    name: "places-along",
    href: "https://github.com/Joe-Simo/places-along",
    description:
      "Stops along a route (coffee, EV charging, food, rest), answered two ways with Geoapify: an MCP agent and a typed OpenAPI client, side by side.",
    kind: "Public repo",
    source: "github.com/Joe-Simo/places-along",
    homepage: "https://places-along.vercel.app",
    meta: ["github", "public repo", "TypeScript", "Geoapify"],
    note: "Approved for a EUR 300 award, Geoapify Open Geospatial Program, Oct 2026.",
    visibility: "public",
  },
  {
    name: "goblins-os",
    href: "https://github.com/Joe-Simo/goblins-os",
    description:
      "Goblins OS - all-Rust Fedora-bootc, macOS-quality Linux desktop",
    kind: "Public repo",
    source: "github.com/Joe-Simo/goblins-os",
    meta: ["github", "public repo", "Rust"],
    visibility: "public",
  },
  {
    name: "skills",
    href: "https://github.com/Joe-Simo/skills",
    description:
      "Community Agent Skills by joe-simo, including a Vercel Geist design-system skill for polished UI and companion routing.",
    kind: "Public repo",
    source: "github.com/Joe-Simo/skills",
    homepage: "https://joesimo.com",
    meta: [
      "github",
      "public repo",
      "agent skills",
      "Vercel Geist",
    ],
    visibility: "public",
  },
  {
    name: "grok-financial-services",
    href: "https://github.com/Joe-Simo/grok-financial-services",
    description:
      "Grok-adapted Anthropic financial services skills, agents, and tools with FMP/Robinhood integration. Includes skill-creator for custom Grok finance skills.",
    kind: "Public repo",
    source: "github.com/Joe-Simo/grok-financial-services",
    meta: ["github", "public repo"],
    visibility: "public",
  },
  {
    name: "financial-services",
    href: "https://github.com/Joe-Simo/financial-services",
    description: "Public GitHub fork visible on Joe Simo's GitHub profile.",
    kind: "Public fork",
    source: "github.com/Joe-Simo/financial-services",
    meta: ["github", "public fork"],
    visibility: "public",
  },
  {
    name: "joesimo",
    href: "https://github.com/Joe-Simo/joesimo",
    description:
      "Public TypeScript repository for joesimo.com and the current portfolio surface.",
    kind: "Public repo",
    source: "github.com/Joe-Simo/joesimo",
    meta: ["github", "public repo", "TypeScript", "Next.js"],
    visibility: "public",
  },
  {
    name: "love-presentation",
    href: "https://github.com/Joe-Simo/love-presentation",
    description:
      "Funny private slideshow links for suspiciously perfect couples.",
    kind: "Public repo",
    source: "github.com/Joe-Simo/love-presentation",
    homepage: "https://lovepresentation.com",
    meta: ["github", "public repo", "TypeScript", "Next.js"],
    visibility: "public",
  },
  {
    name: "joe-simo-pet",
    href: "https://github.com/Joe-Simo/joe-simo-pet",
    description:
      "Public MIT package for Joe Simo's Codex pet assets and package metadata.",
    kind: "Public repo",
    source: "github.com/Joe-Simo/joe-simo-pet",
    meta: ["github", "public repo", "MIT"],
    visibility: "public",
  },
  {
    name: "openai-agents-js",
    href: "https://github.com/Joe-Simo/openai-agents-js",
    description:
      "Public GitHub fork described as a lightweight framework for multi-agent workflows and voice agents.",
    kind: "Public fork",
    source: "github.com/Joe-Simo/openai-agents-js",
    homepage: "https://openai.github.io/openai-agents-js/",
    meta: ["github", "public fork", "agent workflow"],
    visibility: "public",
  },
];

export const featuredWork: WorkArtifact = {
  label: "Product work",
  title: "sim0.com",
  detail:
    "sim0 is a public product surface for browser-first workflow, visible system state, and interface decisions close to the work.",
  href: sim0Link.href,
  actionLabel: "Open sim0",
  iconKey: "appWindow",
  signal: ["Joe", "method", "interface"],
  media: sim0Media,
};

export const sim0ProofPoints = [
  {
    id: "preview",
    code: "01",
    label: "Preview state",
    visibleLabel: "Resolving preview entry",
    title: "The product exposes state instead of hiding it.",
    detail:
      "The capture shows preview resolution in the open, so the user can see what the system is preparing.",
    lens: "breakage",
    action: "find",
    readout: "Find the stuck state before adding another control.",
    sourceLabel: "Interface still",
    x: 60,
    y: 34,
    zoom: { x: 60, y: 34 },
    phase: "breakage",
    prompt: "Find the broken product signal.",
    finding: "The interface is resolving preview entry state in public view.",
    interfaceDecision:
      "Make the stuck state readable before asking the user to trust the next action.",
    completionLabel: "Broken state found",
    hotspot: { x: 60, y: 34, zoomX: 60, zoomY: 34 },
  },
  {
    id: "runtime",
    code: "02",
    label: "Runtime",
    visibleLabel: "SSR wiring",
    title: "Runtime work stays close to the interface.",
    detail:
      "The capture points to entry runtime and SSR wiring without turning the page into an implementation dump.",
    lens: "signals",
    action: "trace",
    readout: "Trace runtime context next to the surface it affects.",
    sourceLabel: "Interface still",
    x: 45,
    y: 62,
    zoom: { x: 45, y: 62 },
    phase: "signal",
    prompt: "Trace runtime and SSR handoff.",
    finding: "Runtime context sits near the surface it affects.",
    interfaceDecision:
      "Keep system handoff visible where the interface decision is made.",
    completionLabel: "Runtime signal traced",
    hotspot: { x: 45, y: 62, zoomX: 45, zoomY: 62 },
  },
  {
    id: "api",
    code: "03",
    label: "Runtime context",
    visibleLabel: "Runtime context",
    title: "Runtime context is visible.",
    detail:
      "The editor surface keeps runtime context and preview state in the same working field.",
    lens: "signals",
    action: "trace",
    readout: "Keep runtime context visible while the work moves.",
    sourceLabel: "Interface still",
    x: 25,
    y: 83,
    zoom: { x: 25, y: 83 },
    phase: "handoff",
    prompt: "Trace runtime context.",
    finding: "Runtime context stays in the same working field as preview state.",
    interfaceDecision:
      "Avoid hiding local state behind a second screen when the work depends on it.",
    completionLabel: "Local context traced",
    hotspot: { x: 25, y: 83, zoomX: 25, zoomY: 83 },
  },
  {
    id: "ship",
    code: "04",
    label: "Ship",
    visibleLabel: "Ship",
    title: "Shipping stays visible.",
    detail:
      "The right-side project panel starts with a clear Ship action, keeping the release decision in view.",
    lens: "surface",
    action: "ship",
    readout: "Make the release action easy to find at the moment it matters.",
    sourceLabel: "Interface still",
    x: 88,
    y: 11,
    zoom: { x: 88, y: 11 },
    phase: "surface",
    prompt: "Surface the shipping decision.",
    finding: "The Ship action is visible at the edge of the active project panel.",
    interfaceDecision:
      "Put the release action where the working state can justify it.",
    completionLabel: "Shipping action found",
    hotspot: { x: 88, y: 11, zoomX: 88, zoomY: 11 },
  },
  {
    id: "changes",
    code: "05",
    label: "Changes",
    visibleLabel: "Staged changes",
    title: "Change state remains inspectable.",
    detail:
      "The workspace shows repository and change context without padding a case study around it.",
    lens: "surface",
    action: "ship",
    readout: "Expose change state so the next decision is not a guess.",
    sourceLabel: "Interface still",
    x: 88,
    y: 72,
    zoom: { x: 88, y: 72 },
    phase: "ship",
    prompt: "Confirm the shipped change.",
    finding: "Repository and change state remain inspectable at the release edge.",
    interfaceDecision:
      "Show what changed before asking for confidence.",
    completionLabel: "Case signal complete",
    hotspot: { x: 88, y: 72, zoomX: 88, zoomY: 72 },
  },
] as const satisfies readonly InvestigationStep[];

export const sim0InvestigationCase = {
  slug: "sim0",
  title: "Find the stuck point. Trace the state. Ship the change.",
  hook: "Find what is stuck. Trace the state. Ship the change.",
  emotionalStake:
    "When state is hidden, people guess. This case shows the stuck point, follows the state, and lands the decision in the workspace.",
  humanStake: {
    blockedPerson: "A builder trying to understand why the preview has not moved yet.",
    confusion:
      "Preview state, runtime handoff, local context, release action, and changed files can feel like separate rooms.",
    madeVisible:
      "The workspace keeps those states together, then makes the next action visible.",
    whyItMatters:
      "When the stuck point is readable, the person doing the work can decide instead of guessing.",
  },
  premise:
    "Review one real sim0 workflow through three actions: find, trace, ship.",
  outcome:
    "The completed workflow shows how hidden product state becomes a readable shipped interface.",
  artifact: sim0CurrentEditorMedia,
  actions: [
    {
      id: "find",
      label: "Find",
      hook: "Find the stuck state before adding another control.",
      primaryProofPointId: "preview",
      supportingProofPointIds: [],
      completionLabel: "Stuck point found",
    },
    {
      id: "trace",
      label: "Trace",
      hook: "Trace runtime context where the workspace can use it.",
      primaryProofPointId: "runtime",
      supportingProofPointIds: ["api"],
      completionLabel: "Signal traced",
    },
    {
      id: "ship",
      label: "Ship",
      hook: "Ship with release and change state still visible.",
      primaryProofPointId: "ship",
      supportingProofPointIds: ["changes"],
      completionLabel: "Changes ready",
    },
  ],
  machineStates: [
    {
      id: "find",
      label: "Find",
      title: "Stuck preview state",
      detail:
        "Start by locating the unresolved state before the interface asks for confidence.",
      proofPointIds: ["preview"],
      mediaId: "sim0-machine-find",
      accent: "fault",
    },
    {
      id: "trace",
      label: "Trace",
      title: "Runtime path",
      detail:
        "Follow the handoff states that explain why the preview is behaving that way.",
      proofPointIds: ["runtime", "api"],
      mediaId: "sim0-machine-trace",
      accent: "signal",
    },
    {
      id: "ship",
      label: "Ship",
      title: "Release action and changes",
      detail:
        "Keep the decision point and change state visible at the edge of the workspace.",
      proofPointIds: ["ship", "changes"],
      mediaId: "sim0-machine-ship",
      accent: "proof",
    },
    {
      id: "receipt",
      label: "Receipt",
      title: "Changes ready",
      detail:
        "The workflow resolves after all five checkpoints are inspected.",
      proofPointIds: ["preview", "runtime", "api", "ship", "changes"],
      mediaId: "sim0-machine-surface",
      accent: "live",
    },
  ],
  proofMedia: sim0MachineProofMedia,
  steps: sim0ProofPoints,
  signature: {
    label: "Route receipt",
    title: "Changes ready.",
    detail:
      "The stuck point, runtime state, local context, release action, and change state resolve into one readable workspace.",
    requiredStepIds: ["preview", "runtime", "api", "ship", "changes"],
  },
} as const satisfies InvestigationCase;

export const workArtifacts: WorkArtifact[] = [featuredWork];

export const proofItems: ProofItem[] = [
  {
    id: "joe-identity",
    label: "Identity",
    claim: "Joe Simo, Devsigner, based in FL.",
    proofType: "identity",
    sourceLabel: "Joe",
    media: profileMedia,
    crop: {
      aspectRatio: "1 / 1",
      objectPosition: "50% 42%",
    },
  },
  {
    id: "method-background",
    label: "Method",
    claim:
      "Support work taught where software breaks. Telematics Engineering gave the signal base.",
    detail:
      "The working method is simple: find the break, read the signal, make the next action visible.",
    proofType: "background",
    sourceLabel: "Method",
  },
  {
    id: "current-work",
    label: "Product work",
    claim: "sim0.com is a public product surface.",
    detail:
      "The interface still shows preview state, runtime context, ship action, and change staging.",
    proofType: "artifact",
    sourceLabel: "Interface still",
    href: sim0Link.href,
    media: sim0Media,
    crop: {
      aspectRatio: "16 / 10",
      objectPosition: "50% 50%",
    },
  },
];

export const projectCaseStudies: ProjectCaseStudy[] = [
  {
    slug: "sim0",
    code: "W01",
    title: "sim0",
    started: {
      label: "Sep 2025",
      sortKey: "2025-09-06",
      sourceLabel: "Repository created",
    },
    role: "Designed and built the product interface",
    methodStage: "surface",
    schemaType: "SoftwareApplication",
    applicationCategory: "DeveloperApplication",
    summary:
      "A browser workspace for previewing, editing, and reviewing an app.",
    evidence: [
      "Browser app import and preview",
      "Visual editing tied to source changes",
      "Public site at sim0.com",
    ],
    assets: [
      {
        id: "sim0-hero-crop",
        captionId: "sim0-working-surface",
        label: "Hero workspace crop",
        claimIds: ["sim0-preview", "sim0-runtime", "sim0-ship"],
        media: sim0HeroCropMedia,
        sourcePath: "project/sim0",
        treatment: "hero",
      },
      {
        id: "sim0-editor-artifact",
        captionId: "sim0-working-surface",
        label: "Ship review capture",
        claimIds: ["sim0-preview", "sim0-runtime", "sim0-ship"],
        media: sim0Media,
        sourcePath: "project/sim0",
        treatment: "hero",
      },
      {
        id: "sim0-ship-surface",
        captionId: "sim0-working-surface",
        label: "App editor capture",
        claimIds: ["sim0-preview", "sim0-runtime", "sim0-ship"],
        media: sim0ShipSurfaceMedia,
        sourcePath: "project/sim0",
        treatment: "hero",
      },
      {
        id: "sim0-current-editor",
        captionId: "sim0-working-surface",
        label: "Editor workspace capture",
        claimIds: ["sim0-preview", "sim0-runtime", "sim0-ship"],
        media: sim0CurrentEditorMedia,
        sourcePath: "project/sim0",
        treatment: "hero",
      },
    ],
    links: [sim0Link],
    status: "Pre-launch product",
    sourcePath: "project/sim0",
    tier: "featured",
    story: {
      signal:
        "A running app, preview state, and source changes sit in the same workspace.",
      problem:
        "Interface work slows down when the running product and code changes live in separate tools.",
      constraint:
        "The public case shows the editor workflow without exposing private implementation details.",
      approach: [
        "Import a real repo and run the app in the browser.",
        "Keep visual edits, local context, and source changes in one workspace.",
        "Show the code diff next to the decision to ship.",
      ],
      outcome:
        "The workflow connects the running product to editable source code.",
    },
    humanStake: {
      blockedPerson: "A builder waiting for a preview to explain what changed.",
      confusion:
        "Preview, local context, and staged changes can be split across tools.",
      madeVisible:
        "The editor keeps preview and change state together.",
      whyItMatters:
        "The next decision is easier when the running app and the code change are visible together.",
    },
    miniWorld: {
      hook: "Review the editor workflow from preview to source changes.",
      humanStake: {
        blockedPerson: "A builder waiting for a preview to explain what changed.",
        confusion:
          "Preview, local context, and staged changes can be split across tools.",
        madeVisible:
          "The editor keeps preview and change state together.",
        whyItMatters:
          "The next decision is easier when the running app and the code change are visible together.",
      },
      media: sim0MachineProofMedia,
      panels: [
        {
          id: "problem-scene",
          label: "Problem",
          title: "The preview needs context.",
          body:
            "The preview is useful when nearby context explains what changed.",
          assetId: "sim0-current-editor",
          mediaId: "sim0-machine-find",
          captionId: "sim0-working-surface",
          claimIds: ["sim0-preview"],
          evidenceStatus: "local-proof",
        },
        {
          id: "proof-operation",
          label: "Operate",
          title: "The workflow is inspectable.",
          body:
            "Local context and preview state stay visible in the same product view.",
          mediaId: "sim0-route-replay",
          captionId: "sim0-working-surface",
          claimIds: ["sim0-runtime", "sim0-preview"],
          evidenceStatus: "local-proof",
        },
        {
          id: "decision-moment",
          label: "Decision",
          title: "The ship action has context.",
          body:
            "Staged changes remain visible where the product asks for a decision.",
          assetId: "sim0-current-editor",
          mediaId: "sim0-machine-ship",
          captionId: "sim0-working-surface",
          claimIds: ["sim0-ship"],
          evidenceStatus: "local-proof",
        },
        {
          id: "outcome",
          label: "Receipt",
          title: "Changes ready.",
          body:
            "Preview, local context, ship action, and staged changes resolve into one reviewable workflow.",
          mediaId: "sim0-machine-surface",
          captionId: "sim0-working-surface",
          claimIds: ["sim0-preview", "sim0-runtime", "sim0-ship"],
          evidenceStatus: "local-proof",
        },
      ],
    },
    proofCaptions: {
      "sim0-working-surface": {
        eyebrow: "Capture",
        title: "Editor workspace",
        detail:
          "Preview, edit, review, and ship from one browser workspace.",
        sourceLabel: "Interface still",
        evidenceStatus: "local-proof",
      },
    },
    completedRoute: {
      label: "Result",
      title: "What changed",
      detail:
        "sim0 shows a running app, visual editing, and source changes in one browser workspace.",
    },
    safeClaimIds: ["sim0-preview", "sim0-runtime", "sim0-ship"],
    proofMode: "operated",
    proofSummary:
      "Browser workspace for previewing an imported app, editing the UI, and reviewing source changes.",
    homepageFeature: {
      rank: 1,
      mediaAssetIds: ["sim0-hero-crop", "sim0-editor-artifact"],
      thumbnailMedia: sim0WorkThumbMedia,
      treatment: "operated-surface",
    },
  },
  {
    slug: "love-presentation",
    code: "W02",
    title: "Love Presentation",
    started: {
      label: "May 2026",
      sortKey: "2026-05-22",
      sourceLabel: "GitHub repository created",
    },
    role: "Built the Next.js slideshow app",
    methodStage: "surface",
    schemaType: "SoftwareApplication",
    applicationCategory: "EntertainmentApplication",
    summary: "A tiny app for private slideshow links.",
    evidence: [
      "Live site at lovepresentation.com",
      "Public MIT GitHub repo",
      "Lightweight animated presentation flow",
      "No account, uploads, or database in the public product flow",
    ],
    assets: [
      {
        id: "love-presentation-home",
        captionId: "love-presentation-home",
        label: "Homepage capture",
        claimIds: ["love-presentation-live", "love-presentation-repo"],
        media: lovePresentationHomeMedia,
        sourcePath: "project/love-presentation",
        treatment: "hero",
      },
    ],
    links: [lovePresentationLink, lovePresentationRepoLink],
    status: "Open source",
    sourcePath: "project/love-presentation",
    tier: "case",
    story: {
      signal:
        "A small form creates a shareable slideshow link.",
      problem:
        "The app needs to show the joke, the controls, and the output without making someone create an account.",
      constraint:
        "The public case uses the live site, public repo metadata, and a public-safe homepage capture.",
      approach: [
        "Put the form and sample deck in the first screen.",
        "Keep the public flow account-free.",
        "Use the public repo and live page as the proof.",
      ],
      outcome:
        "The site lets someone make and share a private slideshow link from one page.",
    },
    proofCaptions: {
      "love-presentation-home": {
        eyebrow: "Live site",
        title: "Homepage",
        detail:
          "The first screen shows the form controls and slideshow preview together.",
        sourceLabel: "Live site snapshot",
        evidenceStatus: "local-proof",
      },
    },
    completedRoute: {
      label: "Result",
      title: "What changed",
      detail:
        "Love Presentation turns a small form into a shareable slideshow page.",
    },
    safeClaimIds: ["love-presentation-live", "love-presentation-repo"],
    proofMode: "specimen",
    proofSummary:
      "Live homepage capture and public repo metadata show the slideshow app as a shipped public project.",
    homepageFeature: {
      rank: 5,
      mediaAssetIds: ["love-presentation-home"],
      thumbnailMedia: lovePresentationWorkThumbMedia,
      treatment: "site-snapshot",
    },
  },
  {
    slug: "astrosimo",
    code: "W03",
    title: "Astrosimo",
    started: {
      label: "Feb 2026",
      sortKey: "2026-02-15",
      sourceLabel: "Repository created",
    },
    role: "Built iOS planning and guidance screens",
    methodStage: "surface",
    schemaType: "SoftwareApplication",
    applicationCategory: "LifestyleApplication",
    summary:
      "An iOS stargazing app with night planning, verified capture, and live sky guidance screens.",
    evidence: [
      "Official product site at astrosimo.com",
      "Verified capture flow",
      "Night planner screen",
      "Live sky guidance screen",
    ],
    assets: [
      {
        id: "astrosimo-signal-strip",
        captionId: "astrosimo-release-strip",
        label: "Release screenshot strip",
        claimIds: ["astrosimo-release", "astrosimo-guidance"],
        media: astrosimoSignalStripMedia,
        sourcePath: "project/astrosimo",
        treatment: "hero",
      },
      {
        id: "astrosimo-verified",
        captionId: "astrosimo-verified",
        label: "Verified capture",
        claimIds: ["astrosimo-release"],
        media: astrosimoVerifiedCaptureMedia,
        sourcePath: "project/astrosimo",
        treatment: "strip",
      },
      {
        id: "astrosimo-planner",
        captionId: "astrosimo-planner",
        label: "Night planner",
        claimIds: ["astrosimo-planning"],
        media: astrosimoNightPlannerMedia,
        sourcePath: "project/astrosimo",
        treatment: "strip",
      },
      {
        id: "astrosimo-guidance",
        captionId: "astrosimo-guidance",
        label: "Live guidance",
        claimIds: ["astrosimo-guidance"],
        media: astrosimoLiveGuidanceMedia,
        sourcePath: "project/astrosimo",
        treatment: "strip",
      },
    ],
    links: [astrosimoLink],
    status: "iOS app",
    sourcePath: "project/astrosimo",
    tier: "case",
    story: {
      signal:
        "Astrosimo turns sky planning into phone-sized guidance.",
      problem:
        "A planning app has to compress time, location, verification, and live guidance into small mobile screens.",
      constraint:
        "The public case uses owned release screenshots and avoids private app-store or service data.",
      approach: [
        "Show verified capture as the trust point.",
        "Keep planning and live guidance adjacent.",
        "Let the release strip carry the story from verified capture to guidance.",
      ],
      outcome:
        "The screenshots show the app moving from planning to live guidance.",
    },
    humanStake: {
      blockedPerson: "A person trying to plan a night outside from a phone.",
      confusion:
        "Verification, timing, planning, and guidance can feel disconnected when each screen asks for trust separately.",
      madeVisible:
        "The screenshots connect verified capture, night planning, and live guidance.",
      whyItMatters:
        "A small screen has to make the next outdoor decision clear.",
    },
    miniWorld: {
      hook: "Verify, plan, then follow the sky guidance screen.",
      humanStake: {
        blockedPerson: "A person trying to plan a night outside from a phone.",
        confusion:
          "Verification, timing, planning, and guidance can feel disconnected when each screen asks for trust separately.",
        madeVisible:
          "The screenshots connect verified capture, night planning, and live guidance.",
        whyItMatters:
          "A small screen has to make the next outdoor decision clear.",
      },
      media: [astrosimoReleaseReelMedia],
      panels: [
        {
          id: "problem-scene",
          label: "Problem",
          title: "The phone has to carry trust.",
          body:
            "Night planning becomes confusing when verification and guidance are split across separate moments.",
          assetId: "astrosimo-verified",
          captionId: "astrosimo-verified",
          claimIds: ["astrosimo-release"],
          evidenceStatus: "local-proof",
        },
        {
          id: "proof-operation",
          label: "Operate",
          title: "The screenshot strip shows the flow.",
          body:
            "Owned captures move from verified state to planning and live guidance.",
          mediaId: "astrosimo-release-reel",
          captionId: "astrosimo-release-strip",
          claimIds: ["astrosimo-release", "astrosimo-planning"],
          evidenceStatus: "local-proof",
        },
        {
          id: "decision-moment",
          label: "Decision",
          title: "Planning and guidance stay adjacent.",
          body:
            "The mobile screens keep planning and guidance close enough to make the next action clear.",
          assetId: "astrosimo-planner",
          captionId: "astrosimo-planner",
          claimIds: ["astrosimo-planning"],
          evidenceStatus: "local-proof",
        },
        {
          id: "outcome",
          label: "Receipt",
          title: "A mobile flow, not a feature list.",
          body:
            "The public case stays limited to owned release captures: verified state, planning, and live guidance.",
          assetId: "astrosimo-guidance",
          captionId: "astrosimo-guidance",
          claimIds: ["astrosimo-guidance"],
          evidenceStatus: "local-proof",
        },
      ],
    },
    proofCaptions: {
      "astrosimo-release-strip": {
        eyebrow: "Release screenshots",
        title: "Release screenshot strip",
        detail:
          "Verified capture, night planning, and live guidance are shown together.",
        sourceLabel: "Release reel",
        evidenceStatus: "local-proof",
      },
      "astrosimo-verified": {
        eyebrow: "Verification",
        title: "Verified capture",
        detail: "The screen provides the trust state for capture.",
        sourceLabel: "Release still",
        evidenceStatus: "local-proof",
      },
      "astrosimo-planner": {
        eyebrow: "Planning",
        title: "Night planner",
        detail: "The planning screen shows the app as a mobile decision tool.",
        sourceLabel: "Planning still",
        evidenceStatus: "local-proof",
      },
      "astrosimo-guidance": {
        eyebrow: "Guidance",
        title: "Live guidance",
        detail: "The guidance screen completes the mobile flow.",
        sourceLabel: "Guidance still",
        evidenceStatus: "local-proof",
      },
    },
    completedRoute: {
      label: "Result",
      title: "What changed",
      detail:
        "Astrosimo shows verification, planning, and guidance as a compact mobile product.",
    },
    safeClaimIds: [
      "astrosimo-release",
      "astrosimo-planning",
      "astrosimo-guidance",
    ],
    proofMode: "reel",
    proofSummary:
      "Verified capture, night planning, and live guidance shown through owned mobile screenshots.",
    homepageFeature: {
      rank: 3,
      mediaAssetIds: [
        "astrosimo-signal-strip",
        "astrosimo-verified",
        "astrosimo-planner",
        "astrosimo-guidance",
      ],
      thumbnailMedia: astrosimoWorkThumbMedia,
      treatment: "mobile-strip",
    },
  },
  {
    slug: "garden0",
    code: "W04",
    title: "garden0",
    started: {
      label: "May 2026",
      sortKey: "2026-05-10",
      sourceLabel: "Repository created",
    },
    role: "Built Unity game screens and web landing",
    methodStage: "surface",
    schemaType: "VideoGame",
    summary:
      "A game project with Unity work, mobile controls, release checks, and a web landing page.",
    evidence: [
      "Unity menu capture",
      "Landing page capture",
      "Browser preview capture",
      "Progress log with lint, build, iOS export, and mobile checks",
    ],
    assets: [
      {
        id: "garden0-unity",
        captionId: "garden0-unity",
        label: "Unity menu",
        claimIds: ["garden0-unity", "garden0-playable"],
        media: garden0UnityMedia,
        sourcePath: "project/garden0",
        treatment: "hero",
      },
      {
        id: "garden0-landing",
        captionId: "garden0-landing",
        label: "Landing page",
        claimIds: ["garden0-public-page"],
        media: garden0LandingMedia,
        sourcePath: "project/garden0",
        treatment: "supporting",
      },
      {
        id: "garden0-preview",
        captionId: "garden0-preview",
        label: "Browser preview",
        claimIds: ["garden0-playable"],
        media: garden0PreviewMedia,
        sourcePath: "project/garden0",
        treatment: "strip",
      },
    ],
    links: [],
    status: "Game prototype",
    sourcePath: "project/garden0",
    tier: "case",
    story: {
      signal:
        "garden0 moves from a landing page into a playable browser preview.",
      problem:
        "A game project needs both a public entry point and a playable client.",
      constraint:
        "The public case is limited to owned captures and progress evidence from the project folder.",
      approach: [
        "Show the landing page as the entry point.",
        "Show the Unity menu and gameplay capture.",
        "Keep browser preview evidence tied to the same game project.",
      ],
      outcome:
        "The case carries a small game from public page to playable preview.",
    },
    humanStake: {
      blockedPerson: "A player who needs to know whether the world is more than a landing page.",
      confusion:
        "A game can look public before the playable client is visible.",
      madeVisible:
        "The progression moves from landing capture to Unity client and browser preview.",
      whyItMatters:
        "For a game, the interface promise only matters when the world can be entered.",
    },
    miniWorld: {
      hook: "Move from the public garden page into the playable client.",
      humanStake: {
        blockedPerson: "A player who needs to know whether the world is more than a landing page.",
        confusion:
          "A game can look public before the playable client is visible.",
        madeVisible:
          "The progression moves from landing capture to Unity client and browser preview.",
        whyItMatters:
          "For a game, the interface promise only matters when the world can be entered.",
      },
      media: [garden0ProgressionReelMedia],
      panels: [
        {
          id: "problem-scene",
          label: "Problem",
          title: "The landing page has to lead somewhere.",
          body:
            "The landing capture sets the outside face, but the case needs a playable client behind it.",
          assetId: "garden0-landing",
          captionId: "garden0-landing",
          claimIds: ["garden0-public-page"],
          evidenceStatus: "local-proof",
        },
        {
          id: "proof-operation",
          label: "Operate",
          title: "The reel crosses into the client.",
          body:
            "Owned captures move from public page to Unity and browser preview.",
          mediaId: "garden0-progression-reel",
          captionId: "garden0-unity",
          claimIds: ["garden0-unity", "garden0-playable"],
          evidenceStatus: "local-proof",
        },
        {
          id: "decision-moment",
          label: "Decision",
          title: "The playable client carries the case.",
          body:
            "The Unity capture carries the case because it shows the project as a game client.",
          assetId: "garden0-unity",
          captionId: "garden0-unity",
          claimIds: ["garden0-unity", "garden0-playable"],
          evidenceStatus: "local-proof",
        },
        {
          id: "outcome",
          label: "Receipt",
          title: "Landing to gameplay stays connected.",
          body:
            "The result is a small authored progression from public page to playable evidence.",
          assetId: "garden0-preview",
          captionId: "garden0-preview",
          claimIds: ["garden0-playable"],
          evidenceStatus: "local-proof",
        },
      ],
    },
    proofCaptions: {
      "garden0-unity": {
        eyebrow: "Playable capture",
        title: "Unity menu",
        detail: "The Unity capture shows the game client.",
        sourceLabel: "Playable capture",
        evidenceStatus: "local-proof",
      },
      "garden0-landing": {
        eyebrow: "Landing page",
        title: "Landing page",
        detail: "The landing capture shows the outside face of the game project.",
        sourceLabel: "Landing still",
        evidenceStatus: "local-proof",
      },
      "garden0-preview": {
        eyebrow: "Browser preview",
        title: "Browser preview",
        detail: "The preview capture shows the game running in a browser.",
        sourceLabel: "Browser preview",
        evidenceStatus: "local-proof",
      },
    },
    completedRoute: {
      label: "Result",
      title: "What changed",
      detail:
        "garden0 shows the public page, Unity client, and browser preview as one game project.",
    },
    safeClaimIds: [
      "garden0-unity",
      "garden0-playable",
      "garden0-public-page",
    ],
    proofMode: "reel",
    proofSummary:
      "Unity gameplay and landing captures show the project moving from public page to playable client.",
    homepageFeature: {
      rank: 2,
      mediaAssetIds: ["garden0-unity", "garden0-landing"],
      thumbnailMedia: garden0WorkThumbMedia,
      treatment: "progression-strip",
    },
  },
  {
    slug: "next-flights",
    code: "W06",
    title: "Next Flights",
    started: {
      label: "Oct 2024",
      sortKey: "2024-10-31",
      sourceLabel: "First local git commit",
    },
    role: "Flight tracking application",
    methodStage: "signals",
    schemaType: "SoftwareApplication",
    applicationCategory: "TravelApplication",
    summary:
      "A flight tracking app with search, maps, CMS-backed content, and typed application structure.",
    evidence: [
      "README lists real-time tracking, search, maps, and CMS",
      "Owned product artwork",
      "Typed Next.js application structure",
    ],
    assets: [
      {
        id: "next-flights-overview",
        captionId: "next-flights-overview",
        label: "Product overview",
        claimIds: ["next-flights-product", "next-flights-maps"],
        media: nextFlightsOverviewMedia,
        sourcePath: "project/next-flights",
        treatment: "hero",
      },
      {
        id: "next-flights-cta",
        captionId: "next-flights-cta",
        label: "Interface artwork",
        claimIds: ["next-flights-product"],
        media: nextFlightsCtaMedia,
        sourcePath: "project/next-flights",
        treatment: "supporting",
      },
    ],
    links: [],
    status: "Flight app",
    sourcePath: "project/next-flights",
    tier: "supporting",
    story: {
      signal:
        "Next Flights combines search, maps, boards, and typed routes.",
      problem:
        "Flight tracking depends on live data shape, routing, search, and map context.",
      constraint:
        "The public page can show owned artwork and repo evidence but not live service credentials.",
      approach: [
        "Use product artwork to show the visual direction.",
        "Describe the typed application structure without exposing secrets.",
        "Treat the case as product anatomy: artwork, routes, search, and map context.",
      ],
      outcome:
        "The case shows a product structure built around search, maps, and route boundaries.",
    },
    proofCaptions: {
      "next-flights-overview": {
        eyebrow: "Product anatomy",
        title: "Product overview",
        detail:
          "Owned artwork represents the flight tracking product shape.",
        sourceLabel: "Product anatomy",
        evidenceStatus: "local-proof",
      },
      "next-flights-cta": {
        eyebrow: "Interface artwork",
        title: "Interface artwork",
        detail: "The supporting artwork shows the public-facing visual system.",
        sourceLabel: "Interface artwork",
        evidenceStatus: "local-proof",
      },
    },
    completedRoute: {
      label: "Result",
      title: "What changed",
      detail:
        "Next Flights shows app structure, search, maps, and owned product artwork.",
    },
    safeClaimIds: ["next-flights-product", "next-flights-maps"],
    proofMode: "anatomy",
    proofSummary:
      "Owned artwork and repo structure show search, map, board, and API boundaries without exposing live tokens.",
  },
  {
    slug: "grimgreen-channel-watch",
    code: "W07",
    title: "GrimmGreen Channel Watch",
    started: {
      label: "Dec 2025",
      sortKey: "2025-12-19",
      sourceLabel: "First local git commit",
    },
    role: "Public reachability monitor",
    methodStage: "signals",
    schemaType: "SoftwareApplication",
    applicationCategory: "UtilitiesApplication",
    summary:
      "A tiny dashboard that checks whether public channel URLs look reachable, without requiring a platform token.",
    evidence: [
      "Public URL fetch and page classification",
      "Server status route",
      "Polling dashboard with rate-limit state",
    ],
    assets: [],
    links: [],
    status: "Dashboard project",
    sourcePath: "project/grimgreen-watch",
    tier: "specimen",
    story: {
      signal:
        "GrimmGreen Channel Watch is a narrow reachability utility.",
      problem:
        "A small dashboard needs to report whether public channel URLs look reachable without relying on a platform token.",
      constraint:
        "There is no public dashboard media in the current asset set, so the case stays text-first.",
      approach: [
        "Classify public URL fetch responses.",
        "Expose server status and polling state.",
        "Keep the public case narrow until dashboard media exists.",
      ],
      outcome:
        "The case remains a small utility record for reachability, polling, and status routes.",
      limitation:
        "Visual proof is intentionally limited until a real dashboard capture is added.",
    },
    proofCaptions: {
      "grimgreen-specimen": {
        eyebrow: "Utility flow",
        title: "Reachability flow",
        detail:
          "The case is shown as a factual system flow until dashboard media exists.",
        sourceLabel: "Process trace",
        evidenceStatus: "needs-media",
      },
    },
    completedRoute: {
      label: "Result",
      title: "What changed",
      detail:
        "GrimmGreen documents a small utility for reachability, polling, and status-route structure.",
    },
    safeClaimIds: ["grimgreen-reachability", "grimgreen-status"],
    proofMode: "specimen",
    proofSummary:
      "Reachability classification, polling, and status routes shown as a factual system flow until dashboard media exists.",
  },
  {
    slug: "royal-shell",
    code: "W08",
    title: "Royal Shell",
    started: {
      label: "Apr 2025",
      sortKey: "2025-04-02",
      sourceLabel: "Local project directory date",
    },
    role: "Signature generator utility",
    methodStage: "surface",
    schemaType: "SoftwareApplication",
    applicationCategory: "BusinessApplication",
    summary:
      "A real-estate signature generator with Royal Shell and Golden Ocala modes.",
    evidence: [
      "Next.js app",
      "Signature type selector",
      "Royal Shell fallback logo asset",
    ],
    assets: [
      {
        id: "royal-shell-logo",
        captionId: "royal-shell-logo",
        label: "Brand asset",
        claimIds: ["royal-shell-signature", "royal-shell-brand"],
        media: royalShellLogoMedia,
        sourcePath: "project/royal-shell",
        treatment: "hero",
      },
    ],
    links: [],
    status: "Tool project",
    sourcePath: "project/royal-shell",
    tier: "specimen",
    story: {
      signal:
        "Royal Shell turns brand-specific signature requirements into a focused utility.",
      problem:
        "Email signature work breaks when brand assets, modes, and paste behavior drift apart.",
      constraint:
        "The public case can show the app and brand asset without exposing private account data.",
      approach: [
        "Keep signature mode selection explicit.",
        "Use fallback logo assets where the generated signature needs stability.",
        "Represent the case as a narrow business utility, not a broad platform.",
      ],
      outcome:
        "The utility shows a practical brand workflow with limited public media.",
    },
    proofCaptions: {
      "royal-shell-logo": {
        eyebrow: "Brand asset",
        title: "Brand asset",
        detail:
          "The fallback logo asset anchors the signature generator without exposing private account data.",
        sourceLabel: "Brand utility still",
        evidenceStatus: "local-proof",
      },
    },
    completedRoute: {
      label: "Result",
      title: "What changed",
      detail:
        "Royal Shell documents a focused signature workflow with brand assets and utility behavior.",
    },
    safeClaimIds: ["royal-shell-signature", "royal-shell-brand"],
    proofMode: "specimen",
    proofSummary:
      "Signature modes and fallback brand assets are shown as a focused utility.",
  },
  {
    slug: "signature-copier",
    code: "W09",
    title: "Signature0",
    started: {
      label: "Apr 2026",
      sortKey: "2026-04-20",
      sourceLabel: "Local project directory date",
    },
    role: "Email design and sending for agencies",
    methodStage: "breakage",
    schemaType: "SoftwareApplication",
    applicationCategory: "UtilitiesApplication",
    summary:
      "Email design and sending for agencies, with a brand system and visual canvas per client.",
    evidence: [
      "Official product site at signature0.com",
      "Earlier signature copying utility captured below",
      "App capture",
      "Outlook-oriented image and paste workflow assets",
      "Mobile and desktop review captures",
    ],
    assets: [
      {
        id: "signature-copier-app",
        captionId: "signature-copier-app",
        label: "Application capture",
        claimIds: ["signature-paste", "signature-outlook"],
        media: signatureCopierMedia,
        sourcePath: "project/signature-copier",
        treatment: "hero",
      },
    ],
    links: [signature0Link],
    status: "Live product",
    sourcePath: "project/signature-copier",
    tier: "specimen",
    story: {
      signal:
        "Signature0 started from a real signature paste failure and grew into email design and sending for agencies.",
      problem:
        "Email signatures can look correct in source form and still fail when pasted into Outlook.",
      constraint:
        "The case uses owned captures and avoids account-specific mail data.",
      approach: [
        "Treat paste behavior as the broken state.",
        "Prepare signature assets for the real target app.",
        "Keep the workflow narrow enough to be reliable.",
      ],
      outcome:
        "The original utility was built around a real copy/paste interface break. Signature0 is now email design and sending for agencies.",
    },
    proofCaptions: {
      "signature-copier-app": {
        eyebrow: "Earlier utility",
        title: "Application capture",
        detail:
          "The capture shows a utility shaped around real email signature paste behavior.",
        sourceLabel: "Signature utility",
        evidenceStatus: "local-proof",
      },
    },
    completedRoute: {
      label: "Result",
      title: "What changed",
      detail:
        "Signature0 began as a small utility built around a real copy/paste interface break and is now email design and sending for agencies.",
    },
    safeClaimIds: ["signature-paste", "signature-outlook"],
    proofMode: "specimen",
    proofSummary:
      "Paste-workflow specimen: owned capture and Outlook-oriented assets show a narrow real-world utility path.",
  },
  {
    slug: "printer-scripts",
    code: "W10",
    title: "Printer Scripts",
    started: {
      label: "Apr 2025",
      sortKey: "2025-04-04",
      sourceLabel: "Local project directory date",
    },
    role: "Cross-platform provisioning utility",
    methodStage: "breakage",
    schemaType: "SoftwareApplication",
    applicationCategory: "UtilitiesApplication",
    summary:
      "Windows and macOS printer installation scripts with administrative checks, service setup, local queues, and fallback drivers.",
    evidence: [
      "macOS command script",
      "Windows batch script",
      "Cross-platform installation flow",
    ],
    assets: [],
    links: [],
    status: "Automation utility",
    sourcePath: "project/printer-scripts",
    tier: "specimen",
    story: {
      signal:
        "Printer Scripts turns provisioning failure into a redacted, cross-platform flow.",
      problem:
        "Printer setup can fail across operating systems, permissions, drivers, and local queue state.",
      constraint:
        "The public case must not reveal private network details, office-specific values, or internal endpoints.",
      approach: [
        "Show the installation flow rather than sensitive configuration.",
        "Keep macOS and Windows paths visible as a process record.",
        "Redact the parts that belong to a private environment.",
      ],
      outcome:
        "The case remains useful as a provisioning specimen without leaking sensitive setup details.",
      limitation:
        "No private IPs, office values, or internal network details appear publicly.",
    },
    proofCaptions: {
      "printer-redacted-flow": {
        eyebrow: "Redacted specimen",
        title: "Provisioning flow",
        detail:
          "The installer is represented as a redacted flow so private network details stay private.",
        sourceLabel: "Redacted process trace",
        evidenceStatus: "redacted",
      },
    },
    completedRoute: {
      label: "Result",
      title: "What changed",
      detail:
        "Printer Scripts documents setup flow while protecting sensitive details.",
    },
    safeClaimIds: ["printer-macos", "printer-windows", "printer-redacted"],
    proofMode: "specimen",
    proofSummary:
      "Windows and macOS installers are represented by flow steps, not private network details.",
  },
  {
    slug: "chesslm",
    code: "W05",
    title: "ChessLM",
    started: {
      label: "Feb 2026",
      sortKey: "2026-02-10",
      sourceLabel: "Repository created",
    },
    role: "Chess training product",
    methodStage: "signals",
    schemaType: "SoftwareApplication",
    applicationCategory: "EducationalApplication",
    summary:
      "A chess training product built as a Next.js web app, with a training workspace and a 3D board.",
    evidence: [
      "Official product site at chesslm.com",
      "Next.js web/backend and classic training workspace",
      "3D WebGL board",
      "Gateway-first production API boundary",
      "Classical chess and Chess960 support",
    ],
    assets: [
      {
        id: "chesslm-3d-board",
        captionId: "chesslm-3d-board",
        label: "3D board",
        claimIds: ["chesslm-3d-board", "chesslm-board"],
        media: chessLmBoardMedia,
        sourcePath: "project/chesslm",
        treatment: "hero",
      },
      {
        id: "chesslm-workspace",
        captionId: "chesslm-workspace",
        label: "Training workspace",
        claimIds: ["chesslm-web", "chesslm-training"],
        media: chessLmWorkspaceMedia,
        sourcePath: "project/chesslm",
        treatment: "supporting",
      },
    ],
    links: [chessLmLink],
    status: "Training product",
    sourcePath: "project/chesslm",
    tier: "case",
    story: {
      signal:
        "ChessLM carries one training product across a web workspace and a 3D board.",
      problem:
        "A chess training product has to keep reasoning, board state, and client targets aligned.",
      constraint:
        "The public case uses owned captures and keeps provider secrets server-side.",
      approach: [
        "Use the web workspace for training.",
        "Use the 3D board for play.",
        "Keep board state consistent between the workspace and the board.",
      ],
      outcome:
        "The case shows the same training product across the workspace and the board.",
    },
    humanStake: {
      blockedPerson: "A player trying to connect coaching, board state, and the next move.",
      confusion:
        "Training gets noisy when reasoning, board state, and client target feel like separate products.",
      madeVisible:
        "The reel connects the web workspace and the 3D board.",
      whyItMatters:
        "A player should be able to follow the lesson without wondering which surface owns the state.",
    },
    miniWorld: {
      hook: "Carry one training product from the web workspace onto the 3D board.",
      humanStake: {
        blockedPerson: "A player trying to connect coaching, board state, and the next move.",
        confusion:
          "Training gets noisy when reasoning, board state, and client target feel like separate products.",
        madeVisible:
          "The reel connects the web workspace and the 3D board.",
        whyItMatters:
          "A player should be able to follow the lesson without wondering which surface owns the state.",
      },
      media: [chessLmTrainingReelMedia],
      panels: [
        {
          id: "problem-scene",
          label: "Problem",
          title: "Training state has to stay aligned.",
          body:
            "The browser workspace shows the reasoning, and the board client has to carry the same state.",
          assetId: "chesslm-workspace",
          captionId: "chesslm-workspace",
          claimIds: ["chesslm-web", "chesslm-training"],
          evidenceStatus: "local-proof",
        },
        {
          id: "proof-operation",
          label: "Operate",
          title: "The product carries across surfaces.",
          body:
            "The training reel moves from workspace context onto the 3D board without exposing provider secrets.",
          mediaId: "chesslm-training-reel",
          captionId: "chesslm-3d-board",
          claimIds: ["chesslm-3d-board", "chesslm-web"],
          evidenceStatus: "local-proof",
        },
        {
          id: "decision-moment",
          label: "Decision",
          title: "The board carries the same state.",
          body:
            "The 3D board capture shows where training turns into play.",
          assetId: "chesslm-3d-board",
          captionId: "chesslm-3d-board",
          claimIds: ["chesslm-3d-board", "chesslm-board"],
          evidenceStatus: "local-proof",
        },
        {
          id: "outcome",
          label: "Receipt",
          title: "One product, workspace to board.",
          body:
            "The case shows a training product moving between the browser workspace and the 3D board while secrets stay server-side.",
          assetId: "chesslm-3d-board",
          captionId: "chesslm-3d-board",
          claimIds: ["chesslm-3d-board", "chesslm-training"],
          evidenceStatus: "local-proof",
        },
      ],
    },
    proofCaptions: {
      "chesslm-3d-board": {
        eyebrow: "3D board",
        title: "3D board",
        detail:
          "The board capture shows the 3D WebGL board in the ChessLM web app.",
        sourceLabel: "Training capture",
        evidenceStatus: "local-proof",
      },
      "chesslm-workspace": {
        eyebrow: "Training workspace",
        title: "Training workspace",
        detail:
          "The workspace capture shows the browser training app for the same product.",
        sourceLabel: "Workspace capture",
        evidenceStatus: "local-proof",
      },
    },
    completedRoute: {
      label: "Result",
      title: "What changed",
      detail:
        "ChessLM connects a web workspace and a 3D board while keeping secrets out of the client.",
    },
    safeClaimIds: ["chesslm-3d-board", "chesslm-web", "chesslm-training"],
    proofMode: "reel",
    proofSummary:
      "Web workspace and 3D board captures show the same product in training and play.",
    homepageFeature: {
      rank: 4,
      mediaAssetIds: ["chesslm-workspace", "chesslm-3d-board"],
      thumbnailMedia: chessLmWorkThumbMedia,
      treatment: "training-strip",
    },
  },
];

const workTierOrder: Record<WorkTier, number> = {
  featured: 0,
  case: 1,
  supporting: 2,
  specimen: 3,
};

const projectProofModeOrder: Record<ProjectProofMode, number> = {
  operated: 0,
  reel: 1,
  anatomy: 2,
  specimen: 3,
};

function compareProjectProofOrder(
  left: PublicProjectCaseStudy,
  right: PublicProjectCaseStudy,
) {
  const tierOrder = workTierOrder[left.tier] - workTierOrder[right.tier];

  if (tierOrder !== 0) {
    return tierOrder;
  }

  const miniWorldOrder = Number(!left.miniWorld) - Number(!right.miniWorld);

  if (miniWorldOrder !== 0) {
    return miniWorldOrder;
  }

  const proofModeOrder =
    projectProofModeOrder[left.proofMode] -
    projectProofModeOrder[right.proofMode];

  if (proofModeOrder !== 0) {
    return proofModeOrder;
  }

  const homepageRankOrder =
    (left.homepageFeature?.rank ?? Number.POSITIVE_INFINITY) -
    (right.homepageFeature?.rank ?? Number.POSITIVE_INFINITY);

  if (homepageRankOrder !== 0) {
    return homepageRankOrder;
  }

  const assetOrder = right.assets.length - left.assets.length;

  if (assetOrder !== 0) {
    return assetOrder;
  }

  return (
    right.started.sortKey.localeCompare(left.started.sortKey) ||
    left.title.localeCompare(right.title)
  );
}

export function orderPublicProjectCaseStudies(
  projects: readonly PublicProjectCaseStudy[],
) {
  return [...projects].sort(compareProjectProofOrder);
}

export const projectCaseStudiesPublic: PublicProjectCaseStudy[] =
  orderPublicProjectCaseStudies(
    projectCaseStudies.map(({ assets, sourcePath, ...project }) => ({
      ...project,
      assets: assets.map(({ sourcePath: assetSourcePath, ...asset }) => ({
        ...asset,
        sourceLabel: publicSourceLabel(assetSourcePath),
      })),
      sourceLabel: publicSourceLabel(sourcePath),
    })),
  );

export function getPublicProjectCaseStudy(slug: string) {
  return projectCaseStudiesPublic.find((project) => project.slug === slug);
}

export const homepageProjectSlugs = [
  "sim0",
  "garden0",
  "astrosimo",
  "chesslm",
  "love-presentation",
  "next-flights",
] as const;

const homepageProjectSlugSet = new Set<string>(homepageProjectSlugs);

export function isHomepageProject(
  project: Pick<PublicProjectCaseStudy, "slug">,
) {
  return homepageProjectSlugSet.has(project.slug);
}

type StoryboardSourceProject = Pick<
  ProjectCaseStudy,
  | "completedRoute"
  | "proofCaptions"
  | "safeClaimIds"
  | "story"
  | "storyboard"
  | "summary"
> & {
  assets: readonly Pick<
    EvidenceAsset,
    "captionId" | "claimIds" | "id" | "treatment"
  >[];
};

function buildStoryboardPanel(input: {
  id: ProjectStoryboardPanelId;
  label: string;
  title: string;
  body: string;
  assetId?: string;
  mediaId?: string;
  captionId?: string;
  claimIds?: string[];
  evidenceStatus?: EvidenceStatus;
}): ProjectStoryboardPanel {
  const panel: ProjectStoryboardPanel = {
    id: input.id,
    label: input.label,
    title: input.title,
    body: input.body,
    claimIds: input.claimIds?.length ? input.claimIds : [],
  };

  if (input.assetId) {
    panel.assetId = input.assetId;
  }

  if (input.mediaId) {
    panel.mediaId = input.mediaId;
  }

  if (input.captionId) {
    panel.captionId = input.captionId;
  }

  if (input.evidenceStatus) {
    panel.evidenceStatus = input.evidenceStatus;
  }

  return panel;
}

export function storyboardForProject(
  project: StoryboardSourceProject,
): ProjectStoryboardPanel[] {
  if (project.storyboard?.length) {
    return project.storyboard;
  }

  const primaryAsset = project.assets[0];
  const secondaryAsset = project.assets[1] ?? primaryAsset;
  const finalAsset =
    project.assets.find((asset) => asset.treatment === "hero") ??
    project.assets[project.assets.length - 1] ??
    primaryAsset;

  const statusFor = (captionId?: string) =>
    captionId ? project.proofCaptions[captionId]?.evidenceStatus : undefined;
  const safeClaims = project.safeClaimIds.slice(0, 3);
  const operationClaims = secondaryAsset?.claimIds.length
    ? secondaryAsset.claimIds
    : safeClaims;
  const outcomeClaims = finalAsset?.claimIds.length
    ? finalAsset.claimIds
    : safeClaims;

  return [
    buildStoryboardPanel({
      id: "problem-scene",
      label: "Problem Scene",
      title: "Where the route gets stuck",
      body: project.story.problem,
      assetId: primaryAsset?.id,
      captionId: primaryAsset?.captionId,
      claimIds: primaryAsset?.claimIds.length ? primaryAsset.claimIds : safeClaims,
      evidenceStatus: statusFor(primaryAsset?.captionId),
    }),
    buildStoryboardPanel({
      id: "proof-operation",
      label: "Proof Operation",
      title: "How the signal is operated",
      body: project.story.approach.join(" "),
      assetId: secondaryAsset?.id,
      captionId: secondaryAsset?.captionId,
      claimIds: operationClaims,
      evidenceStatus: statusFor(secondaryAsset?.captionId),
    }),
    buildStoryboardPanel({
      id: "decision-moment",
      label: "Decision Moment",
      title: "What has to become visible",
      body: project.story.constraint,
      assetId: finalAsset?.id,
      captionId: finalAsset?.captionId,
      claimIds: outcomeClaims,
      evidenceStatus: statusFor(finalAsset?.captionId),
    }),
    buildStoryboardPanel({
      id: "outcome",
      label: "Outcome",
      title: project.completedRoute.title,
      body: project.completedRoute.detail,
      assetId: finalAsset?.id,
      captionId: finalAsset?.captionId,
      claimIds: outcomeClaims,
      evidenceStatus: statusFor(finalAsset?.captionId),
    }),
  ];
}

export function getProjectCaseStudy(slug: string) {
  return projectCaseStudies.find((project) => project.slug === slug);
}

export const archiveArtifacts: ArchiveArtifact[] = [
  {
    code: "A1",
    title: "SimoHost",
    body:
      "A surviving hosting-era mark from the years of domain names, web hosting, WordPress, e-commerce, SEO, and small-business sites.",
    sourceLabel: "Local logo archive",
    media: {
      kind: "artifact",
      src: "/media/archive/simohost-logo.webp",
      alt: "SimoHost circular globe logo",
      width: 512,
      height: 512,
      tone: "desaturated",
    },
  },
  {
    code: "A2",
    title: "World of Vanilla",
    body:
      "A fan/community web identity from the deleted-site archive. The current page keeps it as a design archive item, not as an active public project.",
    sourceLabel: "Local logo archive",
    media: {
      kind: "artifact",
      src: "/media/archive/world-of-vanilla-icon.webp",
      alt: "World of Vanilla circular gold logo",
      width: 511,
      height: 512,
      tone: "desaturated",
    },
  },
  {
    code: "A3",
    title: "World of Vanilla wordmark",
    body:
      "A compact surviving wordmark from the same community-site visual system.",
    sourceLabel: "Local logo archive",
    media: {
      kind: "artifact",
      src: "/media/archive/world-of-vanilla-logo.webp",
      alt: "World of Vanilla wordmark logo",
      width: 215,
      height: 100,
      tone: "desaturated",
    },
  },
  {
    code: "A4",
    title: "WoW Tournaments",
    body:
      "A tournament/community identity fragment from the old web archive. It documents the habit of making sites for fun, then moving on.",
    sourceLabel: "Local logo archive",
    media: {
      kind: "artifact",
      src: "/media/archive/wow-tourney-emblem.webp",
      alt: "WoW Tourney gold emblem",
      width: 512,
      height: 512,
      tone: "desaturated",
    },
  },
  {
    code: "A5",
    title: "Tournament wordmark",
    body:
      "A smaller surviving tournament logo from the same archived visual direction.",
    sourceLabel: "Local logo archive",
    media: {
      kind: "artifact",
      src: "/media/archive/wow-tournaments-logo.webp",
      alt: "WoW Tournaments wordmark logo",
      width: 221,
      height: 115,
      tone: "desaturated",
    },
  },
];

const communityPhotoFrames = [
  {
    alt: "Joe Simo with ThePrimeagen at React Miami 2026",
    height: 2200,
    title: "ThePrimeagen",
    width: 1781,
  },
  {
    alt: "Joe Simo with a React Miami attendee at La Tropical",
    height: 2200,
    title: "La Tropical",
    width: 1650,
  },
  {
    alt: "Joe Simo with a React Miami attendee in Miami",
    height: 2200,
    title: "Miami frame",
    width: 1650,
  },
  {
    alt: "Joe Simo with a React Miami attendee after hours",
    height: 2200,
    title: "After-hours frame",
    width: 1650,
  },
  {
    alt: "Joe Simo with a React Miami attendee near the expo floor",
    height: 2200,
    title: "Expo floor",
    width: 1650,
  },
  {
    alt: "Joe Simo with a React Miami attendee inside the conference room",
    height: 2200,
    title: "Conference selfie",
    width: 1650,
  },
  {
    alt: "Joe Simo with a React Miami attendee holding a sticker",
    height: 2200,
    title: "Sticker frame",
    width: 1650,
  },
  {
    alt: "Joe Simo with a React Miami attendee in a hallway",
    height: 2200,
    title: "Hallway frame",
    width: 1650,
  },
  {
    alt: "Joe Simo with a React Miami attendee at the event backdrop",
    height: 2200,
    title: "Backdrop portrait",
    width: 1650,
  },
  {
    alt: "Joe Simo with React Miami attendees in the audience",
    height: 2200,
    title: "Audience selfie",
    width: 1650,
  },
  {
    alt: "React Miami attendees seated in the conference room",
    height: 2200,
    title: "Front row",
    width: 1993,
  },
] as const;

export const communityArtifacts: CommunityArtifact[] =
  communityPhotoFrames.map((frame, index) => {
    const frameNumber = index + 1;
    const paddedFrameNumber = String(frameNumber).padStart(2, "0");

    return {
      code: `R${paddedFrameNumber}`,
      title: frame.title,
      body: "React Miami 2026 community photo selected by Joe.",
      sourceLabel: "Owned event photo",
      media: {
        kind: "artifact",
        src: `/media/community/joe-community-${paddedFrameNumber}.webp`,
        alt: frame.alt,
        width: frame.width,
        height: frame.height,
        tone: "desaturated",
      },
    };
  });

export const communityHighlights: CommunityArtifact[] = communityArtifacts;

export const blogPosts: readonly BlogPost[] = [
{
  "slug": "introducing-rivetport",
  "title": "Introducing Rivetport: keep your API contract, move your backend",
  "kicker": "Product launch",
  "summary": "Rivetport is my SaaS for teams moving to a new API while preserving the contract their existing integrations depend on. It brings review, testing, publication, and ongoing control into one workspace.",
  "excerpt": "A backend change can ripple through years of integrations. Rivetport helps teams manage that transition with clear decisions, testing before launch, and a way back. Here is the product, who it is for, and its Product Hunt GPT-6 Astra Challenge entry.",
  "publishedAt": "2026-09-13",
  "dateLabel": "September 13, 2026",
  "readingTime": "3 min read",
  "href": "/blog/introducing-rivetport",
  "videoHref": "https://youtu.be/O4DIuY28o1o",
  "videoLabel": "Watch the 58-second overview",
  "links": [
    {
      "href": "https://rivetport.com",
      "label": "Explore Rivetport"
    },
    {
      "href": "https://www.producthunt.com/products/rivetport?launch=rivetport",
      "label": "View the Product Hunt entry"
    }
  ],
  "heroMedia": {
    "kind": "artifact",
    "naturalAspect": true,
    "src": "/media/blog/introducing-rivetport/overview.png",
    "alt": "Rivetport product overview: keep the contract, make room for change.",
    "width": 1920,
    "height": 1080,
    "tone": "desaturated",
    "caption": "Preserve compatibility, manage the transition, and stay in control.",
    "sourceLabel": "Rivetport product overview"
  },
  "gallery": [
    {
      "kind": "artifact",
    "naturalAspect": true,
      "src": "/media/blog/introducing-rivetport/review.png",
      "alt": "Rivetport review overview: clear decisions and your approval.",
      "width": 1920,
      "height": 1080,
      "tone": "desaturated",
      "caption": "Bring API specifications together and review what needs to change.",
      "sourceLabel": "Rivetport product overview"
    },
    {
      "kind": "artifact",
    "naturalAspect": true,
      "src": "/media/blog/introducing-rivetport/control.png",
      "alt": "Rivetport operations overview: track requests, pause a connection, and return to a previous release.",
      "width": 1920,
      "height": 1080,
      "tone": "desaturated",
      "caption": "The transition continues after publication. Visibility and recovery remain part of the product.",
      "sourceLabel": "Rivetport product overview"
    }
  ],
  "facts": [
    {
      "label": "Product",
      "value": "Rivetport: API compatibility, managed."
    },
    {
      "label": "For",
      "value": "Teams modernizing read-only JSON APIs."
    },
    {
      "label": "Website",
      "value": "rivetport.com"
    },
    {
      "label": "Challenge",
      "value": "Entry submitted to the Product Hunt GPT-6 Astra Challenge."
    },
    {
      "label": "Launch date",
      "value": "Scheduled for September 18, 2026, at 12:01 a.m. Pacific / 3:01 a.m. Eastern."
    }
  ],
  "timeline": [
    {
      "label": "September 13, 2026",
      "value": "Submitted Rivetport to the GPT-6 Astra Challenge with a customer-focused product overview."
    },
    {
      "label": "September 18, 2026",
      "value": "The Product Hunt launch was scheduled to open at 12:01 a.m. Pacific / 3:01 a.m. Eastern."
    }
  ],
  "sections": [
    {
      "heading": "The backend changes. The integrations still matter.",
      "body": [
        "Replacing a backend is rarely just a decision about the backend. Other products, internal workflows, and customer integrations may already depend on the interface it exposes. A change that looks straightforward in one system can create work for every team connected to it.",
        "I created Rivetport around that problem. The goal is to help teams move forward while preserving the API contract their integrations rely on. Those existing connections represent time, trust, and working business processes. They deserve a deliberate transition."
      ]
    },
    {
      "heading": "A workspace for the transition",
      "body": [
        "Rivetport brings the current and replacement API specifications into one workspace. Teams can review compatibility changes, check the result, and decide what they are ready to publish.",
        "The customer stays in control of approval. The experience is organized around the decisions a team needs to make: what changes, whether the result meets expectations, and when to put it into use. It gives that work a shared home instead of leaving the transition scattered across disconnected steps."
      ]
    },
    {
      "heading": "Confidence before launch. Control afterward.",
      "body": [
        "Testing before publication is central to the workflow. A proposed change should be something a team can examine and check before relying on it.",
        "After launch, Rivetport provides request visibility, the ability to pause a connection, and a way to return to a previous release. Plans change, and upstream systems do too. Managing an API transition means keeping useful controls available after the initial release."
      ]
    },
    {
      "heading": "A focused starting point",
      "body": [
        "Rivetport is built for read-only JSON APIs, including catalog and reference-data use cases. It is not a promise to migrate every kind of API or automatically resolve every compatibility problem.",
        "Preserving a contract also depends on how a team connects its existing integrations. Using a new managed endpoint can require a configuration change. Teams should review the supported scope and connection requirements against their own situation before planning a migration."
      ]
    },
    {
      "heading": "Rivetport in the GPT-6 Astra Challenge",
      "body": [
        "I submitted Rivetport to the Product Hunt GPT-6 Astra Challenge on September 13. Its launch was scheduled for September 18, 2026, at 12:01 a.m. Pacific / 3:01 a.m. Eastern. This article records the pre-launch announcement and does not report a competition result.",
        "The short video introduces the SaaS through the customer problem, the workflow, and the benefits. You can watch it above, explore Rivetport, or open the Product Hunt entry."
      ]
    },
    {
      "heading": "Keep the contract. Move forward.",
      "body": [
        "If your team is planning a backend change, start with the integrations you cannot afford to overlook. Which contracts matter? What needs to stay compatible? What would make the transition easier to review and safer to operate?",
        "That is the work I want Rivetport to help with: less disruption, clearer decisions, and more control over the move to your next backend."
      ]
    }
  ],
  "tags": [
    "Rivetport",
    "SaaS",
    "API compatibility",
    "Product Hunt"
  ],
  "evidenceTitle": "The Rivetport product story.",
  "disclosure": {
    "title": "About the visuals",
    "body": "These are product-benefit graphics from the Rivetport overview video, not screenshots of customer activity. The video includes narration by elevenlabs.io."
  }
},
  {
    slug: "world-of-vanilla-2019-restored",
    title: "Rebuilding World of Vanilla: a 2019 WordPress site, restored in Next.js",
    kicker: "Archive restoration",
    summary:
      "I reopened a World of Warcraft community site I built in 2019 and reconstructed it as a production-quality Next.js archive, keeping its steel, gold, and Azeroth character while replacing the broken WordPress surface underneath.",
    excerpt:
      "World of Vanilla began as a WordPress community site during the road to WoW Classic. Seven years later, its backup still held the visual identity but not a working product. This is how I restored the archive, made every surviving route honest and usable, and gave it a modern local account system.",
    publishedAt: "2026-09-01",
    dateLabel: "September 1, 2026",
    readingTime: "6 min read",
    href: "/blog/world-of-vanilla-2019-restored",
    repository: {
      href: "https://github.com/Joe-Simo/world-of-vanilla",
      label: "Open the World of Vanilla repository",
    },
    heroMedia: {
      kind: "artifact",
      src: "/media/blog/world-of-vanilla/01-restored-home.jpg",
      alt: "Restored World of Vanilla homepage with a gryphon hero, steel archive panels, and gold interface accents",
      width: 1440,
      height: 1000,
      tone: "desaturated",
      caption:
        "The restored homepage at desktop width: the old identity survived, but the interface underneath is now a typed, responsive Next.js application.",
      sourceLabel: "World of Vanilla restoration",
    },
    gallery: [
      {
        kind: "artifact",
        src: "/media/blog/world-of-vanilla/02-mobile-home.jpg",
        alt: "World of Vanilla homepage adapted to a narrow mobile screen without horizontal overflow",
        width: 375,
        height: 812,
        tone: "desaturated",
        caption:
          "At phone width, the gryphon composition, headline, archive call to action, and section hierarchy remain intact.",
        sourceLabel: "Responsive browser verification",
      },
      {
        kind: "artifact",
        src: "/media/blog/world-of-vanilla/03-mobile-navigation.jpg",
        alt: "World of Vanilla mobile navigation drawer with archive routes and local account actions",
        width: 390,
        height: 844,
        tone: "desaturated",
        caption:
          "The mobile drawer keeps every archive route and the local account entry points accessible without flattening the site's personality.",
        sourceLabel: "Responsive browser verification",
      },
    ],
    facts: [
      {
        label: "Original project",
        value: "World of Vanilla: WordPress community site, 2019",
      },
      {
        label: "Restoration",
        value: "Next.js 16, React 19, TypeScript, Tailwind CSS 4",
      },
      {
        label: "Interface",
        value: "Customized shadcn/ui and Radix primitives",
      },
      {
        label: "Accounts",
        value: "Local email/password auth with secure sessions and SQLite",
      },
      {
        label: "Recovered",
        value: "News, guides, forum index, ClassiCast, artwork, and navigation",
      },
      {
        label: "Verification",
        value: "Lint, types, tests, production build, desktop and mobile browser QA",
      },
      {
        label: "Repository",
        value: "github.com/Joe-Simo/world-of-vanilla",
      },
    ],
    timeline: [
      {
        label: "2019",
        value:
          "Built World of Vanilla in WordPress while the community counted down to World of Warcraft Classic.",
      },
      {
        label: "Archive",
        value:
          "The backup preserved the logo, imagery, category structure, and visual direction, but not a dependable modern application.",
      },
      {
        label: "Rebuild",
        value:
          "Recreated the site in Next.js and TypeScript, preserving the original composition instead of turning it into a generic portfolio template.",
      },
      {
        label: "Repair",
        value:
          "Replaced dead archive affordances with real destinations or explicit recovered-summary and index-only states.",
      },
      {
        label: "Accounts",
        value:
          "Added a local Better Auth service, SQLite persistence, secure sessions, and complete signup, login, and logout states.",
      },
      {
        label: "Release",
        value:
          "Verified the production build at desktop, mobile, and 320-pixel widths, then published the reconstruction as a public archive repository.",
      },
    ],
    sections: [
      {
        heading: "A site from the road to Classic",
        body: [
          "World of Vanilla came from a very specific moment. In 2019, World of Warcraft Classic was still an approaching event, and the site was meant to feel like a community outpost on the road there: dark steel panels, warm gold signals, condensed headlines, guild chatter, guides, news, and ClassiCast episodes. It was not designed to disappear into WordPress defaults.",
          "When I reopened the backup years later, that identity was still visible in the assets. The working product was not. Templates, content records, and old platform assumptions no longer added up to a site someone could reliably navigate. The right restoration was not to imitate every broken edge of the backup. It was to preserve what made the site recognizable and rebuild the experience around it.",
        ],
      },
      {
        heading: "Preserving the visual argument",
        body: [
          "The rebuild keeps the parts that made World of Vanilla itself: the near-black texture, steel dividers, amber highlights, Warcraft-scale artwork, and typography that reads like a field report rather than a startup dashboard. The gryphon remains the first impression. News still feels like dispatches, ClassiCast still reads as a media rail, and community activity still looks like an index from a living forum.",
          "The implementation uses Next.js, TypeScript, Tailwind CSS, and customized shadcn/ui primitives. Those tools provide accessible behavior and production structure, but they stay subordinate to the old art direction. A generic component-library finish would have erased the reason to restore the site in the first place.",
        ],
      },
      {
        heading: "An honest archive instead of invented history",
        body: [
          "The backup did not include a complete post database, so the restoration does not pretend it did. Recovered news entries lead to real summary sections. Guide categories are labeled as recovered categories. Forum rows are clearly marked index only instead of masquerading as live discussions. Surviving ClassiCast episodes still open their original YouTube destinations.",
          "That distinction matters. A reconstruction should make the surviving material easier to experience without manufacturing content that never came back. Every visible affordance now either reaches a real route, reaches an existing anchor, or explains the archival limitation directly.",
        ],
      },
      {
        heading: "Local accounts, built as a real system",
        body: [
          "The original community framing needed account states, but a fake sign-in success screen would only reproduce the appearance of a product. The new version uses Better Auth on the Next.js server with email and password accounts, secure cookies, and a local SQLite database. The header, mobile drawer, dialogs, validation, pending states, errors, account menu, and logout path all share that real session state.",
          "Account data stays on the machine in an ignored .data directory. The repository contains an environment template, not credentials, and the server generates a persistent local secret when one is not configured. It is intentionally useful as a local archive without pretending to be a hosted community service.",
        ],
      },
      {
        heading: "Finishing means checking the interface",
        body: [
          "The last pass was not just a successful compile. I exercised signup, login, logout, invalid credentials, account menus, archive navigation, internal anchors, the mobile drawer, and the narrowest supported layout in a real browser. The 320-pixel view has no horizontal overflow, notification toasts no longer cover account controls, and the console finishes without warnings or errors.",
          "The repository is public now as an archive of two moments: the community site I wanted to make in 2019, and the product-engineering standard I expect from myself in 2026. I may not play World of Warcraft anymore, but this old site was worth finishing properly.",
        ],
      },
    ],
    tags: ["World of Warcraft", "WordPress", "Next.js", "TypeScript", "shadcn/ui", "archive"],
  },
  {
    slug: "all-gas-get-it-in-writing",
    title: "Get It in Writing: my Convex All Gas Hackathon entry",
    kicker: "Hackathon build log",
    summary:
      "Three days, one consumer app: paste the official page you're about to rely on, see what it actually promises, and get the gap confirmed in writing, by a real business, over real email. How it was built, filmed against production, and submitted.",
    excerpt:
      "Convex ran a hackathon with OpenAI, Firecrawl, and AgentMail: build an everyday app, not a developer tool. I built Get It in Writing: it reads a provider's official pages, separates real promises from reassuring language, and emails one precise question so the answer becomes proof you keep.",
    publishedAt: "2026-08-31",
    dateLabel: "August 31, 2026",
    readingTime: "7 min read",
    href: "/blog/all-gas-get-it-in-writing",
    repository: {
      href: "https://github.com/Joe-Simo/get-it-in-writing",
      label: "Open the Get It in Writing repository",
    },
    videoHref: "https://youtu.be/aXTCeEUKq5Q",
    videoLabel: "Watch the 90-second demo",
    heroMedia: {
      kind: "artifact",
      src: "/media/blog/all-gas-get-it-in-writing/04-proof-card.webp",
      alt: "Get It in Writing Proof Card reading 'Confirmed, with conditions' with a WRITTEN REPLY seal and both promises listed with their exact conditions",
      width: 1440,
      height: 900,
      tone: "desaturated",
      caption:
        "The artifact the whole product exists for: a written reply interpreted into a Proof Card, confirmed, with the sender's own hedge preserved as a condition.",
      sourceLabel: "resilient-salamander-937.convex.site",
    },
    gallery: [
      {
        kind: "artifact",
        src: "/media/blog/all-gas-get-it-in-writing/01-landing-ink.webp",
        alt: "Get It in Writing landing page: ink bleeding from the word 'probably.' in the headline Don't rely on probably, beside a private beta waitlist card",
        width: 1440,
        height: 900,
        tone: "desaturated",
        caption:
          "The landing: a WebGPU fluid sim rebuilt as ink that bleeds from the one word the product distrusts.",
        sourceLabel: "resilient-salamander-937.convex.site",
      },
      {
        kind: "artifact",
        src: "/media/blog/all-gas-get-it-in-writing/02-live-research.webp",
        alt: "A decision case titled Abode Malua Bay showing 'Your approval needed' after live research, with two decision boundaries extracted as critical requirements",
        width: 1440,
        height: 900,
        tone: "desaturated",
        caption:
          "The end of a real two-minute research run, filmed live: sources read, boundaries extracted, approval requested.",
        sourceLabel: "resilient-salamander-937.convex.site",
      },
      {
        kind: "artifact",
        src: "/media/blog/all-gas-get-it-in-writing/03-approval-gate.webp",
        alt: "The approval gate: a source-checked recipient, the exact drafted email, a checked review checkbox, and an armed Send this request button",
        width: 1440,
        height: 900,
        tone: "desaturated",
        caption:
          "The approval gate: one source-verified recipient, one exact message, and a send button that only the owner can arm.",
        sourceLabel: "resilient-salamander-937.convex.site",
      },
    ],
    facts: [
      {
        label: "Event",
        value: "Convex All Gas Hackathon, with OpenAI, Firecrawl & AgentMail",
      },
      {
        label: "Entry",
        value: "Get It in Writing: decision protection for everyday life",
      },
      {
        label: "Live product",
        value: "resilient-salamander-937.convex.site",
      },
      {
        label: "Realness",
        value: "A real hotel case, and a written reply that became a Proof Card",
      },
      {
        label: "Demo film",
        value: "92 seconds, 4K60, filmed entirely against production",
      },
      {
        label: "Submitted",
        value: "August 31, 2026, three weeks before the deadline",
      },
      {
        label: "Winners",
        value: "September 25, 2026",
      },
    ],
    timeline: [
      {
        label: "Aug 29",
        value:
          "Kickoff. The brief says everyday apps, not developer tools; I commit to the sentence 'Don't rely on probably.'",
      },
      {
        label: "Aug 30",
        value:
          "The pipeline goes real: Firecrawl reads official pages, OpenAI classifies against captured passages, AgentMail sends one approved email to a real hotel.",
      },
      {
        label: "Aug 30",
        value:
          "The ink stage lands: a WebGPU fluid solver reworked until ink bleeds from the word 'probably.' itself.",
      },
      {
        label: "Aug 31",
        value:
          "My own reply exposes an ingestion bug: HTML-only email arrived textless. Fixed by hydrating the stored thread before interpretation.",
      },
      {
        label: "Aug 31",
        value:
          "Public sign-ups close behind a waitlist; a shared demo wallet gives judges real cases without touching my API budgets.",
      },
      {
        label: "Aug 31",
        value:
          "The film: a virtual-clock rig renders 4K60 from production, narration rewritten twice until a stranger could follow it.",
      },
      {
        label: "Aug 31",
        value: "Submitted on vibeapps.dev, on the third attempt, after two opaque server errors.",
      },
    ],
    sections: [
      {
        heading: "The contest",
        body: [
          "Convex ran a three-week hackathon with OpenAI, Firecrawl, and AgentMail as sponsors: build a new full-stack app where Convex runs it, Firecrawl feeds it data, and AgentMail gives it an inbox. The judging criteria were refreshingly opinionated: everyday apps, not developer tools; sponsors doing real work, not sitting in the README; a live URL judges can open; and a demo video under three minutes that clicks through the real product.",
          "After Paradox, a testing tool for other developers, the constraint I gave myself was the opposite: build something my mom could need. The prize pool is $25,000 in cash and Codex credits, with winners announced September 25.",
        ],
      },
      {
        heading: "Don't rely on \"probably.\"",
        body: [
          "Websites are full of sentences that sound like promises. 'Free cancellation.' 'Pet friendly.' 'Connecting rooms available upon request.' People book, buy, and rent believing them, and discover at check-in that a feature listing is not a guarantee. Get It in Writing takes the page you're about to rely on and the things that must be true, then does what a careful person would do with an hour to spare: reads the provider's own site, marks each requirement as established, conditional, conflicting, or simply never promised (every verdict pinned to a verbatim quote), and, for the gap that matters, drafts one precise email to a source-verified official address.",
          "Nothing sends without the owner approving the exact recipient and wording. When the written answer comes back, it's interpreted requirement by requirement into a private Proof Card that preserves the answer, its exact conditions, and the original message. The sources stay monitored afterward: if the official page changes, both versions stay visible. Under the hood it's a fully reactive Convex app: realtime queries on every screen, a state machine on mutations and crons, HTTP actions receiving AgentMail webhooks.",
        ],
      },
      {
        heading: "A real hotel, a real reply",
        body: [
          "The rule I set on day one: nothing simulated. The demo wallet's cases are actual pipeline runs against a real hotel's website, and one case carries a genuine written reply. That honesty cost me repeatedly, in ways that turned into the best parts of the product. When I tried to seed a source-backed Proof Card, the classifier refused three of my phrasings because the official page didn't actually say what I claimed: scope mismatch, not established. I was being fact-checked by my own product, and it was right every time.",
          "The reply exposed a real bug, too. It was sent from Apple Mail as HTML-only, arrived with an empty text body, and got scored as unresponsive. The fix, converting HTML to readable text and hydrating the stored thread over the AgentMail API before interpretation, landed because I insisted on a real correspondent instead of a fixture. The re-interpreted verdict preserved the sender's own hedge as a condition: confirmed, 'as long as the service runs.'",
        ],
      },
      {
        heading: "Ink that bleeds from a word",
        body: [
          "The judging bar for design was my own: the landing had to feel inevitable, not templated. I started from an open-source WebGPU fluid solver and rebuilt it into something unrecognizable: a compute-shader ink simulation whose emitter is the rasterized mask of the word 'probably.' in the headline. The ink seeps out of the one word the product exists to distrust, and the cursor stirs it. Reduced motion gets a static seal, forced colors get a readable layout, and no-WebGPU browsers get a fallback chain that ends in a visible glyph.",
          "The same restraint shaped the product surfaces: paper tones, one cobalt accent, status stamps that read like a passport, and a Proof Card designed to feel like a document you'd keep, because that's the entire pitch.",
        ],
      },
      {
        heading: "Filming against production, again",
        body: [
          "The film rig from Paradox came back: the site runs under a virtual clock (requestAnimationFrame, timers, and Date.now all faked) advanced one tick per frame with a 4K screenshot piped into ffmpeg, so the film is a perfectly smooth 60fps recording of the real product. The research scene creates an actual case on camera and compresses a two-minute live pipeline run into eight seconds of timelapse. Nothing is a mockup; the wallet, the verdicts, and the reply on screen are all production data.",
          "The rig taught me two new lessons. Framer-motion entrances never finish under a fake clock, so every wallet card filmed as an invisible blank until I shot those scenes with prefers-reduced-motion emulated, a fallback the app already supported properly. And my first two narrations were wrong in ways only a viewer could tell me: the first listed everything the product doesn't do, the second described a process without ever saying what the app is. The final cut opens like a person talking: 'You're about to book a hotel. The website says free cancellation… probably.' My personal email appeared in one frame; it shipped blurred at the DOM level.",
        ],
      },
      {
        heading: "Locked doors, an open demo, and a stubborn submit button",
        body: [
          "A live app wired to my OpenAI, Firecrawl, and AgentMail accounts can't offer public sign-ups during judging, so account creation is refused at the server and the landing card became a rate-limited waitlist. Judges get a shared demo wallet instead: real cases, real Proof Cards, and the ability to run live research inside shared budgets, while sending, editing, and deleting stay with the owner. The wallet's meta case is my favorite flourish: I used the product on itself, asking the maker (me) to confirm in writing that cases stay private and nothing sends without approval.",
          "Submission was the only cliffhanger. The hackathon form threw two opaque server errors and one browser upload failure before the identical payload sailed through on the third complete attempt, an evening spent reading the judging platform's open-source code to prove my entry wasn't the problem. It's live now, attached to judging, with the video, the repo, and the judge credentials inside. Winners on September 25. Whatever happens, somewhere in a hotel's inbox there's a precise little email that turned 'probably' into proof, and that was the point.",
        ],
      },
    ],
    tags: ["Convex", "OpenAI", "Firecrawl", "AgentMail", "WebGPU", "hackathon"],
  },
  {
    slug: "webmcp-challenge-paradox",
    title: "Building Paradox for OpenAI's WebMCP Challenge",
    kicker: "Hackathon build log",
    summary:
      "Ten days, one entry: a testing tool for WebMCP apps that finds the race a human and an AI agent ship together, and proves the fix. How Paradox was built, filmed, reviewed by 22 agents, and submitted five days early.",
    excerpt:
      "OpenAI ran a 10-day WebMCP hackathon on Devpost. Instead of adding agent tools to an app, I built the testing tool every other entry would need: Paradox explores every ordering of a human-agent session and proves whether the fix survives all of them.",
    publishedAt: "2026-08-29",
    dateLabel: "August 29, 2026",
    readingTime: "7 min read",
    href: "/blog/webmcp-challenge-paradox",
    repository: {
      href: "https://github.com/Joe-Simo/paradox-webmcp",
      label: "Open the Paradox repository",
    },
    videoHref: "https://youtu.be/mBkLOa7VWFw",
    videoLabel: "Watch the 2-minute demo",
    heroMedia: {
      kind: "artifact",
      src: "/media/blog/webmcp-challenge-paradox/05-counterexample-focus.webp",
      alt: "Paradox counterexample view: the app approved a state nobody reviewed. $2,399 reviewed, $23,999 changed, $23,999 committed",
      width: 1440,
      height: 900,
      tone: "desaturated",
      caption:
        "The counterexample in focus: the agent reviewed $2,399, the human changed it to $23,999, and the unsafe tool committed it anyway.",
      sourceLabel: "paradoxwebmcp.com",
    },
    gallery: [
      {
        kind: "artifact",
        src: "/media/blog/webmcp-challenge-paradox/01-paradox-landing.webp",
        alt: "Paradox landing page: a WebGPU black hole behind the headline 'Your app will approve what nobody reviewed'",
        width: 1440,
        height: 900,
        tone: "desaturated",
        caption:
          "The landing at the moment the race commits: the only color that ever enters the WebGPU universe.",
        sourceLabel: "paradoxwebmcp.com",
      },
      {
        kind: "artifact",
        src: "/media/blog/webmcp-challenge-paradox/04-multiverse-finding.webp",
        alt: "Paradox exploration view showing 36 schedules, 27 counterexamples, and the shortest computed failure",
        width: 1440,
        height: 900,
        tone: "desaturated",
        caption:
          "Explore Futures: 36 schedules, 27 violating futures, and the shortest failure minimized to three operations.",
        sourceLabel: "paradoxwebmcp.com",
      },
      {
        kind: "artifact",
        src: "/media/blog/webmcp-challenge-paradox/06-verified-repair.webp",
        alt: "Paradox verification view: exact counterexample replay blocked with STATE_CHANGED and zero surviving counterexamples",
        width: 1440,
        height: 900,
        tone: "desaturated",
        caption:
          "Verify: the exact counterexample replayed against the guarded contract, blocked, STATE_CHANGED, zero survivors.",
        sourceLabel: "paradoxwebmcp.com",
      },
    ],
    facts: [
      {
        label: "Event",
        value: "The WebMCP Challenge by OpenAI, on Devpost",
      },
      {
        label: "Entry",
        value: "Paradox: a testing tool for WebMCP apps",
      },
      {
        label: "Live product",
        value: "paradoxwebmcp.com",
      },
      {
        label: "Engine result",
        value: "36 schedules, 27 counterexamples, 9 → 3 minimization",
      },
      {
        label: "Repair proof",
        value: "Exact replay blocked with STATE_CHANGED, 0 survivors",
      },
      {
        label: "Demo film",
        value: "2:00, 4K60, rendered entirely from the live product",
      },
      {
        label: "Submitted",
        value: "August 29, 2026, five days before the deadline",
      },
    ],
    timeline: [
      {
        label: "Day 1",
        value: "Challenge opens. I commit to a testing tool, not another agent demo.",
      },
      {
        label: "Days 2-3",
        value: "The Ledger lab and the deterministic explorer land: every number computed live.",
      },
      {
        label: "Days 4-5",
        value: "The observatory redesign: a WebGPU black hole where color only enters when the race commits.",
      },
      {
        label: "Day 6",
        value: "ChatGPT clean-room pass on production, including an improvised amount the site had never seen.",
      },
      {
        label: "Days 6-7",
        value: "The SDK ships with a fully automatic tier; the 4K60 film renders from a virtual clock.",
      },
      {
        label: "Final night",
        value: "A 22-agent adversarial review across nine dimensions; every confirmed finding fixed.",
      },
      {
        label: "Aug 29",
        value: "Video public, Devpost submitted, repo tagged and frozen for judging.",
      },
    ],
    sections: [
      {
        heading: "The challenge",
        body: [
          "OpenAI ran a 10-day hackathon on Devpost around WebMCP, the emerging W3C standard that lets a website register structured tools directly on the page, so an agent like ChatGPT can operate the same live application a human is using. Thousands of participants, judged on WebMCP leverage, execution, impact, and creativity.",
          "Most entries would add tools to an app. I went the other way: WebMCP creates a brand-new class of bug the moment two operators share one live state, and nobody had built the tool for it. Playwright tests your pages; agent evals test your prompts. Paradox tests what happens when a human and an AI agent act on the same state at the same time.",
        ],
      },
      {
        heading: "The race",
        body: [
          "The demo scenario is a real expense app. An agent inspects expense 481 at $2,399, version 7, and gets a version-bound review token. A human edits the amount to $23,999, version 8. The agent completes its review, and the intentionally unsafe implementation approves $23,999 against a review of $2,399. The agent was never wrong; the application's tool contract was.",
          "Paradox records those operations as semantic events and explores every ordering: 36 schedules, 27 of which violate the invariant, with the shortest failure minimized from 9 machine steps to 3 essential operations. Then it proves the fix, a version guard on the tool contract, by replaying the exact counterexample (blocked with STATE_CHANGED) and re-exploring the full model to zero surviving counterexamples. Every number on screen comes from a deterministic TypeScript model checker. No LLM decides what is safe.",
        ],
      },
      {
        heading: "Building with an AI trio",
        body: [
          "I directed three AI systems with different jobs. Codex was the primary engineering collaborator for the architecture, the domain model, and the original explorer. ChatGPT operated the product live through its real WebMCP surface, including a clean-room judging pass on production where I improvised an amount the site had never seen, proving the results are computed, not canned. Claude Code drove the observatory redesign, generalized the engine into an installable SDK with a fully automatic analysis tier, produced the film, and ran verification loops after every change.",
          "The division that mattered most was between the AI collaborators and the product itself: Paradox uses no model API at runtime. Agents built the tool; deterministic code decides correctness.",
        ],
      },
      {
        heading: "Filming a product that renders itself",
        body: [
          "The 2-minute demo is not a screen recording. The site runs under a virtual clock (requestAnimationFrame, timers, and Date.now all faked) advanced 16.67 milliseconds at a time, with a 4K screenshot captured on every tick and piped straight into ffmpeg. The result is a perfectly smooth 60fps film of the real product, regardless of how fast the machine renders WebGPU.",
          "The first cut ran 2:40 with long silent holds and whooshy transitions. I hated it, so it became a 2:00 keynote-style cut: narration nearly wall-to-wall, quiet dip-to-black act changes, a score built from Apple-licensed Final Cut Pro sound effects, and a QC gate that literally fails the build if any silence exceeds 3.5 seconds.",
        ],
      },
      {
        heading: "The 22-agent review",
        body: [
          "Before submitting, I turned the same adversarial mindset on my own project. Twenty-two review agents swept nine dimensions (the live site, WebMCP spec conformance, the SDK install path, every published code sample, the submission document, all six screenshots, repo hygiene, the test pipeline, and the video frame by frame), and every finding had to survive an independent verifier prompted to refute it.",
          "Twelve findings were confirmed and fixed, from a committed SDK bundle that would not load under Node ESM to an unstyled status label in the capability rail. The best catch was not even a finding: a stale dev server had been silently serving an old build to the end-to-end tests, which meant hours of green checkmarks had been validating yesterday's code. The whole suite was re-run against reality before the tag went on.",
        ],
      },
      {
        heading: "Submitted",
        body: [
          "Paradox went in on August 29, five days before the deadline. The video is public, the Devpost page is live, the repo is tagged webmcp-challenge-v1.0, and everything is frozen through judging. The entry closes on the sentence the whole project stands on: the agent is never the culprit; the tool contract is.",
          "Whatever the judges decide, the category feels real. The stale-read race ships in carts, bookings, refunds, and permissions the moment agents and humans share live state. Next up: more automatic hazard classes, broader invariant libraries, and CI integration, so any WebMCP app can explore its futures before its users do.",
        ],
      },
    ],
    tags: ["WebMCP", "OpenAI", "Devpost", "model checking", "Next.js", "hackathon"],
  },
  {
    slug: "vercel-v0-api-billing-bug-report",
    title: "The time I found a v0 API billing bug",
    kicker: "Responsible disclosure",
    summary:
      "A private report about successful v0 API calls missing from billing, the evidence I sent to Guillermo Rauch, and the v0 engineer who confirmed the fix.",
    excerpt:
      "I found successful v0 API calls through a custom MCP integration that were not showing up in my account billing. Instead of posting it publicly, I recorded proof, wrote a technical report, and sent it directly to Vercel.",
    publishedAt: "2026-06-01",
    dateLabel: "June 1, 2026",
    readingTime: "5 min read",
    href: "/blog/vercel-v0-api-billing-bug-report",
    videoHref: "https://www.youtube.com/watch?v=XnmyF2lmCP4&feature=youtu.be",
    videoLabel: "Open the private report video",
    heroMedia: {
      kind: "artifact",
      src: "/media/blog/v0-api-billing-bug/fix-confirmation.webp",
      alt: "Message from Ido Pesok confirming the v0 billing issue cause was identified and should be fixed",
      width: 1148,
      height: 1716,
      tone: "desaturated",
      caption:
        "The outcome: Vercel's v0 engineer confirmed they identified the cause and that it should be fixed.",
      sourceLabel: "Private disclosure thread",
    },
    gallery: [
      {
        kind: "artifact",
        src: "/media/blog/v0-api-billing-bug/private-video-followup.webp",
        alt: "Private message to Guillermo Rauch with a private YouTube proof video about the v0 API billing bug",
        width: 1290,
        height: 2133,
        tone: "desaturated",
        caption:
          "The proof video was kept private and shared with Vercel so the issue could be handled responsibly.",
        sourceLabel: "Private disclosure thread",
      },
      {
        kind: "artifact",
        src: "/media/blog/v0-api-billing-bug/guillermo-ido-intro.webp",
        alt: "Guillermo Rauch connects Joe Simo with Ido Pesok from v0",
        width: 1168,
        height: 1726,
        tone: "desaturated",
        caption:
          "Guillermo Rauch believed the report and connected me with Ido Pesok from v0.",
        sourceLabel: "Private disclosure thread",
      },
      {
        kind: "artifact",
        src: "/media/blog/v0-api-billing-bug/fix-confirmation.webp",
        alt: "Vercel v0 engineer confirms the billing bug cause was identified",
        width: 1148,
        height: 1716,
        tone: "desaturated",
        caption:
          "After I shared timestamps, usage evidence, and the MCP context, the v0 team identified the cause.",
        sourceLabel: "Private disclosure thread",
      },
    ],
    facts: [
      {
        label: "Report date",
        value: "July 5, 2025",
      },
      {
        label: "Surface",
        value: "v0 API through a custom MCP integration",
      },
      {
        label: "Model",
        value: "v0-1.5-lg",
      },
      {
        label: "Confirmed usage",
        value: "3 successful API calls, 43KB+ generated code",
      },
      {
        label: "Dashboard gap",
        value: "API usage was missing from customer billing events",
      },
      {
        label: "Outcome",
        value: "Vercel identified the cause and said it should be fixed",
      },
    ],
    timeline: [
      {
        label: "20:46 EDT",
        value: "Generated a user profile component through the v0 API.",
      },
      {
        label: "20:56 EDT",
        value: "Generated a complete SaaS landing page through the same path.",
      },
      {
        label: "20:57 EDT",
        value: "Verified the API directly with a curl request and usage tokens.",
      },
      {
        label: "23:45 EDT",
        value: "Sent Guillermo a private proof video and written report.",
      },
      {
        label: "01:52 EDT",
        value: "Guillermo connected me with Ido Pesok from v0.",
      },
      {
        label: "04:32 EDT",
        value: "Ido confirmed the team identified the cause and expected the fix.",
      },
    ],
    sections: [
      {
        heading: "The bug",
        body: [
          "I was experimenting with v0 through a custom MCP integration. The API calls worked. The model returned real React and TypeScript code. The usage metadata was present in the API response. The problem was that the calls were not appearing in my v0 billing dashboard.",
          "That meant the product was doing paid work without the customer-facing billing records reflecting it. From a user point of view, it made budgets and limits unclear. From Vercel's point of view, it looked like potential revenue leakage.",
        ],
      },
      {
        heading: "The evidence",
        body: [
          "I documented three successful calls on July 5, 2025: one user profile component, one complete SaaS landing page, and one direct curl verification. The generated output was more than 43KB of code, and the direct API response included usage tokens.",
          "The dashboard, however, only showed regular web usage events like messages and image generation. The API-based v0-1.5-lg calls were missing. That contrast made the report concrete enough to investigate.",
        ],
      },
      {
        heading: "The disclosure",
        body: [
          "I did not post the issue publicly while it was active. I recorded a private video, wrote a report with timestamps and reproduction context, and sent it directly to Guillermo Rauch.",
          "Guillermo replied that they could not reproduce it yet, but that he believed me. Then he connected me with Ido Pesok from the v0 team. I shared the MCP context, the dashboard gap, the timestamps, and the successful API response details.",
        ],
      },
      {
        heading: "The fix",
        body: [
          "A few hours later, Ido wrote back: \"Thank you so much for reporting! We identified the cause and it should be fixed.\" That was the best possible outcome: the issue moved from a private report to an engineering fix without becoming public exploit material.",
          "The main lesson for me was simple: if you find a billing, auth, quota, or infrastructure bug, the most useful thing you can do is bring evidence, stay calm, and help the team reproduce it safely.",
        ],
      },
    ],
    tags: ["v0", "Vercel", "MCP", "billing", "responsible disclosure"],
    evidenceTitle: "Private proof, public story.",
    disclosure: {
      title: "Disclosure note",
      body:
        "This post intentionally leaves out active credentials and avoids turning the report into a step-by-step exploit guide. The public point is the responsible disclosure process and the confirmed fix path, not the abuse path.",
    },
  },
];

export const latestBlogPost = blogPosts[0];

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

export const navItems = [
  {
    label: "Work",
    href: "#work",
    iconKey: "appWindow",
  },
  {
    label: "Systems",
    href: "#systems",
    iconKey: "briefcase",
  },
  {
    label: "Certifications",
    href: "#credentials",
    iconKey: "bookOpen",
  },
  {
    label: "Community",
    href: "#community",
    iconKey: "camera",
  },
  {
    label: "Blog",
    href: "/blog",
    iconKey: "bookOpen",
  },
  {
    label: "Contact",
    href: "#contact",
    iconKey: "arrowUpRight",
  },
] as const satisfies readonly {
  label: string;
  href: `#${string}` | `/${string}`;
  iconKey: IconKey;
}[];

export type NavItem = (typeof navItems)[number];
export type NavHref = (typeof navItems)[number]["href"];

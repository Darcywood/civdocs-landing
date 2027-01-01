export interface BreadcrumbItem {
  name: string;
  href?: string;
}

export interface PageScreenshot {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
  /** Phone mockups skip the ContentPage browser-window frame. Desktop device shots already include a browser window. */
  device?: 'phone' | 'desktop';
}

export interface ContentSection {
  id: string;
  h2: string;
  /** Markdown body: paragraphs, bullet lists, numbered steps, tables and quotes. */
  body: string;
  screenshot?: PageScreenshot;
}

export interface ContentFaq {
  question: string;
  answer: string;
}

export interface ContentCta {
  h2: string;
  body: string;
}

export interface RelatedLink {
  href: string;
  title: string;
  text?: string;
}

export interface ContentProof {
  text: string;
  attribution?: string;
}

export type ContentScreenshot = PageScreenshot;

export interface ContentPageData {
  slug: string;
  route: string;
  title: string;
  description: string;
  breadcrumb: BreadcrumbItem[];
  h1: string;
  topAnswer: string;
  audience?: string;
  proof?: ContentProof;
  screenshot?: ContentScreenshot;
  sections: ContentSection[];
  faqs: ContentFaq[];
  cta: ContentCta;
  relatedLinks?: RelatedLink[];
  dateModified: string;
  /** When present, used verbatim instead of the generated content-page JSON-LD. */
  jsonLd?: Record<string, unknown>;
  /** When present, used as the Pricing section body instead of the default copy. */
  pricingBody?: string;
}

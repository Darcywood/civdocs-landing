export interface BreadcrumbItem {
  name: string;
  href?: string;
}

export interface ContentSection {
  id: string;
  h2: string;
  /** Markdown body: paragraphs, bullet lists, numbered steps, tables and quotes. */
  body: string;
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

export interface ContentScreenshot {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
}

export interface ContentPageData {
  slug: string;
  route: string;
  title: string;
  description: string;
  breadcrumb: BreadcrumbItem[];
  h1: string;
  topAnswer: string;
  audience: string;
  proof: ContentProof;
  screenshot?: ContentScreenshot;
  sections: ContentSection[];
  faqs: ContentFaq[];
  cta: ContentCta;
  relatedLinks?: RelatedLink[];
  dateModified: string;
}

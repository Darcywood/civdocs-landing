export type ListInline = string;

export interface ListScreenshot {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface ListBreadcrumb {
  name: string;
  href: string;
}

export type ListBlock =
  | { type: 'p'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'quote'; text: string; attribution: string }
  | { type: 'cta'; links: { label: string; href: string }[] };

export interface ListSection {
  heading: string;
  blocks: ListBlock[];
}

export interface ListFaq {
  question: string;
  answer: string;
}

export interface ListRelatedLink {
  label: string;
  href: string;
}

export interface ListPageData {
  slug: string;
  path: string;
  titleTag: string;
  metaDescription: string;
  h1: string;
  pageType: string;
  datePublished: string;
  dateModified: string;
  breadcrumbs: ListBreadcrumb[];
  intro: ListBlock[];
  sections: ListSection[];
  faqs: ListFaq[];
  relatedHeading: string;
  related: ListRelatedLink[];
  jsonLd: Record<string, unknown>;
  screenshots: ListScreenshot[];
  checkedBy?: string;
  lastChecked?: string;
  closingHeading?: string;
  closingBody?: string;
}

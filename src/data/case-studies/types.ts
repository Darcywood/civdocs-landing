export interface CaseStudyImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  kind?: 'photo' | 'logo' | 'screenshot';
}

export interface CaseStudyQuote {
  text: string;
  attribution: string;
}

export interface CaseStudyTable {
  headers: string[];
  rows: string[][];
}

export interface CaseStudySection {
  id: string;
  h2: string;
  body: string;
  images?: CaseStudyImage[];
  table?: CaseStudyTable;
}

export interface CaseStudyFaq {
  question: string;
  answer: string;
}

export interface CaseStudyLink {
  href: string;
  title: string;
}

export interface CaseStudyExternalLink {
  href: string;
  text: string;
}

export interface CaseStudySnapshotRow {
  label: string;
  value: string;
}

export interface CaseStudyData {
  slug: string;
  route: string;
  title: string;
  description: string;
  h1: string;
  heroSummary: string;
  breadcrumbName: string;
  customerWebsite?: string;
  ogImage?: string;
  heroImage?: CaseStudyImage;
  logo?: CaseStudyImage;
  since?: string;
  snapshot: CaseStudySnapshotRow[];
  sections: CaseStudySection[];
  quotes: CaseStudyQuote[];
  g2Review?: {
    intro: string;
    linkText: string;
    href: string;
  };
  faqs: CaseStudyFaq[];
  faqHeading: string;
  relatedCaseStudies: CaseStudyLink[];
  relatedFeatures: CaseStudyLink[];
  jsonLd: Record<string, unknown>;
}

export interface CaseStudyHubCard {
  href: string;
  company: string;
  image: CaseStudyImage;
  label: string;
  since?: string;
  facts?: string;
  summary: string;
  quote?: string;
  attribution?: string;
  badge?: string;
}

export interface CaseStudyHubGroup {
  heading: string;
  cards: CaseStudyHubCard[];
}

export interface LinkCard {
  href: string;
  title: string;
  text: string;
  cta?: string;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface FreeToolPage {
  kind: 'template' | 'calculator';
  path: string;
  title: string;
  description: string;
  breadcrumbName: string;
  h1: string;
  intro: string[];
  downloads?: { format: 'PDF' | 'Excel'; href: string }[];
  notice?: 'whs' | 'payroll';
  preview?: {
    heading: string;
    src: string;
    fullHref: string;
    alt: string;
    width: number;
    height: number;
    caption: string;
  };
  included: { heading: string; items: string[] };
  howTo: { heading: string; steps: string[] };
  formula?: {
    heading: string;
    lines: string[];
    notes: string[];
    exampleHeading: string;
    exampleRows: { label: string; value: string }[];
    exampleText: string[];
  };
  feature: {
    heading: string;
    text: string;
    href: string;
    linkText: string;
    extraLinks?: { href: string; text: string }[];
  };
  /** Optional. Leave it out when no live case study matches the topic. */
  caseStudy?: { heading: string; text: string; href: string; linkText: string };
  faqs: Faq[];
  related: LinkCard[];
  cta: { heading: string; text: string };
}

export interface HubPage {
  path: string;
  title: string;
  description: string;
  breadcrumbName: string;
  h1: string;
  intro: string[];
  cards: LinkCard[];
  about: { heading: string; paragraphs: string[] };
  faqs: Faq[];
  related: LinkCard[];
  cta: { heading: string; text: string };
}

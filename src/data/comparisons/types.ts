// Comparison page data types
// MAINTENANCE: Review and update all comparison pages quarterly. Competitor pricing,
// features, and CivDocs claims drift. Update dateModified when refreshed.

export type CellValue = '✓' | '✗' | 'Limited' | 'Add-on' | string;

export interface ComparisonCell {
  value: CellValue;
  note?: string;
}

export interface ComparisonRow {
  dimension: string;
  civdocs: ComparisonCell;
  competitor: ComparisonCell;
}

export interface DiffSection {
  h3: string;
  body: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface OptionProfile {
  bestFor: string;
  pricing: string;
  strengths: string[];
  limits: string[];
}

export interface ComparisonData {
  slug: string;
  competitor: string;
  /** Short competitor name used in prose (may differ from full product name) */
  competitorShort: string;
  titleTag: string;
  metaDescription: string;
  /** Exact H1, must include exact target query */
  h1: string;
  /** Standalone capsule. Paragraphs may be separated by blank lines. */
  summary: string;
  /** Who each option suits. Shown on the first screen when present. */
  quickAnswer?: string;
  /** Verified CivDocs proof shown on the first screen when present. */
  proof?: string;
  /** Plain note that CivDocs makes one of the products being compared. */
  disclosure?: string;
  /** Visible checked-by line. Do not import founder.ts for this. */
  checkedBy?: string;
  /** Visible last-checked date, for example December 2026. */
  lastChecked?: string;
  /** Source note shown under the feature comparison heading */
  tableNote?: string;
  tableRows: ComparisonRow[];
  howWeCompared?: {
    heading: string;
    body: string;
  };
  optionProfiles?: {
    heading?: string;
    civdocs: OptionProfile;
    competitor: OptionProfile;
  };
  differentiationThesis: {
    heading: string;
    intro: string;
    sections: DiffSection[];
  };
  featureDeepDive: {
    heading: string;
    sections: DiffSection[];
  };
  pricing?: {
    heading: string;
    body: string;
  };
  whenCompetitorWins?: {
    heading: string;
    body?: string;
    quote?: string;
    bullets: string[];
  };
  /** Optional table heading. Existing pages keep the default heading when omitted. */
  tableHeading?: string;
  relatedHeading?: string;
  related?: { label: string; href: string }[];
  heroCtas?: { label: string; href: string }[];
  /** When present, used verbatim instead of the generated comparison JSON-LD. */
  jsonLd?: Record<string, unknown>;
  howToSwitch?: {
    heading: string;
    body: string;
  };
  whyCivdocsWins?: {
    heading: string;
    body: string;
    bullets: string[];
  };
  faq: FaqItem[];
  closingHeading?: string;
  closingBody?: string;
  /** ISO date strings for schema */
  datePublished: string;
  dateModified: string;
}

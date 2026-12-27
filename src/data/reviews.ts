// src/data/reviews.ts
// Single source for the review ratings shown in the site footer.
// Update the numbers here only. Checked 27 Dec 2026 (AEST).
//
// G2: https://www.g2.com/products/civdocs/reviews showed 5.0 out of 5 from 2 reviews.
// Capterra syndicates the same two G2 reviews (each is marked "Source: G2").
// Capterra US (https://www.capterra.com/p/10038567/CivDocs/) showed 5.0 from 2 reviews.
// Capterra AU (https://www.capterra.com.au/software/1089090/CivDocs) header said "Based on 1 review",
// while its review list and filter showed both reviews. So no Capterra count is stored or shown.

export type ReviewSource = {
  /** Name shown in the footer. */
  name: string;
  /** Public review page the footer links to. */
  url: string;
  /** Rating out of 5, as shown on the review site. */
  rating: number;
  bestRating: 5;
  /** Number of reviews, only where the review site's own headline count is reliable. */
  reviewCount?: number;
};

export const REVIEW_SOURCES = {
  g2: {
    name: 'G2',
    url: 'https://www.g2.com/products/civdocs/reviews',
    rating: 5.0,
    bestRating: 5,
    reviewCount: 2,
  },
  capterraAu: {
    name: 'Capterra',
    url: 'https://www.capterra.com.au/software/1089090/CivDocs',
    rating: 5.0,
    bestRating: 5,
  },
} as const satisfies Record<string, ReviewSource>;

/** Date the ratings were last checked, ISO format. Update it whenever the numbers change. */
export const REVIEWS_CHECKED_ON = '2026-12-27';

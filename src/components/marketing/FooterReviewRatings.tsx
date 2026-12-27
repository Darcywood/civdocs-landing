// src/components/marketing/FooterReviewRatings.tsx
// Compact, text-only review rating block for the site footer.
// Server component (no 'use client'), so the ratings are in the server HTML.
// No images, no hotlinked badge artwork, no AggregateRating or Review JSON-LD.

import { REVIEW_SOURCES } from '@/data/reviews';

function Stars({ rating, best }: { rating: number; best: number }) {
  // Decorative only. The text next to it carries the rating for screen readers and crawlers.
  const full = Math.round(rating);
  return (
    <span aria-hidden="true" className="text-[#FF8C32] tracking-tight">
      {'★'.repeat(full)}
      {'☆'.repeat(Math.max(0, best - full))}
    </span>
  );
}

export default function FooterReviewRatings() {
  const g2 = REVIEW_SOURCES.g2;
  const capterra = REVIEW_SOURCES.capterraAu;
  const count: number = g2.reviewCount;
  const g2Count = count === 1 ? '1 review' : `${count} reviews`;

  return (
    <div className="border-t border-gray-200 pt-8 mb-8" aria-label="CivDocs review ratings">
      <ul className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-8 text-sm text-gray-600">
        <li>
          <a
            href={g2.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-[#FF8C32] transition-colors"
          >
            <span className="font-semibold text-gray-900">{g2.name}</span>
            <Stars rating={g2.rating} best={g2.bestRating} />
            <span>
              {`${g2.rating.toFixed(1)} out of ${g2.bestRating} from ${g2Count}`}
            </span>
          </a>
        </li>
        <li>
          <a
            href={capterra.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-[#FF8C32] transition-colors"
          >
            <span className="font-semibold text-gray-900">{capterra.name}</span>
            <Stars rating={capterra.rating} best={capterra.bestRating} />
            <span>
              {`${capterra.rating.toFixed(1)} out of ${capterra.bestRating}`}
            </span>
          </a>
        </li>
      </ul>
    </div>
  );
}

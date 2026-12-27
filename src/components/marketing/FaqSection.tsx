// src/components/marketing/FaqSection.tsx
// Server component. Uses native <details>/<summary>, so every answer is in the
// server HTML even while collapsed. Do not swap this for a client-side accordion
// that only renders the answer after a click (the /support FAQ does that today).

import type { Faq } from '@/data/faqs/buyerFaqs';

export default function FaqSection({
  faqs,
  heading,
  intro,
  id = 'faq',
  links,
}: {
  faqs: Faq[];
  heading: string;
  intro?: string;
  id?: string;
  links?: { href: string; label: string }[];
}) {
  return (
    <section className="py-16 sm:py-20 bg-white" aria-labelledby={`${id}-heading`}>
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <h2
          id={`${id}-heading`}
          className="text-3xl sm:text-4xl font-semibold text-[#1E1E1E] leading-tight tracking-tight mb-4 text-center"
        >
          {heading}
        </h2>
        {intro ? <p className="text-lg text-gray-600 text-center mb-10">{intro}</p> : null}
        <div className="space-y-4">
          {faqs.map((item) => (
            <details
              key={item.question}
              className="group rounded-2xl border border-orange-100 bg-gradient-to-br from-white to-orange-50/40 p-5 sm:p-6 shadow-sm open:shadow-md"
            >
              <summary className="text-lg sm:text-xl font-semibold text-[#1E1E1E] cursor-pointer list-none flex items-start justify-between gap-4">
                <span>{item.question}</span>
                <span className="mt-1 text-[#FF8C32] text-sm font-medium shrink-0 group-open:hidden">Show</span>
                <span className="mt-1 text-[#FF8C32] text-sm font-medium shrink-0 hidden group-open:inline">Hide</span>
              </summary>
              <p className="text-gray-700 leading-relaxed mt-3">{item.answer}</p>
            </details>
          ))}
        </div>
        {links && links.length > 0 ? (
          <p className="mt-8 text-center text-sm text-gray-600">
            {links.map((l, i) => (
              <span key={l.href}>
                {i > 0 ? <span className="mx-2 text-gray-300" aria-hidden="true">·</span> : null}
                <a href={l.href} className="text-[#FF8C32] hover:underline">
                  {l.label}
                </a>
              </span>
            ))}
          </p>
        ) : null}
      </div>
    </section>
  );
}

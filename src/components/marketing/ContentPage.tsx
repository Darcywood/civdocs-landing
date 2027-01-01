import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import LegalDisclaimer from '@/components/legal/LegalDisclaimer';
import TrademarkNotice from '@/components/legal/TrademarkNotice';
import ContentPageJsonLd from '@/components/marketing/ContentPageJsonLd';
import ContentPageMarkdown from '@/components/marketing/ContentPageMarkdown';
import PageVideos from '@/components/marketing/PageVideos';
import type { ContentPageData, PageScreenshot } from '@/data/pages/types';
import { contentPageNotices } from '@/lib/legalNotices';

const trialButtonClass =
  'inline-flex items-center justify-center px-7 py-3 bg-gradient-to-r from-[#FF8C32] to-[#F5B041] text-white font-semibold rounded-full hover:shadow-lg hover:scale-[1.02] transition-all';
const secondaryButtonClass =
  'inline-flex items-center justify-center px-7 py-3 border-2 border-[#FF8C32] text-[#1E1E1E] font-semibold rounded-full hover:bg-[#FFF5ED] transition-all';

function formatLastUpdated(dateModified: string): string {
  const date = new Date(`${dateModified}T00:00:00Z`);
  return date.toLocaleDateString('en-AU', { month: 'long', year: 'numeric', timeZone: 'UTC' });
}

function CtaButtons() {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <a href="/signup" className={trialButtonClass}>
        Start Free Trial
      </a>
      <a href="/book" className={secondaryButtonClass}>
        Book a Call
      </a>
    </div>
  );
}

function ScreenshotCard({
  screenshot,
  priority = false,
}: {
  screenshot: PageScreenshot;
  priority?: boolean;
}) {
  const caption = screenshot.caption ? (
    <figcaption className="mt-3 text-center text-sm text-gray-500">{screenshot.caption}</figcaption>
  ) : null;

  if (screenshot.device === 'phone') {
    return (
      <figure className="mt-8 flex flex-col items-center">
        <Image
          src={screenshot.src}
          alt={screenshot.alt}
          width={screenshot.width}
          height={screenshot.height}
          priority={priority}
          loading={priority ? undefined : 'lazy'}
          className="h-auto w-[min(100%,280px)] sm:w-[320px]"
          sizes="(max-width: 640px) 280px, 320px"
        />
        {caption}
      </figure>
    );
  }

  if (screenshot.device === 'desktop') {
    return (
      <figure className="mt-8">
        <Image
          src={screenshot.src}
          alt={screenshot.alt}
          width={screenshot.width}
          height={screenshot.height}
          priority={priority}
          loading={priority ? undefined : 'lazy'}
          className="h-auto w-full rounded-2xl shadow-md"
          sizes="(max-width: 1024px) 100vw, 1024px"
        />
        {caption}
      </figure>
    );
  }

  return (
    <figure className="mt-8">
      <div className="overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-md">
        <div className="flex items-center gap-1.5 border-b border-orange-50 bg-[#FFFEFB] px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF8C32]/70" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#F5B041]/70" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-orange-100" aria-hidden="true" />
        </div>
        <Image
          src={screenshot.src}
          alt={screenshot.alt}
          width={screenshot.width}
          height={screenshot.height}
          priority={priority}
          loading={priority ? undefined : 'lazy'}
          className="h-auto w-full"
          sizes="(max-width: 1024px) 100vw, 1024px"
        />
        {screenshot.caption ? (
          <figcaption className="border-t border-orange-50 bg-[#FFFEFB] px-4 py-3 text-sm text-gray-500">
            {screenshot.caption}
          </figcaption>
        ) : null}
      </div>
    </figure>
  );
}

export default function ContentPage({ data }: { data: ContentPageData }) {
  const lastUpdated = formatLastUpdated(data.dateModified);
  const notices = contentPageNotices(data.route);

  return (
    <div className="min-h-screen bg-[#FFFEFB]">
      <ContentPageJsonLd data={data} />
      <Header />
      <main className="pt-20">
        <section className="bg-[#FFFEFB] py-10 sm:py-14 lg:py-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <nav className="flex flex-wrap items-center gap-2 text-sm text-gray-500 mb-5" aria-label="Breadcrumb">
              {data.breadcrumb.map((item, index) => {
                const isLast = index === data.breadcrumb.length - 1;
                return (
                  <span key={`${item.name}-${index}`} className="flex items-center gap-2">
                    {index > 0 ? <span aria-hidden="true">&gt;</span> : null}
                    {item.href && !isLast ? (
                      <a href={item.href} className="hover:text-[#FF8C32] transition-colors">
                        {item.name}
                      </a>
                    ) : (
                      <span className={isLast ? 'text-[#1E1E1E] font-medium' : 'text-gray-500'}>{item.name}</span>
                    )}
                  </span>
                );
              })}
            </nav>

            <div className="max-w-3xl">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#1E1E1E] leading-tight tracking-tight mb-4">
                {data.h1}
              </h1>
              {data.audience ? (
                <p className="text-base sm:text-lg text-[#1E1E1E] font-medium mb-3">{data.audience}</p>
              ) : null}
              {/\*\*|\[.+\]\(.+\)/.test(data.topAnswer) ? (
                <div className="mb-5 [&_p]:text-base sm:[&_p]:text-lg [&_p]:mb-0">
                  <ContentPageMarkdown content={data.topAnswer} />
                </div>
              ) : (
                <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-5">{data.topAnswer}</p>
              )}
              {data.proof?.text ? (
                <blockquote className="rounded-2xl border border-orange-100 bg-gradient-to-br from-white to-orange-50/40 px-5 py-4 text-gray-700 mb-6 shadow-sm">
                  {/\*\*|\[.+\]\(.+\)/.test(data.proof.text) ? (
                    <div className="[&_p]:mb-0">
                      <ContentPageMarkdown content={data.proof.text} />
                    </div>
                  ) : (
                    <p className="leading-relaxed">{data.proof.text}</p>
                  )}
                  {data.proof.attribution ? (
                    <footer className="mt-1 text-sm text-gray-500">{data.proof.attribution}</footer>
                  ) : null}
                </blockquote>
              ) : null}
              <CtaButtons />
              <p className="mt-3 text-sm text-gray-500">14 day free trial, no credit card required. Set up in a day.</p>
              <p className="mt-2 text-sm text-gray-500">
                Last updated <time dateTime={data.dateModified}>{lastUpdated}</time>
              </p>
              {notices.whs ? <LegalDisclaimer kind="whs" className="mt-6" /> : null}
              {notices.payroll ? <LegalDisclaimer kind="payroll" className="mt-6" /> : null}
              {notices.trademark ? <TrademarkNotice className="mt-6" /> : null}
            </div>

            {data.screenshot ? (
              <div className="max-w-5xl">
                <ScreenshotCard screenshot={data.screenshot} priority />
              </div>
            ) : null}
          </div>
        </section>

        <PageVideos path={data.route} />

        {data.sections.map((section, index) => (
          <section
            key={section.id}
            id={section.id}
            className={`py-14 sm:py-16 lg:py-20 scroll-mt-24 ${index % 2 === 0 ? 'bg-white' : 'bg-[#FFFEFB]'}`}
          >
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
              <div className="max-w-3xl">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1E1E1E] leading-tight tracking-tight mb-6">
                  {section.h2}
                </h2>
                <ContentPageMarkdown content={section.body} />
              </div>
              {section.screenshot ? (
                <div className="max-w-5xl">
                  <ScreenshotCard screenshot={section.screenshot} />
                </div>
              ) : null}
            </div>
          </section>
        ))}

        <section className="py-16 sm:py-20 bg-white" aria-labelledby="faq-heading">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-3xl">
              <h2
                id="faq-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1E1E1E] leading-tight tracking-tight mb-8"
              >
                Frequently asked questions
              </h2>
              <div className="space-y-4">
                {data.faqs.map((item) => (
                  <details
                    key={item.question}
                    className="group rounded-2xl border border-orange-100 bg-gradient-to-br from-white to-orange-50/40 p-5 sm:p-6 shadow-sm open:shadow-md"
                  >
                    <summary className="text-lg sm:text-xl font-semibold text-[#1E1E1E] cursor-pointer list-none flex items-start justify-between gap-4">
                      <span>{item.question}</span>
                      <span className="mt-1 text-[#FF8C32] text-sm font-medium shrink-0 group-open:hidden">Show</span>
                      <span className="mt-1 text-[#FF8C32] text-sm font-medium shrink-0 hidden group-open:inline">Hide</span>
                    </summary>
                    {/\*\*|\[.+\]\(.+\)/.test(item.answer) ? (
                      <div className="mt-3 [&_p]:mb-0 [&_p]:text-gray-700">
                        <ContentPageMarkdown content={item.answer} />
                      </div>
                    ) : (
                      <p className="text-gray-700 leading-relaxed mt-3">{item.answer}</p>
                    )}
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {data.relatedLinks && data.relatedLinks.length > 0 ? (
          <section className="py-16 sm:py-20 bg-[#FFFEFB]">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {data.relatedLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="rounded-2xl border border-orange-100 bg-gradient-to-br from-white to-orange-50/40 p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
                  >
                    <h3 className="text-base font-semibold text-[#1E1E1E]">{link.title}</h3>
                    {link.text ? <p className="mt-1 text-sm text-gray-500 leading-snug">{link.text}</p> : null}
                    <span className="mt-3 inline-block text-xs font-medium text-[#FF8C32]">Learn more</span>
                  </a>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <section className="bg-[#FFFEFB] py-16 sm:py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-3xl rounded-2xl border border-orange-100 bg-gradient-to-br from-white to-orange-50/40 p-8 sm:p-10 shadow-sm">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1E1E1E] leading-tight tracking-tight mb-6">
                Pricing
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-10">
                {data.pricingBody ??
                  'CivDocs pricing is custom for each business. It depends on crew and fleet size, and the modules you need. Start a free trial or book a call to talk through what fits. There are no public pricing tiers on this page.'}
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1E1E1E] leading-tight tracking-tight mb-6">
                {data.cta.h2}
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-8">{data.cta.body}</p>
              <CtaButtons />
              <p className="mt-4 text-sm text-gray-500">
                Last updated <time dateTime={data.dateModified}>{lastUpdated}</time>
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

import { Fragment } from 'react';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CaseStudyJsonLd from '@/components/marketing/CaseStudyJsonLd';
import ContentPageMarkdown from '@/components/marketing/ContentPageMarkdown';
import type { CaseStudyData, CaseStudyImage } from '@/data/case-studies/types';

const trialButtonClass =
  'inline-flex items-center justify-center px-7 py-3 bg-gradient-to-r from-[#FF8C32] to-[#F5B041] text-white font-semibold rounded-full hover:shadow-lg hover:scale-[1.02] transition-all';
const secondaryButtonClass =
  'inline-flex items-center justify-center px-7 py-3 border-2 border-[#FF8C32] text-[#1E1E1E] font-semibold rounded-full hover:bg-[#FFF5ED] transition-all';

function CtaButtons() {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <a href="/start-trial" className={trialButtonClass}>
        Start free trial
      </a>
      <a href="/book" className={secondaryButtonClass}>
        Book a call
      </a>
    </div>
  );
}

function CaseStudyFigure({
  image,
  priority = false,
}: {
  image: CaseStudyImage;
  priority?: boolean;
}) {
  const isPortrait = image.height > image.width;
  const isLogo = image.kind === 'logo';
  const isScreenshot = image.kind === 'screenshot';

  return (
    <figure className={`mt-8 ${isPortrait ? 'max-w-md' : 'max-w-5xl'}`}>
      <div
        className={`overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-md ${
          isLogo ? 'flex items-center justify-center p-8' : ''
        }`}
      >
        {isScreenshot ? (
          <div className="flex items-center gap-1.5 border-b border-orange-50 bg-[#FFFEFB] px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF8C32]/70" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#F5B041]/70" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-orange-100" aria-hidden="true" />
          </div>
        ) : null}
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          priority={priority}
          loading={priority ? undefined : 'lazy'}
          className={isLogo ? 'h-auto w-full max-w-xs object-contain' : 'h-auto w-full'}
          sizes={isPortrait ? '(max-width: 768px) 100vw, 448px' : '(max-width: 1024px) 100vw, 1024px'}
        />
        {image.caption ? (
          <figcaption className="border-t border-orange-50 bg-[#FFFEFB] px-4 py-3 text-sm text-gray-500">
            {image.caption}
          </figcaption>
        ) : null}
      </div>
    </figure>
  );
}

function customerWebsiteCompanyName(data: CaseStudyData): string {
  if (data.slug === 'ml-excavations') {
    return 'ML Excavations';
  }
  return data.breadcrumbName;
}

function SnapshotTable({ data }: { data: CaseStudyData }) {
  const rows = data.snapshot;
  const insertWebsiteAfter = rows.some((row) => row.label === 'Location') ? 'Location' : 'Company';
  const websiteCompanyName = customerWebsiteCompanyName(data);

  return (
    <div className="overflow-x-auto rounded-2xl border border-orange-100 bg-white shadow-sm">
      <table className="min-w-full text-left text-sm sm:text-base text-gray-700">
        <caption className="sr-only">Case study snapshot</caption>
        <tbody>
          {rows.map((row) => (
            <Fragment key={row.label}>
              <tr className="border-b border-gray-100 last:border-b-0">
                <th scope="row" className="w-48 px-4 py-3 font-semibold text-[#1E1E1E] align-top bg-orange-50/40">
                  {row.label}
                </th>
                <td className="px-4 py-3 align-top">{row.value}</td>
              </tr>
              {data.customerWebsite && row.label === insertWebsiteAfter ? (
                <tr className="border-b border-gray-100 last:border-b-0">
                  <th scope="row" className="w-48 px-4 py-3 font-semibold text-[#1E1E1E] align-top bg-orange-50/40">
                    Website
                  </th>
                  <td className="px-4 py-3 align-top min-w-0">
                    <a
                      href={data.customerWebsite}
                      target="_blank"
                      rel="noopener"
                      className="text-[#FF8C32] font-medium underline underline-offset-2 hover:text-[#e67d2a] break-words"
                    >
                      Visit {websiteCompanyName} website
                    </a>
                  </td>
                </tr>
              ) : null}
            </Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function DataTable({ table }: { table: NonNullable<CaseStudyData['sections'][number]['table']> }) {
  return (
    <div className="overflow-x-auto mt-6 rounded-2xl border border-orange-100 bg-white shadow-sm">
      <table className="min-w-full text-left text-sm sm:text-base text-gray-700">
        <thead className="bg-orange-50/70 text-[#1E1E1E]">
          <tr>
            {table.headers.map((header) => (
              <th key={header || 'company'} className="px-4 py-3 font-semibold border-b border-orange-100">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row.join('-')} className="border-b border-gray-100 last:border-b-0">
              {row.map((cell, index) =>
                index === 0 ? (
                  <th key={`${cell}-${index}`} scope="row" className="px-4 py-3 font-semibold text-[#1E1E1E] align-top">
                    {cell}
                  </th>
                ) : (
                  <td key={`${cell}-${index}`} className="px-4 py-3 align-top">
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function CaseStudyPage({ data }: { data: CaseStudyData }) {
  return (
    <div className="min-h-screen bg-[#FFFEFB]">
      <CaseStudyJsonLd data={data.jsonLd} />
      <Header />
      <main className="pt-20">
        <section className="bg-[#FFFEFB] py-10 sm:py-14 lg:py-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <nav className="flex flex-wrap items-center gap-2 text-sm text-gray-500 mb-5" aria-label="Breadcrumb">
              <a href="/" className="hover:text-[#FF8C32] transition-colors">
                Home
              </a>
              <span aria-hidden="true">&gt;</span>
              <a href="/case-studies" className="hover:text-[#FF8C32] transition-colors">
                Case studies
              </a>
              <span aria-hidden="true">&gt;</span>
              <span className="text-[#1E1E1E] font-medium">{data.breadcrumbName}</span>
            </nav>

            <div className={`grid gap-10 ${data.logo || data.heroImage ? 'lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-start' : ''}`}>
              <div className="max-w-3xl">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#1E1E1E] leading-tight tracking-tight mb-4">
                  {data.h1}
                </h1>
                {data.since ? (
                  <p className="text-sm font-medium text-[#FF8C32] mb-3">Using CivDocs since {data.since}</p>
                ) : null}
                <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-6">{data.heroSummary}</p>
                <CtaButtons />
              </div>
              {data.heroImage ? (
                <CaseStudyFigure image={data.heroImage} priority />
              ) : data.logo ? (
                <CaseStudyFigure image={data.logo} priority />
              ) : null}
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-16 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-3xl">
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#1E1E1E] leading-tight tracking-tight mb-6">
                Snapshot
              </h2>
              <SnapshotTable data={data} />
            </div>
          </div>
        </section>

        {data.sections.map((section, index) => (
          <section
            key={section.id}
            id={section.id}
            className={`py-14 sm:py-16 lg:py-20 scroll-mt-24 ${index % 2 === 0 ? 'bg-[#FFFEFB]' : 'bg-white'}`}
          >
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
              <div className="max-w-3xl">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1E1E1E] leading-tight tracking-tight mb-6">
                  {section.h2}
                </h2>
                <ContentPageMarkdown content={section.body} />
                {section.table ? <DataTable table={section.table} /> : null}
              </div>
              {section.images?.map((image) => (
                <CaseStudyFigure key={image.src + image.alt} image={image} />
              ))}
            </div>
          </section>
        ))}

        {data.quotes.length > 0 ? (
          <section className="py-14 sm:py-16 bg-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
              <div className="max-w-3xl">
                <h2 className="text-3xl sm:text-4xl font-semibold text-[#1E1E1E] leading-tight tracking-tight mb-6">
                  Verified customer quotes
                </h2>
                <div className="space-y-4">
                  {data.quotes.map((quote) => (
                    <blockquote
                      key={quote.text}
                      className="rounded-2xl border border-orange-100 bg-gradient-to-br from-white to-orange-50/40 px-5 py-4 text-gray-700 shadow-sm"
                    >
                      <p className="leading-relaxed">&ldquo;{quote.text}&rdquo;</p>
                      <footer className="mt-2 text-sm text-gray-500">{quote.attribution}</footer>
                    </blockquote>
                  ))}
                </div>
                {data.g2Review ? (
                  <div className="mt-8 rounded-2xl border border-orange-100 bg-[#FFFEFB] p-6">
                    <h2 className="text-2xl font-semibold text-[#1E1E1E] mb-3">G2 review</h2>
                    <p className="text-gray-700 leading-relaxed mb-4">{data.g2Review.intro}</p>
                    <a
                      href={data.g2Review.href}
                      target="_blank"
                      rel="noopener"
                      className="text-[#FF8C32] font-medium underline underline-offset-2 hover:text-[#e67d2a]"
                    >
                      {data.g2Review.linkText}
                    </a>
                  </div>
                ) : null}
              </div>
            </div>
          </section>
        ) : null}

        <section className="py-16 sm:py-20 bg-[#FFFEFB]" aria-labelledby="faq-heading">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-3xl">
              <h2
                id="faq-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1E1E1E] leading-tight tracking-tight mb-8"
              >
                {data.faqHeading}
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
                    <div className="mt-3">
                      <ContentPageMarkdown content={item.answer} />
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-3xl">
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#1E1E1E] leading-tight tracking-tight mb-6">
                More case studies
              </h2>
              <ul className="space-y-3 mb-10">
                {data.relatedCaseStudies.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="text-[#FF8C32] font-medium underline underline-offset-2 hover:text-[#e67d2a]">
                      {link.title}
                    </a>
                  </li>
                ))}
              </ul>
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#1E1E1E] leading-tight tracking-tight mb-6">
                CivDocs features in this story
              </h2>
              <ul className="space-y-3">
                {data.relatedFeatures.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="text-[#FF8C32] font-medium underline underline-offset-2 hover:text-[#e67d2a]">
                      {link.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="bg-[#FFFEFB] py-16 sm:py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-3xl rounded-2xl border border-orange-100 bg-gradient-to-br from-white to-orange-50/40 p-8 sm:p-10 shadow-sm">
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#1E1E1E] leading-tight tracking-tight mb-6">
                See how CivDocs would work for your crew
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                Start a free trial or book a call and we&apos;ll walk you through it.
              </p>
              <CtaButtons />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

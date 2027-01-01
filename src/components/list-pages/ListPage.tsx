import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TrademarkNotice from '@/components/legal/TrademarkNotice';
import PageVideos from '@/components/marketing/PageVideos';
import type { ListBlock, ListPageData, ListScreenshot } from '@/data/list-pages/types';

const trialButtonClass =
  'inline-flex items-center justify-center px-6 py-3 bg-[#FF8C32] text-white font-semibold rounded-xl hover:bg-[#e67d2a] transition-colors text-sm sm:text-base';
const secondaryButtonClass =
  'inline-flex items-center justify-center px-6 py-3 border border-gray-300 text-[#1E1E1E] font-semibold rounded-xl hover:border-[#FF8C32] hover:text-[#FF8C32] transition-colors text-sm sm:text-base';

function renderInline(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, i) => {
    const bold = part.match(/^\*\*([^*]+)\*\*$/);
    if (bold) {
      return (
        <strong key={i} className="font-semibold text-[#1E1E1E]">
          {bold[1]}
        </strong>
      );
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      return (
        <a key={i} href={link[2]} className="text-[#FF8C32] font-medium hover:underline">
          {link[1]}
        </a>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

function ScreenshotFigure({
  screenshot,
  priority = false,
}: {
  screenshot: ListScreenshot;
  priority?: boolean;
}) {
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
          sizes="(max-width: 1024px) 100vw, 896px"
        />
        <figcaption className="border-t border-orange-50 bg-[#FFFEFB] px-4 py-3 text-sm text-gray-500">
          {screenshot.caption}
        </figcaption>
      </div>
    </figure>
  );
}

function ComparisonTable({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div className="w-full overflow-x-auto -mx-1 px-1 rounded-2xl border border-orange-100 bg-white shadow-sm">
      <table className="w-full border-collapse text-sm min-w-[720px]">
        <thead>
          <tr className="border-b-2 border-gray-200 bg-orange-50/70">
            {headers.map((header) => (
              <th
                key={header}
                scope="col"
                className="text-left py-3 px-4 font-semibold text-gray-600 text-xs uppercase tracking-wide"
              >
                {renderInline(header)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex} className={rowIndex === 0 ? 'bg-orange-50/40' : 'hover:bg-gray-50/70'}>
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className={`py-3 px-4 align-top ${cellIndex === 0 ? 'font-semibold text-[#1E1E1E]' : 'text-gray-700'}`}
                >
                  {renderInline(cell)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Blocks({ blocks }: { blocks: ListBlock[] }) {
  return (
    <div className="space-y-4">
      {blocks.map((block, i) => {
        if (block.type === 'p') {
          return (
            <p key={i} className="text-gray-700 leading-relaxed text-sm sm:text-base">
              {renderInline(block.text)}
            </p>
          );
        }
        if (block.type === 'h3') {
          return (
            <h3 key={i} className="text-lg sm:text-xl font-semibold text-[#1E1E1E] leading-tight tracking-tight pt-2">
              {renderInline(block.text)}
            </h3>
          );
        }
        if (block.type === 'ul') {
          return (
            <ul key={i} className="space-y-3">
              {block.items.map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-700 text-sm sm:text-base">
                  <span className="text-[#FF8C32] mt-0.5 flex-shrink-0 font-bold">•</span>
                  <span className="leading-relaxed">{renderInline(item)}</span>
                </li>
              ))}
            </ul>
          );
        }
        if (block.type === 'ol') {
          return (
            <ol key={i} className="space-y-3 list-decimal pl-5">
              {block.items.map((item) => (
                <li key={item} className="text-gray-700 text-sm sm:text-base leading-relaxed pl-1">
                  {renderInline(item)}
                </li>
              ))}
            </ol>
          );
        }
        if (block.type === 'table') {
          return <ComparisonTable key={i} headers={block.headers} rows={block.rows} />;
        }
        if (block.type === 'quote') {
          return (
            <blockquote
              key={i}
              className="rounded-2xl border border-orange-100 bg-gradient-to-br from-white to-orange-50/40 px-5 py-4 shadow-sm"
            >
              <p className="text-gray-800 text-sm sm:text-base leading-relaxed">{renderInline(block.text)}</p>
              {block.attribution ? (
                <footer className="mt-2 text-sm text-gray-500">{renderInline(block.attribution)}</footer>
              ) : null}
            </blockquote>
          );
        }
        return (
          <div key={i} className="flex flex-col sm:flex-row gap-3 pt-2">
            {block.links.map((link, linkIndex) => (
              <a
                key={link.href}
                href={link.href}
                className={linkIndex === 0 ? trialButtonClass : secondaryButtonClass}
              >
                {link.label}
              </a>
            ))}
          </div>
        );
      })}
    </div>
  );
}

export default function ListPage({ data }: { data: ListPageData }) {
  const firstShot = data.screenshots[0];
  const secondShot = data.screenshots[1];
  const civdocsSectionIndex = data.sections.findIndex((section) =>
    section.heading.toLowerCase().includes('civdocs'),
  );
  const secondShotIndex = civdocsSectionIndex >= 0 ? civdocsSectionIndex : 0;

  return (
    <div className="min-h-screen bg-[#FFFEFB]">
      <Header />
      <main className="pt-20">
        <section className="bg-white border-b border-gray-100 py-12 sm:py-16 lg:py-20">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <nav className="flex flex-wrap items-center gap-2 text-xs text-gray-400 mb-6" aria-label="Breadcrumb">
              {data.breadcrumbs.map((crumb, index) => {
                const isLast = index === data.breadcrumbs.length - 1;
                const href = crumb.href === '/' ? '/' : crumb.href;
                return (
                  <span key={`${crumb.href}-${crumb.name}`} className="flex items-center gap-2">
                    {index > 0 ? <span>/</span> : null}
                    {isLast ? (
                      <span className="text-gray-600">{crumb.name}</span>
                    ) : (
                      <Link href={href} className="hover:text-[#FF8C32] transition-colors">
                        {crumb.name === 'Home' ? 'CivDocs' : crumb.name}
                      </Link>
                    )}
                  </span>
                );
              })}
            </nav>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1E1E1E] leading-tight tracking-tight mb-6">
              {data.h1}
            </h1>

            <Blocks blocks={data.intro} />

            <p className="text-sm text-gray-500 mt-6 mb-3">
              {`${data.checkedBy ?? 'Checked by Darcy Wood, Founder of CivDocs'} · Last checked ${data.lastChecked ?? 'December 2026'}`}
            </p>
            <TrademarkNotice className="mb-2 max-w-3xl" />

            {firstShot ? <ScreenshotFigure screenshot={firstShot} priority /> : null}
          </div>
        </section>

        <PageVideos path={data.path} />

        {data.sections.map((section, index) => (
          <section
            key={section.heading}
            className={`py-12 sm:py-16 ${index % 2 === 0 ? '' : 'bg-white border-y border-gray-100'}`}
          >
            <div className="max-w-5xl mx-auto px-6 lg:px-8">
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] leading-tight tracking-tight mb-4">
                {section.heading}
              </h2>
              <Blocks blocks={section.blocks} />
              {secondShot && index === secondShotIndex ? (
                <ScreenshotFigure screenshot={secondShot} />
              ) : null}
            </div>
          </section>
        ))}

        <section className="py-12 sm:py-16" aria-labelledby="faq-heading">
          <div className="max-w-3xl mx-auto px-6 lg:px-8">
            <h2
              id="faq-heading"
              className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] leading-tight tracking-tight mb-4"
            >
              Frequently asked questions
            </h2>
            <div className="space-y-3">
              {data.faqs.map((item) => (
                <details
                  key={item.question}
                  className="border border-gray-200 rounded-xl overflow-hidden bg-white"
                >
                  <summary className="cursor-pointer list-none px-5 py-4 font-semibold text-gray-900 text-sm sm:text-base">
                    {item.question}
                  </summary>
                  <div className="px-5 py-4 border-t border-gray-100">
                    <p className="text-gray-700 text-sm sm:text-base leading-relaxed">{renderInline(item.answer)}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {data.related.length > 0 ? (
          <section className="bg-gray-50 border-t border-gray-200 py-12 sm:py-16">
            <div className="max-w-5xl mx-auto px-6 lg:px-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">{data.relatedHeading}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {data.related.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block bg-white border border-gray-200 rounded-xl px-4 py-3 hover:border-[#FF8C32] hover:shadow-sm transition-all text-sm font-medium text-gray-700 hover:text-[#FF8C32]"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <section className="bg-white border-t border-gray-200 py-12 sm:py-16">
          <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1E1E1E] mb-4">
              {data.closingHeading ?? 'Ready to try CivDocs?'}
            </h2>
            <p className="text-gray-600 mb-8 text-sm sm:text-base">
              {data.closingBody ??
                'Start a 14 day free trial today, no credit card required. Built for Australian civil contractors and plant hire businesses.'}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/signup" className={trialButtonClass}>
                Start Free Trial
              </Link>
              <Link href="/book" className={secondaryButtonClass}>
                Book a Call
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

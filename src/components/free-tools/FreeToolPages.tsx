/**
 * Server components for the free template and calculator pages and their hubs.
 * All copy comes from src/data/free-tools. Everything here renders on the server,
 * except the calculator widgets, which are passed in as children.
 */
import type { ReactNode } from 'react';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import LegalDisclaimer from '@/components/legal/LegalDisclaimer';
import ContentPageMarkdown from '@/components/marketing/ContentPageMarkdown';
import type { FreeToolPage, HubPage, LinkCard } from '@/data/free-tools/types';

const SITE = 'https://www.civdocs.com.au';

export function freeToolJsonLd(page: FreeToolPage) {
  const url = `${SITE}${page.path}`;
  const hub = page.kind === 'template'
    ? { name: 'Free templates', path: '/free-tools/templates' }
    : { name: 'Free calculators', path: '/free-tools/calculators' };
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: page.title,
      description: page.description,
      inLanguage: 'en-AU',
      isPartOf: { '@id': `${SITE}/#website` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'CivDocs', item: SITE },
        { '@type': 'ListItem', position: 2, name: 'Free tools', item: `${SITE}/free-tools` },
        { '@type': 'ListItem', position: 3, name: hub.name, item: `${SITE}${hub.path}` },
        { '@type': 'ListItem', position: 4, name: page.breadcrumbName, item: url },
      ],
    },
  ];
  if (page.kind === 'calculator') {
    graph.push({
      '@type': 'WebApplication',
      '@id': `${url}#app`,
      name: page.h1,
      url,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Any',
      browserRequirements: 'Requires JavaScript',
      description: page.description,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'AUD' },
      provider: { '@type': 'Organization', name: 'CivDocs', url: SITE },
    });
  } else {
    for (const d of page.downloads ?? []) {
      graph.push({
        '@type': 'DigitalDocument',
        name: `${page.breadcrumbName} (${d.format})`,
        url: `${SITE}${d.href}`,
        encodingFormat: d.format === 'PDF' ? 'application/pdf' : 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        isAccessibleForFree: true,
        inLanguage: 'en-AU',
        publisher: { '@type': 'Organization', name: 'CivDocs', url: SITE },
      });
    }
  }
  if (page.faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: page.faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

export function hubJsonLd(hub: HubPage) {
  const url = `${SITE}${hub.path}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${url}#webpage`,
        url,
        name: hub.title,
        description: hub.description,
        inLanguage: 'en-AU',
        isPartOf: { '@id': `${SITE}/#website` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'CivDocs', item: SITE },
          { '@type': 'ListItem', position: 2, name: 'Free tools', item: `${SITE}/free-tools` },
          { '@type': 'ListItem', position: 3, name: hub.breadcrumbName, item: url },
        ],
      },
      {
        '@type': 'ItemList',
        name: hub.h1,
        itemListElement: hub.cards.map((c, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: c.title,
          url: `${SITE}${c.href}`,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: hub.faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  };
}

function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\u003c') }}
    />
  );
}

function Breadcrumbs({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-gray-500">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, i) => (
          <li key={item.name} className="flex items-center gap-2">
            {item.href ? (
              <a href={item.href} className="hover:text-[#FF8C32]">
                {item.name}
              </a>
            ) : (
              <span aria-current="page" className="text-gray-700">
                {item.name}
              </span>
            )}
            {i < items.length - 1 ? <span aria-hidden="true">/</span> : null}
          </li>
        ))}
      </ol>
    </nav>
  );
}

function Section({ id, title, children, tint = false }: { id?: string; title: string; children: ReactNode; tint?: boolean }) {
  return (
    <section id={id} className={`py-12 sm:py-16 ${tint ? 'bg-[#FFFEFB]' : 'bg-white'}`}>
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <h2 className="mb-5 text-2xl font-semibold tracking-tight text-[#1E1E1E] sm:text-3xl">{title}</h2>
        {children}
      </div>
    </section>
  );
}

function Cards({ cards }: { cards: LinkCard[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((c) => (
        <a
          key={c.href}
          href={c.href}
          className="rounded-2xl border border-orange-100 bg-gradient-to-br from-white to-orange-50/40 p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
        >
          <h3 className="text-base font-semibold text-[#1E1E1E]">{c.title}</h3>
          <p className="mt-1 text-sm leading-snug text-gray-500">{c.text}</p>
          <span className="mt-3 inline-block text-xs font-medium text-[#FF8C32]">{c.cta ?? 'Open'}</span>
        </a>
      ))}
    </div>
  );
}

function Faqs({ faqs }: { faqs: { question: string; answer: string }[] }) {
  return (
    <div className="space-y-3">
      {faqs.map((f) => (
        <details key={f.question} className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <summary className="cursor-pointer list-none text-base font-semibold text-[#1E1E1E]">{f.question}</summary>
          <p className="mt-3 leading-relaxed text-gray-700">{f.answer}</p>
        </details>
      ))}
    </div>
  );
}

function TrialCta({ heading, text }: { heading: string; text: string }) {
  return (
    <section className="bg-gradient-to-b from-[#FFF5ED] to-white py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
        <h2 className="mb-4 text-3xl font-semibold tracking-tight text-gray-900">{heading}</h2>
        <p className="mb-8 text-lg leading-relaxed text-gray-600">{text}</p>
        <a
          href="/signup"
          className="inline-flex items-center rounded-full bg-gradient-to-r from-[#FF8C32] to-[#F5B041] px-8 py-4 text-lg font-semibold text-white transition-all hover:scale-105 hover:shadow-2xl"
        >
          Start free trial
        </a>
        <p className="mt-4 text-sm text-gray-500">No credit card required.</p>
      </div>
    </section>
  );
}

export function FreeToolPageView({ page, children }: { page: FreeToolPage; children?: ReactNode }) {
  const hub = page.kind === 'template'
    ? { name: 'Free templates', href: '/free-tools/templates' }
    : { name: 'Free calculators', href: '/free-tools/calculators' };
  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <JsonLd data={freeToolJsonLd(page)} />
      <Header />
      <div className="pt-20">
        <section className="bg-gradient-to-b from-white to-[#FFF5ED] pb-12 pt-10 sm:pb-16 sm:pt-14">
          <div className="mx-auto max-w-4xl px-6 lg:px-8">
            <Breadcrumbs
              items={[
                { name: 'CivDocs', href: '/' },
                { name: 'Free tools', href: '/free-tools' },
                { name: hub.name, href: hub.href },
                { name: page.breadcrumbName },
              ]}
            />
            <h1 className="mb-5 text-4xl font-semibold leading-tight tracking-tight text-[#1E1E1E] sm:text-5xl">{page.h1}</h1>
            {page.intro.map((p) => (
              <p key={p} className="mb-4 text-lg leading-relaxed text-gray-600">
                {p}
              </p>
            ))}
            {page.downloads ? (
              <div className="mt-6 flex flex-wrap gap-3">
                {page.downloads.map((d, i) => (
                  <a
                    key={d.href}
                    href={d.href}
                    download
                    className={
                      i === 0
                        ? 'inline-flex items-center rounded-full bg-gradient-to-r from-[#FF8C32] to-[#F5B041] px-7 py-3.5 font-semibold text-white shadow-md transition-all hover:shadow-lg'
                        : 'inline-flex items-center rounded-full border border-[#FF8C32] bg-white px-7 py-3.5 font-semibold text-[#C25E10] transition-all hover:bg-[#FFF5ED]'
                    }
                  >
                    Download {d.format}
                  </a>
                ))}
              </div>
            ) : null}
            <p className="mt-3 text-sm text-gray-500">Free. No sign-up and no email needed.</p>
            {page.notice ? (
              <div className="mt-6">
                <LegalDisclaimer kind={page.notice} />
              </div>
            ) : null}
          </div>
        </section>

        {children ? (
          <section id="calculator" className="bg-white py-10 sm:py-14">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">{children}</div>
          </section>
        ) : null}

        {page.preview ? (
          <Section title={page.preview.heading}>
            <figure>
              <a href={page.preview.fullHref} target="_blank" rel="noopener">
                <Image
                  src={page.preview.src}
                  alt={page.preview.alt}
                  width={page.preview.width}
                  height={page.preview.height}
                  className="h-auto w-full rounded-xl border border-gray-200 shadow-sm"
                />
              </a>
              <figcaption className="mt-3 text-sm text-gray-500">{page.preview.caption}</figcaption>
            </figure>
          </Section>
        ) : null}

        <Section title={page.included.heading} tint>
          <ul className="space-y-2.5">
            {page.included.items.map((item) => (
              <li key={item} className="flex items-start gap-3 text-gray-700">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#FF8C32]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section title={page.howTo.heading}>
          <ol className="space-y-4">
            {page.howTo.steps.map((s, i) => (
              <li key={s} className="flex items-start gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#FF8C32] to-[#F5B041] text-sm font-bold text-white">
                  {i + 1}
                </span>
                <span className="pt-1 text-gray-700">{s}</span>
              </li>
            ))}
          </ol>
        </Section>

        {page.formula ? (
          <Section title={page.formula.heading} tint>
            <div className="space-y-3">
              {page.formula.lines.map((line) => (
                <p key={line} className="rounded-xl border border-gray-100 bg-white px-4 py-3 font-mono text-sm text-[#1E1E1E] sm:text-base">
                  {line}
                </p>
              ))}
            </div>
            {page.formula.notes.map((n) => (
              <p key={n} className="mt-4 leading-relaxed text-gray-700">
                {n}
              </p>
            ))}
            <h3 className="mb-3 mt-8 text-xl font-semibold text-[#1E1E1E]">{page.formula.exampleHeading}</h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <tbody>
                  {page.formula.exampleRows.map((row) => (
                    <tr key={row.label} className="border-b border-gray-100">
                      <th scope="row" className="py-2 pr-4 font-medium text-gray-700">
                        {row.label}
                      </th>
                      <td className="py-2 text-[#1E1E1E]">{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {page.formula.exampleText.map((t) => (
              <p key={t} className="mt-4 leading-relaxed text-gray-700">
                {t}
              </p>
            ))}
            <p className="mt-4 text-sm text-gray-500">Results are estimates based on the figures entered.</p>
          </Section>
        ) : null}

        <Section title={page.feature.heading}>
          {/\*\*|\[.+\]\(.+\)|\n\n/.test(page.feature.text) ? (
            <ContentPageMarkdown content={page.feature.text} />
          ) : (
            <p className="leading-relaxed text-gray-700">{page.feature.text}</p>
          )}
          <p className="mt-4">
            <a href={page.feature.href} className="font-semibold text-[#C25E10] underline-offset-2 hover:underline">
              {page.feature.linkText}
            </a>
          </p>
          {page.feature.extraLinks?.length ? (
            <ul className="mt-3 space-y-1.5 text-sm">
              {page.feature.extraLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-[#C25E10] underline-offset-2 hover:underline">
                    {l.text}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </Section>

        {page.caseStudy ? (
          <>
          <Section title={page.caseStudy.heading} tint>
            <p className="leading-relaxed text-gray-700">{page.caseStudy.text}</p>
            <p className="mt-4">
              <a href={page.caseStudy.href} className="font-semibold text-[#C25E10] underline-offset-2 hover:underline">
                {page.caseStudy.linkText}
              </a>
            </p>
          </Section>
          </>
        ) : null}

        <Section title="Questions">
          <Faqs faqs={page.faqs} />
        </Section>

        <section className="bg-[#FFFEFB] py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <h2 className="mb-5 text-2xl font-semibold tracking-tight text-[#1E1E1E]">Related free tools and guides</h2>
            <Cards cards={page.related} />
          </div>
        </section>

        <TrialCta heading={page.cta.heading} text={page.cta.text} />
      </div>
      <Footer />
    </div>
  );
}

export function HubPageView({ hub }: { hub: HubPage }) {
  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <JsonLd data={hubJsonLd(hub)} />
      <Header />
      <div className="pt-20">
        <section className="bg-gradient-to-b from-white to-[#FFF5ED] pb-12 pt-10 sm:pb-16 sm:pt-14">
          <div className="mx-auto max-w-4xl px-6 lg:px-8">
            <Breadcrumbs items={[{ name: 'CivDocs', href: '/' }, { name: 'Free tools', href: '/free-tools' }, { name: hub.breadcrumbName }]} />
            <h1 className="mb-5 text-4xl font-semibold leading-tight tracking-tight text-[#1E1E1E] sm:text-5xl">{hub.h1}</h1>
            {hub.intro.map((p) => (
              <p key={p} className="mb-4 text-lg leading-relaxed text-gray-600">
                {p}
              </p>
            ))}
          </div>
        </section>
        <section className="bg-white py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <Cards cards={hub.cards} />
          </div>
        </section>
        <Section title={hub.about.heading} tint>
          {hub.about.paragraphs.map((p) => (
            <p key={p} className="mb-4 leading-relaxed text-gray-700">
              {p}
            </p>
          ))}
        </Section>
        <Section title="Questions">
          <Faqs faqs={hub.faqs} />
        </Section>
        <section className="bg-[#FFFEFB] py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <h2 className="mb-5 text-2xl font-semibold tracking-tight text-[#1E1E1E]">More free tools</h2>
            <Cards cards={hub.related} />
          </div>
        </section>
        <TrialCta heading={hub.cta.heading} text={hub.cta.text} />
      </div>
      <Footer />
    </div>
  );
}

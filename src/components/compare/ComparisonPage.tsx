import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TrademarkNotice from '@/components/legal/TrademarkNotice';
import ComparisonTable from '@/components/compare/ComparisonTable';
import type { ComparisonData, OptionProfile } from '@/data/comparisons/types';
import { comparisons } from '@/data/comparisons/index';

interface ComparisonPageProps {
  data: ComparisonData;
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] leading-tight tracking-tight mb-4">
      {children}
    </h2>
  );
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-lg sm:text-xl font-semibold text-[#1E1E1E] mb-2 mt-6">{children}</h3>
  );
}

function TrialCta({ label = 'Start Free Trial' }: { label?: string }) {
  return (
    <Link
      href="/signup"
      className="inline-flex items-center justify-center px-6 py-3 bg-[#FF8C32] text-white font-semibold rounded-xl hover:bg-[#e67d2a] transition-colors text-sm sm:text-base"
    >
      {label}
    </Link>
  );
}

function BookCallCta() {
  return (
    <Link
      href="/book"
      className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 text-[#1E1E1E] font-semibold rounded-xl hover:border-[#FF8C32] hover:text-[#FF8C32] transition-colors text-sm sm:text-base"
    >
      Book a Call
    </Link>
  );
}

function renderInlineLinks(text: string) {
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
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!match) return part;
    return (
      <a key={i} href={match[2]} className="text-[#FF8C32] hover:underline">
        {match[1]}
      </a>
    );
  });
}

function BodyText({ children }: { children: string }) {
  return (
    <p className="text-gray-700 leading-relaxed text-sm sm:text-base whitespace-pre-line">
      {renderInlineLinks(children)}
    </p>
  );
}

function Paragraphs({ text, className }: { text: string; className?: string }) {
  const paragraphs = text.split(/\n\n+/).filter(Boolean);
  return (
    <div className={className}>
      {paragraphs.map((paragraph, i) => (
        <p
          key={i}
          className={`text-gray-700 leading-relaxed text-sm sm:text-base ${i < paragraphs.length - 1 ? 'mb-4' : ''}`}
        >
          {renderInlineLinks(paragraph)}
        </p>
      ))}
    </div>
  );
}

function OptionCard({ name, profile }: { name: string; profile: OptionProfile }) {
  return (
    <div className="border border-gray-200 rounded-2xl p-6 bg-white">
      <h3 className="text-lg font-semibold text-[#1E1E1E] mb-4">{name}</h3>
      <p className="text-sm text-gray-700 mb-3">
        <span className="font-semibold text-[#1E1E1E]">Best for: </span>
        {profile.bestFor}
      </p>
      <p className="text-sm text-gray-700 mb-3">
        <span className="font-semibold text-[#1E1E1E]">Pricing: </span>
        {profile.pricing}
      </p>
      {profile.strengths.length > 0 ? (
        <>
          <p className="text-sm font-semibold text-[#1E1E1E] mb-2">Strengths</p>
          <ul className="space-y-2 mb-4">
            {profile.strengths.map((item) => (
              <li key={item} className="text-sm text-gray-700 leading-relaxed">
                {item}
              </li>
            ))}
          </ul>
        </>
      ) : null}
      {profile.limits.length > 0 ? (
        <>
          <p className="text-sm font-semibold text-[#1E1E1E] mb-2">Limits</p>
          <ul className="space-y-2">
            {profile.limits.map((item) => (
              <li key={item} className="text-sm text-gray-700 leading-relaxed">
                {item}
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </div>
  );
}

function fallbackOptionProfiles(data: ComparisonData): NonNullable<ComparisonData['optionProfiles']> {
  const paragraphs = (data.whenCompetitorWins?.body ?? '').split(/\n\n+/).filter(Boolean);
  return {
    heading: 'Each option',
    civdocs: {
      bestFor:
        paragraphs[0] ??
        'Australian civil contractors and plant hire companies that want logbooks, dockets, payroll, invoicing and job costs in one system.',
      pricing:
        data.pricing?.body.split('\n\n').slice(-1)[0] ??
        'Priced for each business, based on its size, crew, fleet and the modules it needs.',
      strengths: data.whyCivdocsWins?.bullets ?? [
        'Plant hire logbooks, day dockets, payroll, invoicing and job costs in one system.',
      ],
      limits: [],
    },
    competitor: {
      bestFor: paragraphs[1] ?? `${data.competitor} is covered in the comparison table on this page.`,
      pricing:
        data.pricing?.body.split('\n\n')[0] ??
        `See the comparison table for the ${data.competitor} pricing facts checked for this page.`,
      strengths: [
        `${data.competitor} facts on this page come from its public product pages, checked in December 2026.`,
      ],
      limits: [
        `Where ${data.competitor}'s site did not mention a feature, the table says so. That does not mean ${data.competitor} cannot do it.`,
      ],
    },
  };
}

const costTrackingCompareSlugs = new Set([
  'civdocs-vs-varicon',
  'civdocs-vs-cloudcon',
  'civdocs-vs-workbench',
  'civdocs-vs-assignar',
]);

const alternativesByCompareSlug: Record<string, string> = {
  'civdocs-vs-cloudcon': '/alternatives/cloudcon',
  'civdocs-vs-varicon': '/alternatives/varicon',
  'civdocs-vs-assignar': '/alternatives/assignar',
  'civdocs-vs-docketbook': '/alternatives/docketbook',
  'civdocs-vs-record-time': '/alternatives/record-time',
  'civdocs-vs-kynection': '/alternatives/kynection',
  'civdocs-vs-equipr': '/alternatives/equipr',
  'civdocs-vs-baseplan': '/alternatives/baseplan',
  'civdocs-vs-gary-software': '/alternatives/gary-software',
  'civdocs-vs-mcs-rental-software': '/alternatives/mcs-rental-software',
  'civdocs-vs-burgy': '/alternatives/burgy',
  'civdocs-vs-stayonhire': '/alternatives/stayonhire',
  'civdocs-vs-visual-dispatch': '/alternatives/visual-dispatch',
  'civdocs-vs-procore': '/alternatives/procore',
  'civdocs-vs-simpro': '/alternatives/simpro',
  'civdocs-vs-mytrucking': '/alternatives/mytrucking',
  'civdocs-vs-quarrylink': '/alternatives/quarrylink',
  'civdocs-vs-nextminute': '/alternatives/nextminute',
  'civdocs-vs-point-of-rental': '/alternatives/point-of-rental',
  'civdocs-vs-hirehop': '/alternatives/hirehop',
  'civdocs-vs-jobpac': '/alternatives/jobpac',
  'civdocs-vs-maintainx': '/alternatives/maintainx',
  'civdocs-vs-servicesheet': '/alternatives/servicesheet',
  'civdocs-vs-prestartr': '/alternatives/prestartr',
};

export default function ComparisonPage({ data }: ComparisonPageProps) {
  const otherComparisons = comparisons.filter((c) => c.slug !== data.slug);
  const alternativesHref = alternativesByCompareSlug[data.slug];
  const showCostTrackingGuide = costTrackingCompareSlugs.has(data.slug);
  const deepDiveSections = [
    ...data.differentiationThesis.sections,
    ...data.featureDeepDive.sections,
  ];
  const disclosure =
    data.disclosure ??
    `We make CivDocs. We have noted where ${data.competitor} is the better fit, and we checked the facts on this page against public product docs as of December 2026.`;
  const checkedBy = data.checkedBy ?? 'Checked by Darcy Wood, Founder of CivDocs';
  const lastChecked = data.lastChecked ?? 'December 2026';
  const howWeCompared = data.howWeCompared;
  const optionProfiles =
    data.optionProfiles ?? (data.howWeCompared ? fallbackOptionProfiles(data) : undefined);
  const howToSwitch = data.howToSwitch;
  const proof =
    data.proof ??
    'Ryan at Campbell Earthmoving says CivDocs saves them around 30 hours of admin every week. Harry at HLM Earthworks says end of month invoicing takes 20 minutes, not half a day.';

  return (
    <div className="min-h-screen bg-[#FFFEFB]">
      <Header />
      <main className="pt-20">
        <section className="bg-white border-b border-gray-100 py-12 sm:py-16 lg:py-20">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <nav className="flex items-center gap-2 text-xs text-gray-400 mb-6" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-[#FF8C32] transition-colors">CivDocs</Link>
              <span>/</span>
              <Link href="/compare" className="hover:text-[#FF8C32] transition-colors">Compare</Link>
              <span>/</span>
              <span className="text-gray-600">CivDocs vs {data.competitor}</span>
            </nav>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1E1E1E] leading-tight tracking-tight mb-6">
              {data.h1}
            </h1>

            {data.quickAnswer ? (
              <p className="text-base sm:text-lg text-gray-800 leading-relaxed mb-4 max-w-3xl font-medium">
                {renderInlineLinks(data.quickAnswer)}
              </p>
            ) : null}

            {data.summary ? (
              <Paragraphs
                text={data.summary}
                className="mb-6 max-w-3xl [&_p]:text-base sm:[&_p]:text-lg"
              />
            ) : null}

            <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4 max-w-3xl">
              {renderInlineLinks(proof)}
            </p>

            <p className="text-sm text-gray-600 leading-relaxed mb-3 max-w-3xl">
              {disclosure}
            </p>

            {alternativesHref ? (
              <p className="text-sm text-gray-700 leading-relaxed mb-3 max-w-3xl">
                Comparing more than CivDocs and {data.competitor}? See our{' '}
                <Link href={alternativesHref} className="text-[#FF8C32] hover:underline">
                  {data.competitor} alternatives
                </Link>{' '}
                guide.
              </p>
            ) : null}

            {showCostTrackingGuide ? (
              <p className="text-sm text-gray-700 leading-relaxed mb-3 max-w-3xl">
                Looking at cost tracking across several systems? See the{' '}
                <Link href="/best/civil-cost-tracking-software-australia" className="text-[#FF8C32] hover:underline">
                  best civil cost tracking software
                </Link>{' '}
                guide.
              </p>
            ) : null}

            <p className="text-sm text-gray-500 mb-2">
              {`${checkedBy} · Last checked ${lastChecked}`}
            </p>
            <p className="text-sm font-medium text-gray-600 mb-3">Last verified: December 2026</p>
            <TrademarkNotice className="mb-8 max-w-3xl" />

            <div className="flex flex-col sm:flex-row gap-3">
              {data.heroCtas && data.heroCtas.length > 0 ? (
                data.heroCtas.map((cta, index) => (
                  <Link
                    key={cta.href}
                    href={cta.href}
                    className={
                      index === 0
                        ? 'inline-flex items-center justify-center px-6 py-3 bg-[#FF8C32] text-white font-semibold rounded-xl hover:bg-[#e67d2a] transition-colors text-sm sm:text-base'
                        : 'inline-flex items-center justify-center px-6 py-3 border border-gray-300 text-[#1E1E1E] font-semibold rounded-xl hover:border-[#FF8C32] hover:text-[#FF8C32] transition-colors text-sm sm:text-base'
                    }
                  >
                    {cta.label}
                  </Link>
                ))
              ) : (
                <>
                  <TrialCta />
                  <BookCallCta />
                </>
              )}
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-16" aria-labelledby="comparison-table-heading">
          <div className="max-w-5xl mx-auto px-6 lg:px-8">
            <SectionHeading>
              <span id="comparison-table-heading">
                {data.tableHeading ?? `CivDocs vs ${data.competitor}: feature comparison`}
              </span>
            </SectionHeading>
            <p className="text-gray-600 text-sm sm:text-base mb-3">
              {`Facts checked ${lastChecked}.`}
            </p>
            {data.tableNote ? (
              <p className="text-gray-600 text-sm sm:text-base mb-8">{data.tableNote}</p>
            ) : null}
            <ComparisonTable rows={data.tableRows} competitorName={data.competitor} />
          </div>
        </section>

        {howWeCompared ? (
          <section className="bg-white border-y border-gray-100 py-12 sm:py-16" aria-labelledby="how-compared-heading">
            <div className="max-w-4xl mx-auto px-6 lg:px-8">
              <SectionHeading>
                <span id="how-compared-heading">{howWeCompared.heading}</span>
              </SectionHeading>
              <Paragraphs text={howWeCompared.body} />
            </div>
          </section>
        ) : null}

        {optionProfiles ? (
          <section className="py-12 sm:py-16" aria-labelledby="each-option-heading">
            <div className="max-w-5xl mx-auto px-6 lg:px-8">
              <SectionHeading>
                <span id="each-option-heading">{optionProfiles.heading ?? 'Each option'}</span>
              </SectionHeading>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <OptionCard name="CivDocs" profile={optionProfiles.civdocs} />
                <OptionCard name={data.competitor} profile={optionProfiles.competitor} />
              </div>
            </div>
          </section>
        ) : null}

        <section className="bg-white border-y border-gray-100 py-12 sm:py-16" aria-labelledby="diff-thesis-heading">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <SectionHeading>
              <span id="diff-thesis-heading">{data.differentiationThesis.heading}</span>
            </SectionHeading>
            {data.differentiationThesis.intro ? (
              <BodyText>{data.differentiationThesis.intro}</BodyText>
            ) : null}
            {deepDiveSections.map((s, i) => (
              <div key={i}>
                <SubHeading>{s.h3}</SubHeading>
                <BodyText>{s.body}</BodyText>
              </div>
            ))}
          </div>
        </section>

        {data.pricing ? (
          <section className="py-12 sm:py-16" aria-labelledby="pricing-heading">
            <div className="max-w-4xl mx-auto px-6 lg:px-8">
              <SectionHeading>
                <span id="pricing-heading">{data.pricing.heading}</span>
              </SectionHeading>
              <Paragraphs text={data.pricing.body} />

              <div className="mt-8">
                <TrialCta />
              </div>
            </div>
          </section>
        ) : null}

        {data.whenCompetitorWins ? (
          <section className="bg-white border-y border-gray-100 py-12 sm:py-16" aria-labelledby="when-competitor-heading">
            <div className="max-w-4xl mx-auto px-6 lg:px-8">
              <SectionHeading>
                <span id="when-competitor-heading">{data.whenCompetitorWins.heading}</span>
              </SectionHeading>
              {data.whenCompetitorWins.body ? (
                <Paragraphs text={data.whenCompetitorWins.body} className="mb-6" />
              ) : null}
              {data.whenCompetitorWins.bullets.length > 0 ? (
                <ul className="space-y-3 mb-6">
                  {data.whenCompetitorWins.bullets.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-700 text-sm sm:text-base">
                      <span className="text-gray-400 mt-0.5 flex-shrink-0">•</span>
                      <span className="leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
              {data.whenCompetitorWins.quote ? (
                <blockquote className="border-l-4 border-[#FF8C32] pl-4 text-gray-700 italic text-sm sm:text-base">
                  {data.whenCompetitorWins.quote}
                </blockquote>
              ) : null}
            </div>
          </section>
        ) : null}

        {howToSwitch ? (
          <section className="py-12 sm:py-16" aria-labelledby="how-to-switch-heading">
            <div className="max-w-4xl mx-auto px-6 lg:px-8">
              <SectionHeading>
                <span id="how-to-switch-heading">{howToSwitch.heading}</span>
              </SectionHeading>
              <Paragraphs text={howToSwitch.body} />
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <TrialCta />
                <BookCallCta />
              </div>
            </div>
          </section>
        ) : null}

        {data.whyCivdocsWins ? (
          <section className="bg-[#1E1E1E] py-12 sm:py-16" aria-labelledby="why-civdocs-heading">
            <div className="max-w-4xl mx-auto px-6 lg:px-8">
              <h2
                id="why-civdocs-heading"
                className="text-2xl sm:text-3xl font-semibold text-white leading-tight tracking-tight mb-4"
              >
                {data.whyCivdocsWins.heading}
              </h2>
              {data.whyCivdocsWins.body ? (
                <p className="text-gray-300 leading-relaxed text-sm sm:text-base mb-6">
                  {data.whyCivdocsWins.body}
                </p>
              ) : null}
              <ul className="space-y-3 mb-8">
                {data.whyCivdocsWins.bullets.map((bullet, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-200 text-sm sm:text-base">
                    <span className="text-[#FF8C32] mt-0.5 flex-shrink-0 font-bold">✓</span>
                    <span className="leading-relaxed">{bullet}</span>
                  </li>
                ))}
              </ul>
              <TrialCta />
            </div>
          </section>
        ) : null}

        <section className="py-12 sm:py-16" aria-labelledby="faq-heading">
          <div className="max-w-3xl mx-auto px-6 lg:px-8">
            <SectionHeading>
              <span id="faq-heading">
                Frequently asked questions: CivDocs vs {data.competitor}
              </span>
            </SectionHeading>
            <div className="space-y-3">
              {data.faq.map((item) => (
                <details
                  key={item.question}
                  className="border border-gray-200 rounded-xl overflow-hidden bg-white"
                >
                  <summary className="cursor-pointer list-none px-5 py-4 font-semibold text-gray-900 text-sm sm:text-base">
                    {item.question}
                  </summary>
                  <div className="px-5 py-4 border-t border-gray-100">
                    <p className="text-gray-700 text-sm sm:text-base leading-relaxed">{renderInlineLinks(item.answer)}</p>
                  </div>
                </details>
              ))}
            </div>
            <div className="mt-8">
              <TrialCta />
            </div>
          </div>
        </section>

        {data.related && data.related.length > 0 ? (
          <section className="bg-gray-50 border-t border-gray-200 py-12 sm:py-16">
            <div className="max-w-5xl mx-auto px-6 lg:px-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">
                {data.relatedHeading ?? 'Related plant hire comparisons'}
              </h2>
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

        <section className="bg-gray-50 border-t border-gray-200 py-12 sm:py-16">
          <div className="max-w-5xl mx-auto px-6 lg:px-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              See how CivDocs compares to other platforms
            </h2>
            <p className="text-gray-500 text-sm mb-6">
              Or{' '}
              <Link href="/compare" className="text-[#FF8C32] hover:underline">
                view the full comparison hub
              </Link>
              .
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {otherComparisons.map((c) => (
                <Link
                  key={c.slug}
                  href={`/compare/${c.slug}`}
                  className="block bg-white border border-gray-200 rounded-xl px-4 py-3 hover:border-[#FF8C32] hover:shadow-sm transition-all text-sm font-medium text-gray-700 hover:text-[#FF8C32]"
                >
                  CivDocs vs {c.competitor}
                </Link>
              ))}
            </div>
          </div>
        </section>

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
              <TrialCta />
              <BookCallCta />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

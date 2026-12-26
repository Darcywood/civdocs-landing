import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CaseStudyJsonLd from '@/components/marketing/CaseStudyJsonLd';
import ContentPageMarkdown from '@/components/marketing/ContentPageMarkdown';
import {
  CASE_STUDIES_HUB_JSON_LD,
  caseStudiesHubFaqs,
  caseStudiesHubGroups,
} from '@/data/case-studies/hub';

const trialButtonClass =
  'inline-flex items-center justify-center px-7 py-3 bg-gradient-to-r from-[#FF8C32] to-[#F5B041] text-white font-semibold rounded-full hover:shadow-lg hover:scale-[1.02] transition-all';
const secondaryButtonClass =
  'inline-flex items-center justify-center px-7 py-3 border-2 border-[#FF8C32] text-[#1E1E1E] font-semibold rounded-full hover:bg-[#FFF5ED] transition-all';

export default function CaseStudiesHub() {
  return (
    <div className="min-h-screen bg-[#FFFEFB]">
      <CaseStudyJsonLd data={CASE_STUDIES_HUB_JSON_LD} />
      <Header />
      <main className="pt-20">
        <section className="bg-[#FFFEFB] py-10 sm:py-14 lg:py-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <nav className="flex flex-wrap items-center gap-2 text-sm text-gray-500 mb-5" aria-label="Breadcrumb">
              <a href="/" className="hover:text-[#FF8C32] transition-colors">
                Home
              </a>
              <span aria-hidden="true">&gt;</span>
              <span className="text-[#1E1E1E] font-medium">Case studies</span>
            </nav>
            <div className="max-w-3xl">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#1E1E1E] leading-tight tracking-tight mb-4">
                CivDocs case studies
              </h1>
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-6">
                CivDocs is Australian software for civil contractors and plant hire companies. These case studies show how
                nineteen real customers use it on site and in the office, from grader crews logging UTS attachments to office
                staff finishing end-of-month invoicing in 20 minutes. Each story covers what they used before, how they use
                CivDocs now and what changed.
              </p>
              <ul className="grid gap-3 sm:grid-cols-3 mb-6">
                <li className="rounded-2xl border border-orange-100 bg-white p-4 text-sm text-gray-700 shadow-sm">
                  End-of-month invoicing in 20 minutes, not half a day (Harry, HLM Earthworks)
                </li>
                <li className="rounded-2xl border border-orange-100 bg-white p-4 text-sm text-gray-700 shadow-sm">
                  Admin cut from around 30 hours a week to 2 hours (Ryan, Campbell Earthmoving)
                </li>
                <li className="rounded-2xl border border-orange-100 bg-white p-4 text-sm text-gray-700 shadow-sm">
                  Roughly 85 users and 44 machines across Bono&apos;s Excavations and Tableland Traffic Services
                </li>
              </ul>
              <div className="flex flex-col sm:flex-row gap-3">
                <a href="/start-trial" className={trialButtonClass}>
                  Start free trial
                </a>
                <a href="/book" className={secondaryButtonClass}>
                  Book a call
                </a>
              </div>
            </div>
          </div>
        </section>

        {caseStudiesHubGroups.map((group) => (
          <section key={group.heading} className="py-14 sm:py-16 bg-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#1E1E1E] leading-tight tracking-tight mb-8">
                {group.heading}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {group.cards.map((card) => (
                  <article
                    key={card.href}
                    className="flex h-full flex-col overflow-hidden rounded-2xl border border-orange-100 bg-gradient-to-br from-white to-orange-50/40 shadow-sm"
                  >
                    <a href={card.href} className="block">
                      <div
                        className={`relative bg-white ${
                          card.image.kind === 'logo' ? 'flex h-48 items-center justify-center p-8' : ''
                        }`}
                      >
                        <Image
                          src={card.image.src}
                          alt={card.image.alt}
                          width={card.image.width}
                          height={card.image.height}
                          loading="lazy"
                          className={
                            card.image.kind === 'logo'
                              ? 'h-auto max-h-32 w-auto max-w-full object-contain'
                              : 'h-auto w-full'
                          }
                          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                        />
                      </div>
                    </a>
                    <div className="flex flex-1 flex-col p-6">
                      <p className="text-sm font-medium text-[#FF8C32]">{card.label}</p>
                      <h3 className="mt-2 text-xl font-semibold text-[#1E1E1E]">
                        <a href={card.href} className="hover:text-[#FF8C32] transition-colors">
                          {card.company}
                        </a>
                      </h3>
                      {card.since ? (
                        <p className="mt-2 text-sm text-gray-500">Using CivDocs since {card.since}</p>
                      ) : null}
                      {card.facts ? <p className="mt-1 text-sm text-gray-500">{card.facts}</p> : null}
                      {card.badge ? (
                        <p className="mt-2">
                          <a
                            href={card.href}
                            className="inline-flex rounded-full bg-orange-50 px-3 py-1 text-xs font-medium text-[#FF8C32]"
                          >
                            {card.badge}
                          </a>
                        </p>
                      ) : null}
                      <p className="mt-3 text-gray-700 leading-relaxed">{card.summary}</p>
                      {card.quote ? (
                        <blockquote className="mt-4 text-sm text-gray-600">
                          <p>&ldquo;{card.quote}&rdquo;</p>
                          {card.attribution ? (
                            <footer className="mt-1 text-gray-500">{card.attribution}</footer>
                          ) : null}
                        </blockquote>
                      ) : null}
                      <a
                        href={card.href}
                        className="mt-4 inline-block text-sm font-medium text-[#FF8C32] hover:text-[#e67d2a]"
                      >
                        Read the case study
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        ))}

        <section className="py-14 sm:py-16 bg-[#FFFEFB]">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-3xl">
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#1E1E1E] leading-tight tracking-tight mb-6">
                What CivDocs customers use it for
              </h2>
              <ContentPageMarkdown
                content={
                  'Most of these businesses came off paper docket books, paper logbooks or spreadsheets. On site, crews do [prestarts](/features/prestarts) and log hours in the [logbook](/features/logbook), and the [day docket](/features/logbook/day-dockets) goes to the supervisor for [sign-off](/features/logbook/supervisor-sign-off). In the office, those hours, attachments, float fees and materials flow into [invoicing](/features/invoicing) and sync to [Xero](/integrations/xero), and signed-off hours go to [payroll](/features/payroll).\n\nPlant owners use [machine profitability](/features/plant-and-equipment/machine-profitability), [float fees](/features/plant-and-equipment/float-fees) and [service reminders](/features/plant-and-equipment/service-reminders) to see what each machine earns and when it\'s due for a service. Civil contractors use [job cost tracking](/civil-contractors/job-cost-tracking) and [truck tracking](/features/truck-tracking) to see where costs are landing while the job is still running.\n\nCivDocs works for [plant hire](/plant-hire) businesses and [civil contractors](/civil-contractors) in one system.'
                }
              />
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20 bg-white" aria-labelledby="faq-heading">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-3xl">
              <h2
                id="faq-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1E1E1E] leading-tight tracking-tight mb-8"
              >
                Case study questions
              </h2>
              <div className="space-y-4">
                {caseStudiesHubFaqs.map((item) => (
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

        <section className="bg-[#FFFEFB] py-16 sm:py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-3xl rounded-2xl border border-orange-100 bg-gradient-to-br from-white to-orange-50/40 p-8 sm:p-10 shadow-sm">
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#1E1E1E] leading-tight tracking-tight mb-6">
                See how CivDocs would work for your crew
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                Start a free trial or book a call and we&apos;ll walk you through it.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a href="/start-trial" className={trialButtonClass}>
                  Start free trial
                </a>
                <a href="/book" className={secondaryButtonClass}>
                  Book a call
                </a>
                <a href="/get-a-callback" className={secondaryButtonClass}>
                  Get a callback
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

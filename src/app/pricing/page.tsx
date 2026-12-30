// src/app/pricing/page.tsx
// Replaces the old tier cards with a custom pricing page.
// Server component: no 'use client', no billing toggle, no plan query on the trial link.
// Keep src/app/pricing/layout.tsx as it is (title, description, canonical and en_AU are already correct).

import Footer from '@/components/Footer';
import Header from '@/components/Header';
import FaqSection from '@/components/marketing/FaqSection';
import { PRICING_FAQS, faqPageJsonLd } from '@/data/faqs/buyerFaqs';

const SITE = 'https://www.civdocs.com.au';

const PRICE_FACTORS = [
  {
    title: 'The size of your business',
    body: 'An owner-operator and a company running several crews and trading names don\'t need the same setup.',
  },
  {
    title: 'Your crew and fleet',
    body: 'How many people log hours, and how many machines, trucks and attachments you run.',
  },
  {
    title: 'The modules you need',
    body: 'Some businesses want dockets and invoicing. Others also want payroll, scheduling, plant and equipment, or quarry.',
  },
];

const COVERAGE = [
  {
    title: 'Site and dockets',
    href: '/features/logbook',
    linkLabel: 'Logbook',
    items: [
      'Prestarts on the phone, with faults logged for the mechanic',
      'Plant hire logbook and branded PDF day dockets',
      'Supervisor sign-off on site, or by SMS or email',
    ],
  },
  {
    title: 'Invoicing and payroll',
    href: '/features/invoicing',
    linkLabel: 'Invoicing',
    items: [
      'Invoices built from the signed dockets on a job, sent to Xero, MYOB or QuickBooks as drafts',
      'Day dockets attached to the invoice in Xero and QuickBooks',
      'Timesheets, leave and payroll, with signed-off hours pushed to payroll as draft timesheets',
      'Automatic EBA and CFMEU allowances',
    ],
  },
  {
    title: 'Plant, maintenance and scheduling',
    href: '/features/plant-and-equipment',
    linkLabel: 'Plant and equipment',
    items: [
      'Planned machine service history and custom service intervals (250, 500, 1,000 hours or any interval) with automated email reminders by hours or kilometres',
      'Built-in PDF Field Service Reports, bulk CSV and Excel (.xlsx) service history import, and full service history PDF export for audits and resale',
      'Prestart faults that become maintenance records, breakdown maintenance records, expendables (fuel, cutting edges, ripper tines) and per-machine Earnings and upkeep profit',
      'Scheduling for crew, machines and trucks, with an SMS to the crew when the schedule is released',
      'Job costs from the hours, plant and materials logged on site',
    ],
  },
];

export default function PricingPage() {
  const faqLd = faqPageJsonLd(PRICING_FAQS, `${SITE}/pricing#faq`);

  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <Header />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd).replace(/</g, '\\u003c') }}
      />
      <div className="pt-20">
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-b from-white to-[#FFF5ED] pt-32 pb-16 sm:pt-40 sm:pb-20">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#1E1E1E] leading-tight tracking-tight mb-6">
              Custom CivDocs pricing for your business
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 leading-relaxed font-medium mb-10">
              CivDocs pricing is custom for each business, based on its size, crew, fleet and the modules it needs.
              Book a call to get a price for your business, or start a 14 day free trial.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="/book"
                className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-[#FF8C32] to-[#F5B041] text-white font-semibold rounded-full hover:shadow-xl transition-all duration-200 w-full sm:w-auto"
              >
                Book a call
              </a>
              <a
                href="/signup"
                className="inline-flex items-center justify-center px-8 py-4 bg-white border-2 border-gray-200 text-[#1E1E1E] font-semibold rounded-full hover:border-[#FF8C32] hover:text-[#FF8C32] transition-all duration-200 w-full sm:w-auto"
              >
                Start a 14 day free trial
              </a>
            </div>
            <p className="text-sm text-gray-500 mt-4">No credit card required for the trial.</p>
          </div>
        </section>

        {/* What the price is based on */}
        <section className="py-16 bg-white" aria-labelledby="price-factors-heading">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 id="price-factors-heading" className="text-3xl sm:text-4xl font-semibold text-[#1E1E1E] mb-10 text-center">
              What your price is based on
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PRICE_FACTORS.map((f) => (
                <div key={f.title} className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
                  <h3 className="text-xl font-semibold text-[#1E1E1E] mb-3">{f.title}</h3>
                  <p className="text-gray-700 leading-relaxed">{f.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What CivDocs covers */}
        <section className="py-16 bg-gradient-to-b from-white to-[#FFF5ED]" aria-labelledby="coverage-heading">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 id="coverage-heading" className="text-3xl sm:text-4xl font-semibold text-[#1E1E1E] mb-4 text-center">
              What CivDocs covers
            </h2>
            <p className="text-lg text-gray-600 text-center max-w-3xl mx-auto mb-10">
              CivDocs is one system for civil contractors and plant hire companies. Which modules you use depends on how you run your work, and that&apos;s part of working out your price.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {COVERAGE.map((group) => (
                <div key={group.title} className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                  <h3 className="text-xl font-semibold text-[#1E1E1E] mb-4">{group.title}</h3>
                  <ul className="space-y-3 mb-5">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-gray-700 leading-relaxed">
                        <svg className="w-5 h-5 text-[#FF8C32] flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <a href={group.href} className="text-sm font-semibold text-[#FF8C32] hover:underline">
                    {group.linkLabel}
                  </a>
                </div>
              ))}
            </div>
            <p className="text-center text-gray-600 mt-8">
              <a href="/features/plant-and-equipment/service-history" className="text-[#FF8C32] hover:underline">Machine service history</a>
              {', '}
              <a href="/features/plant-and-equipment/maintenance" className="text-[#FF8C32] hover:underline">Plant maintenance records</a>
              {', '}
              <a href="/features/plant-and-equipment/service-reminders" className="text-[#FF8C32] hover:underline">Service reminders</a>
              {', '}
              <a href="/features/prestarts/fault-reporting" className="text-[#FF8C32] hover:underline">Prestart fault reporting</a>
              {' and '}
              <a href="/civil-contractors/plant-maintenance-software-australia" className="text-[#FF8C32] hover:underline">Plant maintenance software Australia</a>
              .
            </p>
            <p className="text-center text-gray-600 mt-4">
              CivDocs connects to{' '}
              <a href="/integrations/xero" className="text-[#FF8C32] hover:underline">Xero</a>,{' '}
              <a href="/integrations/myob" className="text-[#FF8C32] hover:underline">MYOB</a> and{' '}
              <a href="/integrations/quickbooks" className="text-[#FF8C32] hover:underline">QuickBooks</a>{' '}
              for invoicing and payroll.
            </p>
          </div>
        </section>

        {/* EBA and CFMEU allowances */}
        <section className="py-16 bg-white" aria-labelledby="eba-heading">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 id="eba-heading" className="text-3xl sm:text-4xl font-semibold text-[#1E1E1E] mb-6">
              Automatic EBA and CFMEU allowances
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              CivDocs handles EBA and CFMEU allowances automatically. Site, meal and crib, and travel allowances are calculated on the job, so your admin team isn&apos;t working them out by hand from paper dockets at the end of the week.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Once the supervisor signs off, the hours, overtime and allowances push into Xero, MYOB or QuickBooks payroll as a draft timesheet for your payroll team to check. Allowances can also be charged back to the client if you want.{' '}
              <a href="/features/payroll" className="text-[#FF8C32] hover:underline">See payroll</a>.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <FaqSection
          faqs={PRICING_FAQS}
          heading="Pricing questions"
          id="pricing-faq"
          links={[
            { href: '/book', label: 'Book a call' },
            { href: '/signup', label: 'Start a free trial' },
            { href: '/support', label: 'Support and FAQs' },
          ]}
        />

        {/* CTA */}
        <section className="py-20 sm:py-28 bg-gradient-to-b from-white via-[#FFF5ED] to-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-gray-900 mb-6 tracking-tight">
              Get a price for your business
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 mb-10 leading-relaxed">
              Book a call and we&apos;ll talk through your crew, fleet and the modules you need. Or start a 14 day free trial, no credit card required.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="/book"
                className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-[#FF8C32] to-[#F5B041] text-white font-semibold rounded-full hover:shadow-xl transition-all duration-200 w-full sm:w-auto"
              >
                Book a call
              </a>
              <a
                href="/signup"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-gray-200 text-[#1E1E1E] font-semibold rounded-full hover:border-[#FF8C32] hover:text-[#FF8C32] transition-all duration-200 w-full sm:w-auto"
              >
                Start a 14 day free trial
              </a>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}

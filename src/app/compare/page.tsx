import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TrademarkNotice from '@/components/legal/TrademarkNotice';
import { comparisons } from '@/data/comparisons/index';
import { escapeJsonLd } from '@/components/compare/ComparisonJsonLd';
import { DEFAULT_OG_IMAGE, DEFAULT_TWITTER_IMAGE } from '@/lib/defaultSocialImage';

const HUB_TITLE = 'CivDocs vs Competitors (2026): Civil and Plant Hire Software Compared';
const HUB_DESCRIPTION =
  'Compare CivDocs with Procore, Simpro, Varicon, Assignar, HammerTech, Record TIME, Cloudcon, Docketbook, Kynection, Neo Intelligence, Prestartr, EQUIPR, CivilPro, Workbench, Plant Assessor, SafetyCulture, Baseplan, QuarryLink, MyTrucking, Gary Software, MCS Rental Software, Burgy, StayOnHire, Visual Dispatch, NextMinute, Point of Rental, HireHop, Jobpac, Fleetio, MaintainX and ServiceSheet. Logbooks, dockets, payroll, invoicing, job costs and free trials side by side.';
const HUB_URL = 'https://www.civdocs.com.au/compare';

export const metadata: Metadata = {
  title: HUB_TITLE,
  description: HUB_DESCRIPTION,
  alternates: { canonical: HUB_URL },
  openGraph: {
    title: HUB_TITLE,
    description: HUB_DESCRIPTION,
    url: HUB_URL,
    type: 'website',
    siteName: 'CivDocs',
    locale: 'en_AU',
  
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: HUB_TITLE,
    description: HUB_DESCRIPTION,
  
    images: [DEFAULT_TWITTER_IMAGE],
  },
};

const hubJsonLd = escapeJsonLd({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': 'https://www.civdocs.com.au/compare#webpage',
      url: HUB_URL,
      name: HUB_TITLE,
      description: HUB_DESCRIPTION,
      isPartOf: { '@id': 'https://www.civdocs.com.au/#website' },
      about: { '@id': 'https://www.civdocs.com.au/#organization' },
      hasPart: comparisons.map((c) => ({
        '@type': 'WebPage',
        url: `https://www.civdocs.com.au/compare/${c.slug}`,
        name: c.titleTag,
      })),
    },
    {
      '@type': 'Organization',
      '@id': 'https://www.civdocs.com.au/#organization',
      name: 'CivDocs',
      url: 'https://www.civdocs.com.au',
    },
  ],
});

const competitorBlurbs: Record<string, string> = {
  'civdocs-vs-procore':
    'Procore is a global construction management platform for owners, head contractors and subcontractors, priced on Annual Construction Volume. CivDocs is built for Australian civil contractors and plant hire, with logbooks, day dockets, floats, attachments and invoicing into Xero, MYOB or QuickBooks.',
  'civdocs-vs-simpro':
    'Simpro is field service software built around service trades like electrical, plumbing and HVAC. CivDocs is built for civil and plant hire, with plant hire logbooks, master day dockets, truck loads and progress claims.',
  'civdocs-vs-varicon':
    'Varicon is Australian civil software covering timesheets, site diary, claims and costs. CivDocs covers the civil project side too, and adds plant hire logbooks, floats, attachments, combos, per-client rates and real profit per machine.',
  'civdocs-vs-assignar':
    'Assignar covers crew and equipment scheduling, timesheets, dockets and hire rates for civil contractors. CivDocs carries every charge, from attachments and floats to truck loads, through to invoicing and machine profit.',
  'civdocs-vs-hammertech':
    'HammerTech is construction safety software for inductions, SWMS, permits and incident reporting. CivDocs runs the day to day of a civil or plant hire business, including prestarts and SWMS, plus logbooks, payroll, invoicing and job costs.',
  'civdocs-vs-record-time':
    'Record TIME is job management software built around digital forms and dockets. CivDocs turns dockets into invoices, payroll and job costs, with plant hire charges, progress claims and machine profit in the same system.',
  'civdocs-vs-cloudcon':
    'Cloudcon is Australian civil construction software with an EBA interpreter and telematics feeds. CivDocs goes deeper on plant hire charges, master day dockets, floats, combos, per-client rates, truck loads and quarries, and pushes invoices and payroll into Xero, MYOB or QuickBooks.',
  'civdocs-vs-docketbook':
    'Digital dockets and purchase-to-pay software for civil, plant hire and transport. See how CivDocs carries dockets through to floats, attachments, payroll and invoicing.',
  'civdocs-vs-kynection':
    "Kynection's KIM platform covers civil construction jobs, scheduling, compliance and timesheets. See how CivDocs goes further on plant hire charges, dockets, payroll and invoicing.",
  'civdocs-vs-neo-intelligence':
    'Subcontractor operations software for scheduling, timesheets, EBA payroll and site diaries. See how CivDocs adds plant hire logbooks, dockets, floats and invoicing.',
  'civdocs-vs-prestartr':
    'Software for civil and mining contractors covering timesheets, dockets, fleet, work orders and wet and dry hire. See how CivDocs goes further on plant hire charges and invoicing.',
  'civdocs-vs-equipr':
    'Operated plant hire software for allocations, mobile dockets, compliance and invoicing. See how CivDocs adds floats, attachments, combos, payroll and quarry dockets.',
  'civdocs-vs-civilpro':
    'Lot-based QA software for civil construction, with progress claims from conformed lots. See how CivDocs covers the field side: logbooks, dockets, prestarts, payroll and invoicing.',
  'civdocs-vs-workbench':
    'Job costing, plant charges and progress claims for civil contractors. See how CivDocs adds field logbooks, day dockets, floats, attachments and payroll.',
  'civdocs-vs-plant-assessor':
    'Ideagen Plant Assessor covers machinery risk assessments and prestarts. See how CivDocs adds logbooks, dockets, timesheets, payroll, invoicing and job costs.',
  'civdocs-vs-safetyculture':
    'SafetyCulture, now called Mitti, is an inspections, training and compliance app used for prestarts and site checks. See how CivDocs links prestarts to logbooks, dockets, payroll and invoicing.',
  'civdocs-vs-baseplan':
    'Equipment rental ERP for hire, service, parts and finance. See how CivDocs covers operated plant hire: logbooks, day dockets, floats, attachments, payroll and invoicing.',
  'civdocs-vs-quarrylink':
    'Quarry management software for quotes, dispatch, weighbridge dockets and invoicing. See how CivDocs covers quarry dockets alongside plant hire, trucks and civil work.',
  'civdocs-vs-mytrucking':
    'Transport management software for Australian trucking operators. See how CivDocs covers truck loads and haulage alongside plant hire, floats, payroll and invoicing.',
  'civdocs-vs-gary-software':
    'Operational ERP for Australia and New Zealand crane and plant hire, manufacturing and distribution. See how CivDocs covers operated plant hire dockets, floats, EBA allowances and Xero, MYOB and QuickBooks sync.',
  'civdocs-vs-mcs-rental-software':
    'International equipment rental software for plant, tool, access and crane hire. See how CivDocs covers Australian wet hire dockets, Master Day Dockets, EBA allowances and machine profit.',
  'civdocs-vs-burgy':
    'Australian safety, compliance, plant maintenance and wet hire docket app with Xero invoicing. See how CivDocs adds dry hire, Master Day Dockets, EBA allowances and MYOB and QuickBooks sync.',
  'civdocs-vs-stayonhire':
    'Perth-built equipment rental software for dry hire and wet hire fleets with Xero sync. See how CivDocs covers operator dockets, Master Day Dockets, EBA allowances and Xero, MYOB and QuickBooks sync.',
  'civdocs-vs-visual-dispatch':
    'US-headquartered crane, rigging and concrete pumping dispatch software from RapidWorks. See how CivDocs covers Australian crane hire scheduling, dockets, EBA allowances and Xero, MYOB and QuickBooks sync.',
  'civdocs-vs-nextminute':
    'Job and project management software originally built for residential builders and trades, with an earthworks industry page. See how CivDocs covers phone prestarts, day dockets, EBA allowances and machine profit for Australian earthworks and civil crews.',
  'civdocs-vs-point-of-rental':
    'Global rental inventory management for equipment, event and party hire stores. See how CivDocs covers operated wet hire dockets, phone prestarts, EBA allowances and Xero, MYOB and QuickBooks sync.',
  'civdocs-vs-hirehop':
    'UK-founded cloud equipment rental software for dry-hire stock control and bookings. See how CivDocs covers Australian wet hire dockets, Master Day Dockets, EBA allowances and machine profit.',
  'civdocs-vs-jobpac':
    'Enterprise construction accounting ERP for large commercial contractors. See how CivDocs keeps Xero, MYOB or QuickBooks while tracking live civil project costs, prestarts, timesheets and dockets.',
  'civdocs-vs-fleetio':
    'Fleet maintenance software for inspections, work orders and service tracking. See how CivDocs links prestarts and servicing to dockets, EBA payroll, machine profit and invoicing.',
  'civdocs-vs-maintainx':
    'US workshop and facility CMMS priced per user. See how CivDocs covers hour and kilometre service timelines, civil prestarts, machine profit and Xero, MYOB or QuickBooks invoicing.',
  'civdocs-vs-servicesheet':
    'Australian QR hour and kilometre tracker. See how CivDocs adds full machine-type prestarts, field service reports, breakdown repairs and machine profit.',
};

const pricingRows = [
  {
    name: 'CivDocs',
    trial: '14 day free trial, no credit card',
    pricing: 'Priced for each business, based on its size, crew, fleet and modules',
    builtFor: 'Australian civil contractors and plant hire',
    highlight: true,
  },
  {
    name: 'Procore',
    trial: 'No free trial listed, custom quote',
    pricing: 'Upfront annual fee by product, based on Annual Construction Volume',
    builtFor: 'Owners, head contractors, subcontractors',
    highlight: false,
  },
  {
    name: 'Simpro',
    trial: 'Guided demo, no self-serve trial',
    pricing: 'Base plan plus add-ons, no prices published',
    builtFor: 'Service trades like electrical, plumbing and HVAC',
    highlight: false,
  },
  {
    name: 'Varicon',
    trial: 'No free trial listed, book a demo',
    pricing: 'Depends on team size and how your business works',
    builtFor: 'Civil contractors',
    highlight: false,
  },
  {
    name: 'Assignar',
    trial: 'Test drive booked through a demo',
    pricing: 'Tailored pricing, custom quote',
    builtFor: 'Civil contractors',
    highlight: false,
  },
  {
    name: 'HammerTech',
    trial: 'No free trial listed, get a demo',
    pricing: 'Tailored to construction volume, company size and support',
    builtFor: 'Construction safety',
    highlight: false,
  },
  {
    name: 'Record TIME',
    trial: 'Not listed on their pricing page',
    pricing: 'Modular, from $10 to $100 a month per module plus extra seats or sites',
    builtFor: 'Construction and civil, cleaning, delivery, field teams',
    highlight: false,
  },
  {
    name: 'Cloudcon',
    trial: 'Book a demo, no free trial mentioned',
    pricing: 'Not compared here',
    builtFor: 'Australian civil and hire businesses',
    highlight: false,
  },
  {
    name: 'Docketbook',
    trial: '7 day free trial on all plans',
    pricing: 'Plan built around docket volume and add-ons',
    builtFor: 'Civil, plant hire, transport and heavy industries',
    highlight: false,
  },
  {
    name: 'Kynection',
    trial: 'Book a free demo, no free trial mentioned',
    pricing: 'Modular, per-user model',
    builtFor: 'Civil construction, plus transport and other industries',
    highlight: false,
  },
  {
    name: 'Neo Intelligence',
    trial: 'Book a demo, no free trial mentioned',
    pricing: 'Packages that scale with workforce size and needs',
    builtFor: 'Subcontractors, including civil construction',
    highlight: false,
  },
  {
    name: 'Prestartr',
    trial: 'Get a quote, no free trial mentioned',
    pricing: 'Per user, per month, by user level, quoted on request',
    builtFor: 'Civil and mining contractors',
    highlight: false,
  },
  {
    name: 'EQUIPR',
    trial: 'Free consultation, no free trial mentioned',
    pricing: 'Not published on the pages checked',
    builtFor: 'Operated plant hire, crane hire and civil construction',
    highlight: false,
  },
  {
    name: 'CivilPro',
    trial: 'No free trial mentioned',
    pricing: 'Not published. Client and inspector seats are free',
    builtFor: 'Civil contractors, councils and asset owners',
    highlight: false,
  },
  {
    name: 'Workbench',
    trial: 'No free trial mentioned',
    pricing: 'Lite or Standard plans. Workbench Go is a paid mobile add-on',
    builtFor: 'Civil contractors in Australia and New Zealand',
    highlight: false,
  },
  {
    name: 'Plant Assessor',
    trial: 'Free level with digital machinery prestarts',
    pricing: 'Per machine, per month, by machine type',
    builtFor: 'Businesses operating or supplying machinery',
    highlight: false,
  },
  {
    name: 'SafetyCulture',
    trial: 'Free plan for small teams of up to 10',
    pricing: 'Free plan, Premium per seat, Enterprise custom',
    builtFor: 'Frontline teams across many industries',
    highlight: false,
  },
  {
    name: 'Baseplan',
    trial: 'Book a demo, no free trial mentioned',
    pricing: 'Not published on the page checked',
    builtFor: 'Equipment rental, dealership and service operations',
    highlight: false,
  },
  {
    name: 'QuarryLink',
    trial: 'QuarryLink Week after a discovery call and demo',
    pricing: 'Docket-based subscription, unlimited users and quarry locations',
    builtFor: 'Quarries',
    highlight: false,
  },
  {
    name: 'MyTrucking',
    trial: 'Book a demo, no free trial mentioned',
    pricing: 'Per vehicle used per month, no contracts and no setup costs',
    builtFor: 'Australian transport operators',
    highlight: false,
  },
  {
    name: 'Gary Software',
    trial: 'No free trial listed, tailored quote',
    pricing: 'Tailored quote with fixed-price rollout',
    builtFor: 'Crane and plant hire, manufacturing and distribution (AU/NZ)',
    highlight: false,
  },
  {
    name: 'MCS Rental Software',
    trial: 'No free trial listed, custom quote',
    pricing: 'Custom quote on enquiry',
    builtFor: 'International plant, tool, access and crane hire',
    highlight: false,
  },
  {
    name: 'Burgy',
    trial: '14 day free trial in metadata; site CTA is 30 minute demo',
    pricing: 'Not published (book a demo)',
    builtFor: 'Wet hire, safety and plant maintenance',
    highlight: false,
  },
  {
    name: 'StayOnHire',
    trial: '14 day free trial, no card',
    pricing: 'Per-asset modular pricing published on site (from $50/mo)',
    builtFor: 'Heavy equipment dry hire and wet hire fleets',
    highlight: false,
  },
  {
    name: 'Visual Dispatch',
    trial: 'No free trial listed, demo required',
    pricing: 'Not published (demo required)',
    builtFor: 'Crane, rigging and concrete pumping dispatch',
    highlight: false,
  },
  {
    name: 'NextMinute',
    trial: 'Monthly plan, demo available',
    pricing: 'AUD $299/month + GST for up to 5 users, then $30/month per extra user',
    builtFor: 'Residential builders, trades and earthworks job management',
    highlight: false,
  },
  {
    name: 'Point of Rental',
    trial: 'Demo required',
    pricing: 'Quote-based enterprise/store pricing',
    builtFor: 'Global equipment, event and party rental inventory',
    highlight: false,
  },
  {
    name: 'HireHop',
    trial: 'Starter free for 1 user, limited functionality',
    pricing: 'Professional $64/month first user + $32/month per additional user',
    builtFor: 'Cloud equipment rental stock control and bookings',
    highlight: false,
  },
  {
    name: 'Jobpac Connect',
    trial: 'Enterprise sales, no self-serve free trial',
    pricing: 'Enterprise implementation project',
    builtFor: 'Large commercial and tier-one/tier-two contractors',
    highlight: false,
  },
  {
    name: 'Fleetio',
    trial: '14-day free trial',
    pricing: 'USD $4 to $10 per vehicle/month, billed annually',
    builtFor: 'Fleet maintenance, inspections and work orders',
    highlight: false,
  },
  {
    name: 'MaintainX',
    trial: 'Free Basic plan',
    pricing: 'Essential US$20/user/mo annual; Premium US$65/user/mo annual',
    builtFor: 'US workshop and facility CMMS',
    highlight: false,
  },
  {
    name: 'ServiceSheet',
    trial: 'Up to 10 assets free for 90 days',
    pricing: 'First asset free; paid per active asset beyond the first',
    builtFor: 'Australian QR hour, kilometre and service reminder tracking',
    highlight: false,
  },
];

export default function ComparePage() {
  return (
    <div className="min-h-screen bg-[#FFFEFB]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: hubJsonLd }}
      />
      <Header />
      <main className="pt-20">
        {/* Hero */}
        <section className="bg-white border-b border-gray-100 py-12 sm:py-16 lg:py-20">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <nav className="flex items-center gap-2 text-xs text-gray-400 mb-6" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-[#FF8C32] transition-colors">
                CivDocs
              </Link>
              <span>/</span>
              <span className="text-gray-600">Compare</span>
            </nav>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1E1E1E] leading-tight tracking-tight mb-6">
              CivDocs vs the Competition: Civil and Plant Hire Software Compared
            </h1>
            <p className="text-base sm:text-lg text-gray-800 leading-relaxed mb-4 max-w-3xl font-medium">
              CivDocs suits Australian civil contractors and plant hire businesses that want logbooks,
              dockets, payroll, invoicing and job costs in one system. Each comparison page says who
              the other product is built for.
            </p>
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-4 max-w-3xl">
              Thirty one detailed comparisons between CivDocs and other software used by Australian civil
              contractors and plant hire businesses. Each page puts the features side by side, from
              plant hire logbooks and day dockets to payroll, invoicing and job costs, so you can see
              which one fits how your business gets paid.
            </p>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4 max-w-3xl">
              Ryan at Campbell Earthmoving says CivDocs saves them around 30 hours of admin every week.
              Harry at HLM Earthworks says end of month invoicing takes 20 minutes, not half a day.
            </p>
            <p className="text-sm text-gray-600 leading-relaxed mb-3 max-w-3xl">
              We make CivDocs. Each comparison notes where the other product is the better fit, and we
              checked the facts against public product docs as of December 2026.
            </p>
            <p className="text-sm text-gray-700 leading-relaxed mb-4 max-w-3xl">
              Looking for a multi-option shortlist?{' '}
              <Link href="/alternatives" className="text-[#FF8C32] hover:underline">
                Browse our software alternatives guides
              </Link>
              .
            </p>
            <p className="text-sm text-gray-500 mb-2">
              Checked by Darcy Wood, Founder of CivDocs · Last checked December 2026
            </p>
            <p className="text-sm font-medium text-gray-600 mb-3">Last verified: December 2026</p>
            <TrademarkNotice className="mb-8 max-w-3xl" />

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/signup"
                className="inline-flex items-center justify-center px-6 py-3 bg-[#FF8C32] text-white font-semibold rounded-xl hover:bg-[#e67d2a] transition-colors text-sm sm:text-base"
              >
                Start Free Trial
              </Link>
              <Link
                href="/book"
                className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 text-[#1E1E1E] font-semibold rounded-xl hover:border-[#FF8C32] hover:text-[#FF8C32] transition-colors text-sm sm:text-base"
              >
                Book a Call
              </Link>
            </div>
          </div>
        </section>

        {/* What is CivDocs? */}
        <section className="py-10 sm:py-12 border-b border-gray-100">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-xl sm:text-2xl font-semibold text-[#1E1E1E] mb-4">
              What is CivDocs?
            </h2>
            <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
              CivDocs is Australian software for civil contractors and plant hire companies. It covers
              the plant hire logbook, master day dockets, attachments, float fees, combos, per-client
              rates, truck loads, quarry dockets, prestarts, timesheets, scheduling, site diaries,
              progress claims, project costs and purchase orders. Everything the crew logs on site
              lands on the job ready to invoice, and invoices and payroll hours push straight into
              Xero, MYOB or QuickBooks. It shows you what&apos;s ready to claim, what&apos;s ready to
              invoice, which jobs are running hot and which machines are making money. You can start a
              14 day free trial today with no credit card, and it&apos;s set up in a day.
            </p>
          </div>
        </section>

        {/* Comparison cards */}
        <section className="py-12 sm:py-16">
          <div className="max-w-5xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl font-semibold text-[#1E1E1E] mb-8">
              All comparisons
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {comparisons.map((c) => (
                <Link
                  key={c.slug}
                  href={`/compare/${c.slug}`}
                  className="group block bg-white border border-gray-200 rounded-2xl p-6 hover:border-[#FF8C32] hover:shadow-md transition-all"
                >
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-xs font-semibold text-[#FF8C32] uppercase tracking-wide">
                      CivDocs vs
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#1E1E1E] mb-3 group-hover:text-[#FF8C32] transition-colors">
                    {c.competitor}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {competitorBlurbs[c.slug] ?? c.summary.slice(0, 160)}
                  </p>
                  <span className="text-[#FF8C32] text-sm font-semibold">
                    Read comparison
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Quick-reference table */}
        <section className="bg-white border-y border-gray-100 py-12 sm:py-16">
          <div className="max-w-5xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl font-semibold text-[#1E1E1E] mb-3">
              Free trials and pricing: CivDocs vs alternatives
            </h2>
            <p className="text-gray-600 text-sm mb-2">
              How each one lets you try it, and how pricing works.
            </p>
            <p className="text-gray-600 text-sm mb-6">
              Facts checked December 2026.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[500px]">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-3 pr-4 font-semibold text-gray-600 text-xs uppercase tracking-wide">Software</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-600 text-xs uppercase tracking-wide">Free trial</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-600 text-xs uppercase tracking-wide">Pricing</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-600 text-xs uppercase tracking-wide">Built for</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {pricingRows.map((row) => (
                    <tr key={row.name} className={row.highlight ? 'bg-orange-50/50' : undefined}>
                      <td className={`py-3 pr-4 ${row.highlight ? 'font-bold text-[#FF8C32]' : 'font-semibold text-gray-800'}`}>
                        {row.name}
                      </td>
                      <td className="py-3 px-4 text-gray-700">{row.trial}</td>
                      <td className="py-3 px-4 text-gray-700">{row.pricing}</td>
                      <td className="py-3 px-4 text-gray-700">{row.builtFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-16 border-b border-gray-100">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl font-semibold text-[#1E1E1E] mb-4">
              How we compared them
            </h2>
            <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
              We compared CivDocs with Procore, Simpro, Varicon, Assignar, HammerTech, Record TIME,
              Cloudcon, Docketbook, Kynection, Neo Intelligence, Prestartr, EQUIPR, CivilPro, Workbench,
              Plant Assessor, SafetyCulture, Baseplan, QuarryLink, MyTrucking, Gary Software, MCS Rental
              Software, Burgy, StayOnHire, Visual Dispatch, NextMinute, Point of Rental, HireHop, Jobpac
              Connect, Fleetio, MaintainX and ServiceSheet in December 2026 by
              reviewing each competitor&apos;s public website and product or pricing pages, and by
              checking those points against CivDocs features that are live in the product. We did not
              run paid trials of the other products for these pages, and we have not published
              hands-on benchmarks.
            </p>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-12 sm:py-16">
          <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1E1E1E] mb-4">
              Ready to try CivDocs?
            </h2>
            <p className="text-gray-600 mb-8 text-sm sm:text-base">
              Start a 14 day free trial today, no credit card required. Built for Australian civil
              contractors and plant hire businesses.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/signup"
                className="inline-flex items-center justify-center px-8 py-4 bg-[#FF8C32] text-white font-bold rounded-xl hover:bg-[#e67d2a] transition-colors text-base"
              >
                Start Free Trial
              </Link>
              <Link
                href="/book"
                className="inline-flex items-center justify-center px-8 py-4 border border-gray-300 text-[#1E1E1E] font-bold rounded-xl hover:border-[#FF8C32] hover:text-[#FF8C32] transition-colors text-base"
              >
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

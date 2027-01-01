'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import OptimizedImage from '@/components/OptimizedImage';
import HeroStackedTestimonials from '@/components/marketing/HeroStackedTestimonials';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import PageVideos from '@/components/marketing/PageVideos';

function FadeUp({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const linkClass = 'text-[#FF8C32] font-medium underline underline-offset-2 hover:text-[#e67d2a]';

const faqs = [
  {
    question: 'What is plant hire docket software?',
    answer:
      "Plant hire docket software replaces the paper docket book. In CivDocs, the operator logs the day in the plant hire logbook, the supervisor signs off, and a branded PDF day docket is created and emailed to the job's recipients. Those signed days then feed straight into invoicing.",
  },
  {
    question: 'What is plant hire software?',
    answer:
      'Plant hire software runs the day-to-day work of a plant hire company: booking machines and operators, recording hours and dockets, and invoicing clients. CivDocs covers the logbook, day dockets, scheduling, prestarts, jobs, client rates, invoicing, payroll hours and machine profit for Australian plant hire companies.',
  },
  {
    question: 'Does CivDocs handle both wet hire and dry hire?',
    answer:
      "Yes. Wet hire days are logged in the logbook and turned into day dockets. For dry hire, scheduling a machine or attachment on a job adds it to the job's revenue automatically, so the charges are there at invoicing.",
  },
  {
    question: 'How does a plant hire docket become an invoice?',
    answer:
      'Signed logbook days, materials and charges, and floats land on the job. Open the job, click Create invoice, click Add line item, pick the date range and Select all. The invoice syncs to Xero, MYOB or QuickBooks as a draft, so you can check it and send it from your accounting software.',
  },
  {
    question: "Can the supervisor sign off if he's not on site?",
    answer: 'Yes. The operator can hand the phone to the supervisor on site, or send the sign-off to him by SMS or email.',
  },
  {
    question: 'Who receives the day docket?',
    answer:
      "Each job has its own list of day docket recipients, tagged as supervisor, engineer, office staff or other. Every docket created on that job is emailed to them automatically.",
  },
  {
    question: 'Can I charge different rates to different clients?',
    answer:
      "Yes. Set different machine and labour charge-out rates for each client. If the job is linked to that client, CivDocs charges the client's rate. Payment terms and a fuel levy can also be set per client.",
  },
  {
    question: 'Does CivDocs connect to Xero, MYOB and QuickBooks?',
    answer:
      "Yes. Invoices sync to Xero, MYOB or QuickBooks as drafts, and signed-off hours push into Xero, MYOB or QuickBooks payroll as a draft timesheet. Day dockets are attached to the invoice for Xero and QuickBooks. MYOB doesn't support attachments on invoices.",
  },
  {
    question: 'How does CivDocs stop the same day being invoiced twice?',
    answer:
      "Once a logbook day or charge is invoiced, it's marked as invoiced, and the job shows what's still left to invoice. If something does get billed twice, CivDocs flags it.",
  },
  {
    question: 'Can CivDocs handle sites with lots of machines?',
    answer:
      'Yes. On big hourly hire sites, operators do their prestart and log their hours, and the admin creates one master day docket for the day. A month of master dockets can be selected and invoiced in one go.',
  },
  {
    question: 'Does CivDocs handle EBA and CFMEU allowances automatically?',
    answer:
      'Yes. CivDocs handles EBA and CFMEU allowances automatically, including site, meal and crib, and travel allowances, calculated on the job. Once the supervisor signs off, the hours, overtime and allowances push into Xero, MYOB or QuickBooks payroll as a draft timesheet for your payroll team to check.',
  },
  {
    question: 'How much does CivDocs cost?',
    answer:
      'Pricing is custom for each business, based on its size, crew, fleet and the modules it needs. Book a call or start a 14 day free trial.',
  },
  {
    question: 'What is operated plant hire software?',
    answer:
      "Operated plant hire, also called wet hire, is when the machine goes out with an operator. CivDocs runs operated plant hire from the operator's phone: the prestart, machine hours, attachments, allowances and supervisor sign-off all flow into a branded day docket and a draft invoice in Xero, MYOB or QuickBooks.",
  },
];

export default function PlantHirePage() {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  const plantHireTestimonials = [
    {
      quote: 'Being able to be certain we aren\'t missing float fees or attachments is game-changing.',
      name: 'Reece',
      company: 'Glade Civil',
      logoSrc: '/homepage_logos/4.png',
      logoAlt: 'Glade Civil',
      logoBg: '#ffffff',
      logoContain: true,
    },
    {
      quote:
        'Day dockets are perfect for what we do. The supervisor and the office get a copy at the end of each day, so everyone is on the same page.',
      name: 'John Lynch',
      company: 'JAL Civil Earthworks',
      logoSrc: '/capability-statement/Jal.png',
      logoAlt: 'JAL Civil Earthworks',
      logoBg: '#ffffff',
      logoContain: true,
    },
    {
      quote:
        'CivDocs saves us around 30 hours of admin every week, I can spend that time on site instead of stuck behind a desk.',
      name: 'Ryan',
      company: 'Campbell Earthmoving',
      logoSrc: '/homepage_logos/6.png',
      logoAlt: 'Campbell Earthmoving',
      logoBg: '#ffffff',
      logoContain: true,
    },
  ];

  return (
    <div className="min-h-screen bg-[#FFFEFB] overflow-x-hidden">
      <Header />
      <div className="pt-20">
        <section className="pt-20 pb-[130px] bg-[#FFFEFB]">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="text-center lg:text-left">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#1E1E1E] mb-6">
                  Plant hire software Australia, from the logbook to the invoice
                </h1>
                <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                  CivDocs is plant hire software for Australian fleets running operated plant hire (wet hire) and dry hire, including mobile crane and Franna fleets. Operators log prestarts, machine hours, attachments, allowances and supervisor sign-off on their phone, and signed day dockets turn into draft invoices in Xero, MYOB or QuickBooks in minutes.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-4">
                  <Link
                    href="/signup"
                    className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-[#FF8C32] to-[#F5B041] text-white font-semibold text-lg rounded-full hover:shadow-2xl hover:scale-105 transition-all"
                  >
                    Start free trial
                  </Link>
                  <Link
                    href="/book"
                    className="inline-flex items-center justify-center px-8 py-4 bg-white border-2 border-gray-300 text-gray-900 font-semibold text-lg rounded-full hover:border-[#FF8C32] hover:text-[#FF8C32] transition-all"
                  >
                    Book a call
                  </Link>
                </div>
                <p className="text-sm text-gray-500 mb-8 lg:mb-0">14 day free trial. Pricing is set for each business.</p>
              </div>

              <div className="flex items-center justify-center">
                <button
                  onClick={() => setIsVideoModalOpen(true)}
                  className="relative w-full max-w-[200px] sm:max-w-[240px] md:max-w-[280px] cursor-pointer hover:scale-105 transition-transform duration-200 focus:outline-none focus:ring-2 focus:ring-[#FF8C32] focus:ring-offset-2 rounded-2xl"
                  aria-label="Play logbook video"
                >
                  <OptimizedImage
                    src="/logbook/Logbookvidplaceholder.png"
                    alt="Logbook Video Preview"
                    width={400}
                    height={800}
                    className="w-full h-auto"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 bg-white/90 rounded-full flex items-center justify-center shadow-lg">
                      <svg className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-[#FF8C32] ml-0.5 sm:ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </section>

        <PageVideos path="/plant-hire" />

        <section className="relative z-10 bg-[#FFFEFB] pb-16 sm:pb-20">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
            <FadeUp>
              <HeroStackedTestimonials testimonials={plantHireTestimonials} sectionClassName="w-full lg:pt-0" />
              <p className="mt-8 text-lg text-gray-600 leading-relaxed max-w-4xl mx-auto text-center">
                Harry at HLM Earthworks says end of month invoicing takes 20 minutes, not half a day. Rob at HRV Earthmoving says cutting out paper docket runs and manual chasing saves around 30 hours a week.
              </p>
            </FadeUp>
          </div>
        </section>

        <section className="py-24 bg-[#FFFEFB]">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <FadeUp>
              <div className="max-w-3xl">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1E1E1E] mb-6">
                  What CivDocs does for plant hire companies
                </h2>
                <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                  CivDocs runs plant hire work from the operator&apos;s logbook through to the invoice. It&apos;s built for plant hire companies doing wet hire across clients&apos; jobs, and it handles dry hire through scheduling. Plant hire view mode is built around hourly hire work, jobs, the logbook and day dockets.
                </p>
                <ul className="space-y-4">
                  <li className="text-lg text-gray-700 leading-relaxed">
                    <span className="font-semibold text-[#1E1E1E]">Wet hire:</span> the operator does a prestart, logs hours, attachments, labour, travel and charges, gets supervisor sign-off and creates the day docket.
                  </li>
                  <li className="text-lg text-gray-700 leading-relaxed">
                    <span className="font-semibold text-[#1E1E1E]">Dry hire:</span> machines and attachments scheduled onto a job are added to the job&apos;s revenue automatically, so the charges are there at invoicing.
                  </li>
                  <li className="text-lg text-gray-700 leading-relaxed">
                    <span className="font-semibold text-[#1E1E1E]">Invoicing:</span> pick a date range on the job, select all, and the invoice lands in Xero, MYOB or QuickBooks as a draft.
                  </li>
                  <li className="text-lg text-gray-700 leading-relaxed">
                    <span className="font-semibold text-[#1E1E1E]">Payroll:</span> EBA and CFMEU allowances are handled automatically, and signed-off hours push into Xero, MYOB or QuickBooks payroll as a draft timesheet.
                  </li>
                </ul>
              </div>
            </FadeUp>
          </div>
        </section>

        <section className="py-24 lg:py-32 bg-[#FFFEFB]">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <FadeUp className="max-w-3xl">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1E1E1E] mb-6">
                Paper docket books cost plant hire companies money
              </h2>
              <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                Operators used paper docket books. At the end of the month the office collected everyone&apos;s books and added up machine hours, attachments and float fees by hand, then typed it all into the accounting software. A lot of the time things got missed. Admins couldn&apos;t see anyone&apos;s logbook because it was sitting in a paper book in the cab.
              </p>
              <p className="text-xl text-gray-600 leading-relaxed">
                With CivDocs, admins have access to every logbook at all times. Instead of chasing a photo of a docket book, they open the app and see what&apos;s been going on that week.
              </p>
            </FadeUp>
          </div>
        </section>

        <section id="logbook" className="pt-20 pb-24 lg:pt-32 lg:pb-36 bg-[#FFFEFB] scroll-mt-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="flex flex-col gap-12 lg:grid lg:grid-cols-2 lg:items-start lg:gap-16 xl:gap-20">
              <FadeUp>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1E1E1E] mb-6">
                  From the plant hire logbook to the invoice
                </h2>
                <ol className="space-y-5 mb-8">
                  {[
                    {
                      title: 'Prestart.',
                      body: "The operator taps Add prestart and does their prestart on the machine. A fault alerts the mechanic and shows on the dashboard until it's marked fixed.",
                    },
                    {
                      title: 'Log hours.',
                      body: 'They tap Log hours, pick the times for the day and put their breaks in. Custom rates such as overtime, triple time, night shifts and inclement weather can be set up so the day is charged correctly.',
                    },
                    {
                      title: 'Add the extras.',
                      body: "Attachments like GPS, a UTS or a hammer, float shifts, labour and travel hours, the client's own docket, and materials and charges such as a load of topsoil.",
                    },
                    {
                      title: 'Supervisor sign-off.',
                      body: "The operator hands the phone to the supervisor on site, or sends the sign-off by SMS or email if he's off site.",
                    },
                    {
                      title: 'Create the day docket.',
                      body: 'A branded PDF docket is created and emailed automatically to the day docket recipients set on that job.',
                    },
                    {
                      title: 'Invoice.',
                      body: 'On the job, click Create invoice, pick the date range and Select all. The invoice lands in Xero, MYOB or QuickBooks as a draft, with the day dockets attached for Xero and QuickBooks.',
                    },
                  ].map((step, index) => (
                    <li key={step.title} className="flex items-start gap-4">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#FF8C32] to-[#F5B041] text-white font-semibold">
                        {index + 1}
                      </span>
                      <p className="text-lg text-gray-700 leading-relaxed">
                        <span className="font-semibold text-[#1E1E1E]">{step.title}</span> {step.body}
                      </p>
                    </li>
                  ))}
                </ol>
                <p className="text-lg text-gray-600 leading-relaxed">
                  See the <Link href="/features/logbook" className={linkClass}>digital plant hire logbook</Link>,{' '}
                  <Link href="/features/logbook/supervisor-sign-off" className={linkClass}>supervisor sign-off</Link> and{' '}
                  <Link href="/features/logbook/day-dockets" className={linkClass}>day dockets</Link>.
                </p>
              </FadeUp>
              <FadeUp delay={0.1} className="flex flex-col items-center gap-8">
                <OptimizedImage
                  src="/images/device/m-logbook-day.webp"
                  alt="CivDocs plant hire logbook on a phone showing a completed prestart, hours logged and the supervisor sign-off button"
                  width={940}
                  height={2000}
                  className="h-auto w-[min(100%,280px)] sm:w-[320px]"
                  sizes="(max-width: 640px) 280px, 320px"
                />
                <OptimizedImage
                  src="/images/device/m-day-docket-preview.webp"
                  alt="CivDocs branded day docket preview on a phone with machine hours, labour and the supervisor's signature"
                  width={940}
                  height={2000}
                  className="h-auto w-[min(100%,280px)] sm:w-[320px]"
                  sizes="(max-width: 640px) 280px, 320px"
                />
              </FadeUp>
            </div>
          </div>
        </section>

        <section className="py-24 bg-[#FFFEFB]">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <FadeUp className="max-w-3xl">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1E1E1E] mb-6">
                Wet hire software for machines that go out with an operator
              </h2>
              <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                Wet hire means the machine goes out with an operator, and the client pays for the hours worked. That only works if every hour, attachment and extra charge ends up on a docket the supervisor agrees to.
              </p>
              <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                In the CivDocs logbook, the operator logs the machine hours, work completed, attachments, labour, travel, the client&apos;s docket and materials and charges. After sign-off, the day docket shows the machine and its hours, labour and travel, attachments, and materials and charges. An operator can split their day across up to 10 jobs.
              </p>
              <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                On big hourly hire sites, operators just do their prestart and log their hours. At the end of the day the admin creates one{' '}
                <Link href="/features/logbook/master-day-dockets" className={linkClass}>master day docket</Link> with every machine and hour already there, adjusts anything, then signs it off or sends it to the supervisor.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Read more about <Link href="/plant-hire/wet-hire-dockets" className={linkClass}>wet hire dockets</Link>.
              </p>
            </FadeUp>
          </div>
        </section>

        <section className="py-24 bg-[#FFFEFB]">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <FadeUp className="max-w-3xl">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1E1E1E] mb-6">
                Dry hire scheduled onto the job and ready to invoice
              </h2>
              <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                Dry hire is when a machine or attachment goes out without an operator. In CivDocs scheduling, you drag the job on and drop machines and attachments onto it. Scheduling a machine or attachment on a job adds it to the job&apos;s revenue automatically, so the dry hire charges are already there at invoicing time.
              </p>
              <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                Scheduling has month, week and day views, and warns you if someone is on approved leave or already scheduled on another job that day.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Read more about <Link href="/plant-hire/dry-hire" className={linkClass}>dry hire software</Link>.
              </p>
            </FadeUp>
          </div>
        </section>

        <section className="py-24 bg-[#FFFEFB]">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <FadeUp>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1E1E1E] mb-8">
                Attachments, floats and extras that never made it onto the docket
              </h2>
              <div className="overflow-x-auto rounded-2xl border border-orange-100 bg-white shadow-sm mb-8">
                <table className="min-w-full text-left text-sm sm:text-base text-gray-700">
                  <thead className="bg-orange-50/70 text-[#1E1E1E]">
                    <tr>
                      <th className="px-4 py-3 font-semibold border-b border-orange-100">Charge</th>
                      <th className="px-4 py-3 font-semibold border-b border-orange-100">How CivDocs handles it</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Attachments (GPS, UTS, hammers)', 'Operators add the attachment in the logbook each time they use it. Each attachment is charged at a flat daily rate or an hourly rate, and rolls onto the day docket, the job and the invoice.'],
                      ['Float shifts', 'CivDocs flags when a machine moves between jobs and asks the operator if they want to add a float. Float charges can have a flat rate, a per-kilometre rate past a distance threshold, and waiting time. The float goes on the docket with its own receipt.'],
                      ['Materials and charges', 'Custom materials and charges, priced per tonne, per item, per load or however you charge. They land on the day docket for sign-off and on the job for invoicing.'],
                      ['Travel hours', 'Added in the logbook, charged at a labour rate or a machine rate.'],
                      ["Client's own docket", "The operator can add the client's docket, and it shows on your day docket for cross-referencing."],
                      ['Combos', 'Plant that goes out together, like a truck and tag trailer carrying an excavator and a posi track, can be set up as one combo with its own charge-out rate.'],
                      ['Fuel levy', 'Set per client, as a percentage on particular machines or against a budgeted fuel rate.'],
                    ].map(([charge, handling]) => (
                      <tr key={charge}>
                        <td className="px-4 py-3 border-b border-gray-100 align-top font-medium text-[#1E1E1E]">{charge}</td>
                        <td className="px-4 py-3 border-b border-gray-100 align-top">{handling}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed">
                See <Link href="/features/plant-and-equipment/attachments" className={linkClass}>attachments</Link>,{' '}
                <Link href="/features/plant-and-equipment/float-fees" className={linkClass}>float fees</Link>,{' '}
                <Link href="/features/jobs/materials-and-charges" className={linkClass}>materials and charges</Link> and{' '}
                <Link href="/features/plant-and-equipment/combos" className={linkClass}>combos</Link>.
              </p>
            </FadeUp>
          </div>
        </section>

        <section className="py-24 bg-[#FFFEFB]">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <FadeUp className="max-w-3xl">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1E1E1E] mb-6">
                Charge each client at their agreed rate
              </h2>
              <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                Set different rates for different clients, for machines and labour charge-out. If the job selected is linked to a client, CivDocs charges that client&apos;s rate instead of the machine&apos;s normal rate. Payment terms and a fuel levy can also be set for each client. Rates are set per client, not per job.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                See <Link href="/plant-hire/client-rates" className={linkClass}>plant hire charge out rates for each client</Link>.
              </p>
            </FadeUp>
          </div>
        </section>

        <section className="py-24 bg-[#FFFEFB]">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="flex flex-col gap-12 lg:grid lg:grid-cols-2 lg:items-start lg:gap-16 xl:gap-20">
              <FadeUp>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1E1E1E] mb-6">
                  Plant hire invoicing at the end of the month
                </h2>
                <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                  Create an invoice from the Jobs page, the job itself or the dashboard. Click Add line item to pull up everything on the job that can be invoiced: logbook days, materials and charges, and floats, each with its docket number. Pick the date range, for example the 1st to the 30th, and click Select all.
                </p>
                <ul className="space-y-3 mb-6">
                  <li className="text-lg text-gray-700 leading-relaxed">
                    <span className="font-semibold text-[#1E1E1E]">Combine line items</span> pushes the lines through as a bulk amount of hours instead of line by line.
                  </li>
                  <li className="text-lg text-gray-700 leading-relaxed">
                    <span className="font-semibold text-[#1E1E1E]">PO</span> puts the client&apos;s PO number, stored on the CivDocs job, into the PO field on the Xero invoice.
                  </li>
                  <li className="text-lg text-gray-700 leading-relaxed">
                    <span className="font-semibold text-[#1E1E1E]">No double billing:</span> once a logbook day or charge is invoiced, it&apos;s marked as invoiced, and the job shows what&apos;s still left to invoice.
                  </li>
                  <li className="text-lg text-gray-700 leading-relaxed">
                    On sites using master day dockets, select a month of master dockets and invoice in one go.
                  </li>
                </ul>
                <p className="text-lg text-gray-600 leading-relaxed">
                  See <Link href="/plant-hire/end-of-month-invoicing" className={linkClass}>end-of-month invoicing</Link>,{' '}
                  <Link href="/features/invoicing/dockets-attached" className={linkClass}>dockets attached to invoices</Link> and{' '}
                  <Link href="/integrations/xero/invoicing" className={linkClass}>Xero invoicing</Link>.
                  {' '}
                  For hourly, wet hire, dry hire and earthmoving billing, see{' '}
                  <Link href="/plant-hire/hourly-plant-hire-invoicing" className={linkClass}>hourly plant hire invoicing</Link>,{' '}
                  <Link href="/plant-hire/wet-hire-invoicing" className={linkClass}>wet hire invoicing</Link>,{' '}
                  <Link href="/plant-hire/dry-hire-invoicing" className={linkClass}>dry hire invoicing</Link> and{' '}
                  <Link href="/plant-hire/earthmoving-invoicing-software" className={linkClass}>earthmoving invoicing software</Link>.
                </p>
              </FadeUp>
              <FadeUp delay={0.1}>
                <OptimizedImage
                  src="/images/device/d-jobs-list.webp"
                  alt="CivDocs Plant Hire Jobs list showing each job's machines, hours, revenue and Create Invoice button"
                  width={1600}
                  height={1064}
                  className="h-auto w-full rounded-2xl shadow-md"
                  sizes="(max-width: 768px) 90vw, 560px"
                />
              </FadeUp>
            </div>
          </div>
        </section>

        <section id="scheduling" className="pt-20 pb-24 bg-[#FFFEFB] scroll-mt-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <FadeUp className="max-w-3xl">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1E1E1E] mb-6">
                Scheduling that tells everyone where to be
              </h2>
              <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                Scheduling is a drag-and-drop board showing every job, project and person by month, week or day. Drop jobs on, then people, machines, trucks and floats into them, and pair operators to machines. When you hit Release, the crew get an SMS with the site, a map pin, the supervisor&apos;s number and the site contact.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                See <Link href="/features/scheduling" className={linkClass}>scheduling</Link>.
              </p>
            </FadeUp>
          </div>
        </section>

        <section id="payroll" className="pt-20 pb-24 bg-[#FFFEFB] scroll-mt-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <FadeUp>
              <div className="max-w-3xl mb-16">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1E1E1E] mb-6">
                  Payroll with automatic EBA and CFMEU allowances
                </h2>
                <p className="text-xl text-gray-600 leading-relaxed">
                  CivDocs handles EBA and CFMEU allowances automatically. When an operator fills in their logbook and the supervisor signs off, those hours, including overtime and allowances, push into Xero, MYOB or QuickBooks payroll as a draft timesheet. Your payroll team reviews it, makes any changes they need, and approves.
                </p>
              </div>
            </FadeUp>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
              {[
                { n: '1', title: 'Operator logs hours on site', body: 'Hours, overtime, attachments and allowances are recorded in the logbook, all from the operator\'s phone.' },
                { n: '2', title: 'Supervisor signs off', body: 'Once the supervisor signs off, those hours, including overtime and allowances, push into Xero, MYOB or QuickBooks payroll as a draft timesheet.' },
                { n: '3', title: 'Office reviews and approves', body: 'Your payroll team reviews the draft timesheet, makes any changes they need, and approves.' },
              ].map((step, i) => (
                <FadeUp key={step.n} delay={i * 0.1}>
                  <div className="bg-gradient-to-b from-white to-[#f4f4f4] rounded-2xl shadow-sm p-8 h-full">
                    <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-[#FF8C32] to-[#F5B041] rounded-xl mb-4">
                      <span className="text-white font-bold text-xl">{step.n}</span>
                    </div>
                    <h3 className="text-xl font-semibold text-[#111827] mb-3">{step.title}</h3>
                    <p className="text-[#6B7280] leading-relaxed">{step.body}</p>
                  </div>
                </FadeUp>
              ))}
            </div>

            <FadeUp>
              <div className="rounded-2xl border border-orange-100 bg-gradient-to-br from-white to-orange-50/40 p-8 sm:p-10 shadow-sm mb-20">
                <div className="max-w-2xl mb-8">
                  <h3 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">
                    Automatic EBA and CFMEU allowances built in
                  </h3>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    CivDocs was built for civil construction, so EBA and CFMEU allowances are calculated on the job, not added by hand by your admin team at the end of the week.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="rounded-xl bg-white border border-gray-200 p-6 shadow-sm">
                    <h4 className="font-semibold text-gray-900 mb-2">Site allowance</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">Calculated automatically based on the job and hours worked. It&apos;s already on the pay run.</p>
                  </div>
                  <div className="rounded-xl bg-white border border-gray-200 p-6 shadow-sm">
                    <h4 className="font-semibold text-gray-900 mb-2">Meal and crib allowance</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">Triggered automatically once an employee works past the threshold hours on the job.</p>
                  </div>
                  <div className="rounded-xl bg-white border border-gray-200 p-6 shadow-sm">
                    <h4 className="font-semibold text-gray-900 mb-2">Travel allowance</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">Applied per day worked, and pushed straight through to the draft pay run.</p>
                  </div>
                </div>
              </div>
            </FadeUp>

            <FadeUp>
              <h3 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-5">Overtime calculated automatically</h3>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Set the overtime rules once per employee, time and a half after 8 hours, double time after that, whatever your EBA says. From then on, CivDocs applies the right rates every time. Overtime hours are broken out separately in the logbook and in the pay run, so your payroll team knows exactly what they&apos;re approving.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                See <Link href="/features/payroll" className={linkClass}>payroll</Link>.
              </p>
            </FadeUp>
          </div>
        </section>

        <section id="compliance" className="pt-20 pb-24 bg-[#FFFEFB] scroll-mt-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <FadeUp>
              <div className="max-w-3xl mb-16">
                <p className="text-sm font-bold uppercase tracking-widest text-[#FF8C32] mb-3">Machine Compliance</p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1E1E1E] mb-6">
                  Every compliance document, one place. One click to share.
                </h2>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Store risk assessments, service history, operator manuals, insurance certificates, and operator tickets against each machine in CivDocs. When an engineer, project manager, or supervisor needs to see them, you send a link in seconds, no Dropbox hunting, no email chains.
                </p>
              </div>
            </FadeUp>

            <div className="flex flex-col gap-12 lg:grid lg:grid-cols-2 lg:items-start lg:gap-12 mb-20">
              <FadeUp>
                <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">Your machine library</p>
                <div className="overflow-hidden rounded-2xl border border-gray-200 shadow-lg">
                  <OptimizedImage
                    src="/machinehomepageattachements/machine-compliance-list.png"
                    alt="CivDocs machine compliance list, risk assessments, service history, operator tickets per machine"
                    width={1024}
                    height={768}
                    className="w-full h-auto"
                    sizes="(max-width: 768px) 90vw, 520px"
                    quality={95}
                  />
                </div>
              </FadeUp>
              <FadeUp delay={0.12}>
                <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">What the recipient sees</p>
                <div className="overflow-hidden rounded-2xl border border-gray-200 shadow-lg">
                  <OptimizedImage
                    src="/machinehomepageattachements/machine-compliance-export.png"
                    alt="CivDocs compliance export page, what a client or engineer sees after receiving the link"
                    width={1024}
                    height={1400}
                    className="w-full h-auto"
                    sizes="(max-width: 768px) 90vw, 520px"
                    quality={95}
                  />
                </div>
              </FadeUp>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
              {[
                {
                  title: 'Everything stored per machine',
                  body: 'Risk assessment, service history, operator manual, insurances, and operator tickets & VOCs, all attached directly to the machine in CivDocs.',
                },
                {
                  title: 'No risk assessment? Create one free.',
                  body: 'CivDocs includes a free risk assessment generator. Build one in minutes and attach it straight to the machine.',
                  link: { label: 'Generate a free risk assessment', href: '/free-tools/risk-assessment' },
                },
                {
                  title: 'Export in one click',
                  body: 'Hit "Export data", enter a name and email or phone number, and CivDocs sends them a link. They can view and download everything, no CivDocs account needed.',
                },
                {
                  title: 'No account required to view',
                  body: 'The recipient gets a clean, branded compliance page with all documents available to view or download. Nothing to install. Nothing to log into.',
                },
                {
                  title: 'Stop digging through Dropbox',
                  body: 'No more hunting through shared drives to find the right service record for the right machine and forwarding it manually. It\'s already there, one link covers everything.',
                },
                {
                  title: 'Looks professional',
                  body: 'Your client or engineer gets a clean, well-presented compliance pack with your company name. First impressions matter on Tier One sites.',
                },
              ].map(({ title, body, link }, i) => (
                <FadeUp key={title} delay={(i % 3) * 0.08}>
                  <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm h-full">
                    <h4 className="font-semibold text-gray-900 mb-2">{title}</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">{body}</p>
                    {link && (
                      <a href={link.href} className="mt-3 inline-block text-sm font-semibold text-[#FF8C32] hover:underline">
                        {link.label}
                      </a>
                    )}
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 bg-[#FFFEFB]">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <FadeUp className="max-w-3xl">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1E1E1E] mb-6">
                See which machines are making money
              </h2>
              <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                Each machine&apos;s Earnings and upkeep shows everything it has earned in CivDocs over any time frame, minus servicing, repayments and fuel, owned or hired in. Service reminder emails go out before a machine is due.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                See <Link href="/plant-hire/machine-profit" className={linkClass}>machine profit</Link>,{' '}
                <Link href="/features/plant-and-equipment/service-reminders" className={linkClass}>service reminders</Link>,{' '}
                <Link href="/features/plant-and-equipment/service-history" className={linkClass}>machine service history</Link>,{' '}
                <Link href="/civil-contractors/plant-maintenance-software-australia" className={linkClass}>plant maintenance software Australia</Link> and{' '}
                <Link href="/best/plant-maintenance-and-service-history-software-australia" className={linkClass}>best plant maintenance and service history software</Link>.
              </p>
            </FadeUp>
          </div>
        </section>

        <section className="py-24 bg-[#FFFEFB]">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <FadeUp>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1E1E1E] mb-8">
                Paper docket books vs CivDocs for plant hire
              </h2>
              <div className="overflow-x-auto rounded-2xl border border-orange-100 bg-white shadow-sm">
                <table className="min-w-full text-left text-sm sm:text-base text-gray-700">
                  <thead className="bg-orange-50/70 text-[#1E1E1E]">
                    <tr>
                      <th className="px-4 py-3 font-semibold border-b border-orange-100">Job</th>
                      <th className="px-4 py-3 font-semibold border-b border-orange-100">Paper docket books</th>
                      <th className="px-4 py-3 font-semibold border-b border-orange-100">CivDocs</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Recording the day', 'Written in a carbon copy book in the cab', 'Logged on the operator\'s phone, with prestart, hours, attachments and charges'],
                      ['Supervisor sign-off', "Supervisor signs the book if they're there", 'On the phone, or by SMS or email if the supervisor is off site'],
                      ['Getting the docket to the client', 'Carbon copy collected or photographed', 'Branded PDF emailed automatically to the recipients set on the job'],
                      ['Attachments and floats', 'Often missed or written on the back', 'Added in the logbook, and floats flagged when a machine moves jobs'],
                      ['Seeing what crews did this week', 'Chase the books', "Admins open any employee's logbook at any time"],
                      ['End of month', 'Add up books by hand and retype into accounting software', 'Pick the date range, Select all, draft invoice in Xero, MYOB or QuickBooks'],
                      ['Billing the same day twice', 'Easy to do by mistake', 'Invoiced items are marked, and billing twice is flagged'],
                      ['Which machines make money', 'Spreadsheet once a year, or gut feel', 'Earnings and upkeep for each machine, owned or hired in'],
                      ['EBA and CFMEU allowances', 'Worked out by hand from paper dockets at the end of the week', 'Handled automatically, with signed-off hours pushed to payroll as a draft timesheet'],
                    ].map(([job, paper, civdocs]) => (
                      <tr key={job}>
                        <td className="px-4 py-3 border-b border-gray-100 align-top font-medium text-[#1E1E1E]">{job}</td>
                        <td className="px-4 py-3 border-b border-gray-100 align-top">{paper}</td>
                        <td className="px-4 py-3 border-b border-gray-100 align-top">{civdocs}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </FadeUp>
          </div>
        </section>

        <section className="py-24 bg-[#FFFEFB]">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <FadeUp>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1E1E1E] mb-10">
                Plant hire businesses running on CivDocs
              </h2>
            </FadeUp>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  href: '/case-studies/hrv-earthmoving',
                  title: 'HRV Earthmoving',
                  text: 'Final trim grader and dozer hire in Boisdale, Victoria. Stopped paying an employee to drive around collecting paper dockets, and saves around 30 hours a week.',
                  image: '/images/case-studies/hrv-earthmoving/hrv-earthmoving-photo-1-cat-d6r-dozer-hrv-branded.jpg',
                  alt: 'CAT D6R dozer with HRV Earthmoving branding',
                },
                {
                  href: '/case-studies/msc-plant-hire',
                  title: 'MSC Plant Hire',
                  text: 'Grader hire near Mackay, Queensland. Travel hours and GPS and UTS hours are logged properly, and supervisors sign off by SMS on council grading work.',
                  image: '/images/case-studies/msc-plant-hire/msc-plant-hire-photo-1-cat-140m-grader-223-rail-corridor.jpg',
                  alt: 'CAT 140M grader on a rail corridor for MSC Plant Hire',
                },
                {
                  href: '/case-studies/dmr-one-plant-hire',
                  title: 'DMR One Plant Hire',
                  text: 'Grader wet hire around Roma and Central Queensland, using the logbook and cost tracking.',
                  image: '/images/pages/features-logbook.webp',
                  alt: 'CivDocs logbook screen used for plant hire days',
                },
                {
                  href: '/case-studies/egh-grader-hire',
                  title: 'EGH Grader Hire',
                  text: 'Wet hire fleet in South Australia, moved off paper dockets.',
                  image: '/images/case-studies/egh-grader-hire/egh-grader-hire-photo-1-hitachi-excavator-egh-civil-branding.jpg',
                  alt: 'Hitachi excavator with EGH Civil branding',
                },
                {
                  href: '/case-studies/maxx-civil',
                  title: 'Maxx Civil',
                  text: 'Owner-operator combo hire, a posi-track, excavator and truck on hourly rates, moved off paper.',
                  image: '/images/pages/wave2-jobs.webp',
                  alt: 'CivDocs plant hire jobs list',
                },
              ].map((card, i) => (
                <FadeUp key={card.href} delay={i * 0.05}>
                  <Link
                    href={card.href}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all h-full"
                  >
                    <OptimizedImage
                      src={card.image}
                      alt={card.alt}
                      width={1440}
                      height={804}
                      className="h-44 w-full object-cover"
                      sizes="(max-width: 768px) 90vw, 360px"
                    />
                    <div className="p-6">
                      <h3 className="text-base font-semibold text-[#1E1E1E] group-hover:text-[#FF8C32] transition-colors">{card.title}</h3>
                      <p className="mt-2 text-sm text-gray-500 leading-snug">{card.text}</p>
                    </div>
                  </Link>
                </FadeUp>
              ))}
            </div>
            <p className="mt-8 text-lg text-gray-600">
              See <Link href="/case-studies" className={linkClass}>all case studies</Link>.
            </p>
          </div>
        </section>

        <section className="py-24 bg-[#FFFEFB]">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <FadeUp className="max-w-3xl">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1E1E1E] mb-6">
                Comparing CivDocs with other plant hire software
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                If you&apos;re weighing up CivDocs against another system, see{' '}
                <Link href="/compare/civdocs-vs-cloudcon" className={linkClass}>CivDocs vs Cloudcon</Link> and{' '}
                <Link href="/compare" className={linkClass}>all comparisons</Link>.{' '}
                Comparing plant hire software? Start with the{' '}
                <Link href="/best/plant-hire-software-australia" className={linkClass}>
                  best plant hire software in Australia
                </Link>{' '}
                guide.{' '}
                Looking for a HireYard alternative? See the{' '}
                <Link href="/alternatives/hireyard" className={linkClass}>
                  HireYard alternative
                </Link>{' '}
                page.{' '}
                For earthmoving crews, see the{' '}
                <Link href="/best/earthmoving-software-australia" className={linkClass}>
                  best earthmoving software in Australia
                </Link>{' '}
                guide. For crane fleets, see the{' '}
                <Link href="/best/crane-hire-software-australia" className={linkClass}>
                  best crane hire software in Australia
                </Link>{' '}
                guide.
              </p>
            </FadeUp>
          </div>
        </section>

        <section className="py-16 sm:py-20 bg-white" aria-labelledby="faq-heading">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-3xl">
              <h2 id="faq-heading" className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1E1E1E] leading-tight tracking-tight mb-8">
                Plant hire software FAQs
              </h2>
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
            </div>
          </div>
        </section>

        <section id="features" className="py-24 bg-[#FFFEFB] scroll-mt-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <FadeUp>
              <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1E1E1E] mb-6">
                  Explore plant hire features in detail
                </h2>
                <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
                  Every part of the plant hire workflow, from the operator&apos;s logbook to the invoice in your accounting software.
                </p>
              </div>
            </FadeUp>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-4">
              {[
                { href: '/features/logbook', title: 'Logbook', description: 'Operators log prestarts, hours, attachments and charges on their phone, then get supervisor sign-off.' },
                { href: '/features/logbook/day-dockets', title: 'Day dockets', description: "Branded PDF day dockets emailed automatically to each job's own recipient list." },
                { href: '/features/invoicing', title: 'Invoicing', description: 'Build invoices from signed dockets, pick a date range and select all.' },
                { href: '/features/prestarts', title: 'Prestarts', description: 'A 3-step prestart on the phone, with faults sent straight to the mechanic.' },
                { href: '/features/plant-and-equipment', title: 'Plant and equipment', description: 'Machines, attachments, combos and float fees, with earnings and upkeep for each machine.' },
                { href: '/features/payroll', title: 'Payroll', description: 'Signed-off hours pushed into Xero, MYOB or QuickBooks payroll as a draft timesheet.' },
                { href: '/features/dashboard', title: 'Dashboard', description: 'Ready to invoice, machine utilisation and real profit per machine, month to date.' },
                { href: '/integrations', title: 'Integrations', description: 'How CivDocs connects to Xero, MYOB and QuickBooks.' },
                { href: '/integrations/xero', title: 'Xero', description: 'Invoices with dockets attached, payroll hours, clients and purchase orders in Xero.' },
                { href: '/plant-hire/wet-hire-dockets', title: 'Wet hire dockets', description: "Wet hire day dockets made from the operator's logbook, signed off and emailed to the job's recipients." },
                { href: '/plant-hire/day-docket-books', title: 'Day docket books and templates', description: 'Day docket books and templates compared with branded digital day dockets, with a free plant hire day docket template.' },
                { href: '/plant-hire/earthmoving-dockets', title: 'Earthmoving dockets', description: 'Digital earthmoving day dockets for excavators, dozers and loaders, with attachments, floats, supervisor sign-off and your logo.' },
                { href: '/plant-hire/end-of-month-invoicing', title: 'End-of-month invoicing', description: 'Pick the month\'s dates, select all, and send the invoice to Xero, MYOB or QuickBooks as a draft.' },
                { href: '/features/jobs', title: 'Jobs', description: "Every plant hire job's revenue, hours worked and what's ready to invoice." },
                { href: '/features/clients', title: 'Clients', description: 'Clients above their jobs, with rates, payment terms and fuel levy for each client.' },
                { href: '/features/truck-tracking', title: 'Truck tracking', description: 'Loads counted by number plate and charged to the job under materials and charges.' },
                { href: '/features/site-diary', title: 'Site diary', description: 'Everything that happens on site for the day, logged and exportable.' },
                { href: '/features/site-docs', title: 'Site docs', description: 'Plans, permits, survey files and machine control files kept with the job.' },
                { href: '/features/scheduling', title: 'Scheduling', description: 'Drag-and-drop scheduling for crews, machines, trucks and floats, with the schedule released to the crew by SMS.' },
                { href: '/features/forms-and-safety', title: 'Forms and safety', description: 'SWMS, OHS, ISO and custom forms, with SWMS sign-on by QR code.' },
                { href: '/plant-hire/dry-hire', title: 'Dry hire', description: "Machines and attachments scheduled onto a job, with the dry hire charges added to the job's revenue automatically." },
                { href: '/plant-hire/client-rates', title: 'Client rates', description: 'Different machine and labour charge-out rates, payment terms and fuel levy for each client.' },
                { href: '/plant-hire/machine-profit', title: 'Machine profit', description: 'What each machine earned and cost, owned or hired in, with real profit per machine each month.' },
                { href: '/plant-hire/operated-plant-hire-software', title: 'Operated plant hire software', description: 'Operated plant hire from scheduling and prestarts through to dockets, EBA allowances and invoicing.' },
                { href: '/plant-hire/earthmoving-equipment-hire-software', title: 'Earthmoving equipment hire software', description: 'Attachment billing, plant combos, automatic float prompts, truck loads and machine profit for earthmoving fleets.' },
                { href: '/plant-hire/scheduling-and-allocation', title: 'Plant hire scheduling and allocation', description: 'Drag-and-drop operator and machine pairing, clash warnings, SMS map pins and dry hire revenue.' },
                { href: '/plant-hire/maintenance-and-servicing', title: 'Plant hire maintenance and servicing', description: 'Phone prestarts, mechanic fault alerts, hour and km service reminders and upkeep cost per machine.' },
                { href: '/plant-hire/small-fleet-software', title: 'Plant hire software for small fleets', description: 'Day-one setup for Australian plant hire businesses running 1 to 20 machines.' },
                { href: '/best/operated-plant-hire-software-australia', title: 'Best operated plant hire software in Australia', description: 'Buyer guide comparing CivDocs, EQUIPR, Gary Software, MCS Rental Software, Burgy and StayOnHire.' },
                { href: '/plant-hire/crane-hire-software', title: 'Crane hire software', description: 'Scheduling, prestarts, signed day dockets, EBA allowances and invoicing for mobile crane and Franna fleets.' },
                { href: '/features/site-equipment', title: 'Site equipment', description: 'Tools, small site gear and test and tag items checked in and out, with a full audit history.' },
                { href: '/features/purchase-orders', title: 'Purchase orders', description: 'POs against a project cost, a machine or the business, with supplier quotes turned into line items.' },
                { href: '/features/plant-and-equipment/combos', title: 'Plant combos', description: 'A truck, trailer and machines sent out together, charged at one combo rate.' },
                { href: '/features/employees-and-onboarding', title: 'Employees and onboarding', description: 'Every employee in one place, with tickets and licences, expiry reminders and onboarding approved into CivDocs and Xero.' },
                { href: '/case-studies/hrv-earthmoving', title: 'HRV Earthmoving', description: 'Final trim grader and dozer hire, with around 30 hours a week saved on paper docket runs.' },
                { href: '/case-studies/msc-plant-hire', title: 'MSC Plant Hire', description: 'Travel hours and GPS and UTS hours logged properly, with SMS supervisor sign-off.' },
                { href: '/case-studies/dmr-one-plant-hire', title: 'DMR One Plant Hire', description: 'Grader wet hire around Roma and Central Queensland, using the logbook and cost tracking.' },
                { href: '/case-studies/egh-grader-hire', title: 'EGH Grader Hire', description: 'Wet hire fleet in South Australia, moved off paper dockets.' },
                { href: '/case-studies/maxx-civil', title: 'Maxx Civil', description: 'Owner-operator combo hire moved off paper.' },
              ].map((item, i) => (
                <FadeUp key={item.href} delay={i * 0.05}>
                  <a
                    href={item.href}
                    className="group flex flex-col gap-3 rounded-2xl border border-orange-100 bg-gradient-to-br from-white to-orange-50/40 p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-pointer h-full"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF8C32] to-[#F5B041]">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-[#1E1E1E] group-hover:text-[#FF8C32] transition-colors">{item.title}</h3>
                      <p className="mt-1 text-sm text-gray-500 leading-snug">{item.description}</p>
                    </div>
                    <span className="mt-auto text-xs font-medium text-[#FF8C32] flex items-center gap-1">
                      Learn more
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                    </span>
                  </a>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#FFFEFB] py-20 sm:py-32">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-gray-900 mb-8 tracking-tight">
              Get every plant hire docket signed, sent and invoiced
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Start a 14 day free trial and create your next day docket from the operator&apos;s phone. Or book a call and we&apos;ll walk you through it.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-4">
              <Link
                href="/signup"
                className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-[#FF8C32] to-[#F5B041] text-white font-semibold text-lg rounded-full hover:shadow-2xl hover:scale-105 transition-all"
              >
                Start free trial
              </Link>
              <Link
                href="/book"
                className="inline-flex items-center justify-center px-8 py-4 bg-white border-2 border-gray-300 text-gray-900 font-semibold text-lg rounded-full hover:border-[#FF8C32] hover:text-[#FF8C32] transition-all"
              >
                Book a call
              </Link>
            </div>
          </div>
        </section>

        <Footer />
      </div>

      <AnimatePresence>
        {isVideoModalOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black z-[100] flex items-center justify-center md:p-4"
              onClick={() => setIsVideoModalOpen(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="relative w-full h-full md:w-[400px] md:h-auto md:max-h-[90vh] bg-black md:rounded-2xl overflow-hidden flex flex-col"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setIsVideoModalOpen(false)}
                  className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 w-12 h-12 sm:w-14 sm:h-14 bg-black/80 hover:bg-black rounded-full flex items-center justify-center transition-colors shadow-lg border-2 border-white/20"
                  aria-label="Close video"
                >
                  <svg className="w-6 h-6 sm:w-7 sm:h-7 text-white" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
                <video
                  className="w-full h-full object-contain md:h-auto"
                  controls
                  autoPlay
                  playsInline
                  preload="auto"
                  muted
                  onEnded={() => setIsVideoModalOpen(false)}
                >
                  <source src="/logbook/logbookfull.mp4.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

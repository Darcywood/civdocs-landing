// src/data/faqs/buyerFaqs.ts
// Buyer FAQs for the homepage and the pricing page.
// The visible FAQ sections and the FAQPage JSON-LD both read from these arrays,
// so the schema always matches the text on the page.
// Plain text only: no markdown, no links inside answers.

export type Faq = { question: string; answer: string };

export const HOME_FAQS: Faq[] = [
  {
    question: 'How do dockets go from site to an invoice in CivDocs?',
    answer:
      'Signed day dockets are ready to invoice. Operators log machine hours, attachments, materials and charges in the logbook, and the supervisor signs off on site or by SMS or email. A branded PDF day docket is emailed to the people on that job\'s recipient list. To invoice, pick the client, choose the date range and select what\'s been logged on the job. The invoice lands in Xero, MYOB or QuickBooks as a draft, with the day dockets attached in Xero and QuickBooks.',
  },
  {
    question: 'Does CivDocs handle EBA and CFMEU allowances automatically?',
    answer:
      'Yes. CivDocs handles EBA and CFMEU allowances automatically, including site, meal and crib, and travel allowances, calculated on the job. Once the supervisor signs off, the hours, overtime and allowances push into Xero, MYOB or QuickBooks payroll as a draft timesheet for your payroll team to check.',
  },
  {
    question: 'How long does it take to get set up on CivDocs?',
    answer:
      'CivDocs can be set up in a day. Add your machines, crew and clients, then start with one live job. If you want someone to walk you through it, book a call.',
  },
  {
    question: 'Is there a free trial of CivDocs?',
    answer:
      'Yes. The CivDocs free trial runs for 14 days, and no credit card is required. You can start with one job or a small group and see how it works for your crew.',
  },
  {
    question: 'Does CivDocs connect to Xero, MYOB and QuickBooks?',
    answer:
      'Yes. CivDocs connects to Xero, MYOB and QuickBooks for invoicing and payroll. Approved hours go across as draft timesheets, and invoices go across as drafts, so your office can check them before they\'re finalised.',
  },
  {
    question: 'How much does CivDocs cost?',
    answer:
      'CivDocs pricing is custom for each business, based on its size, crew, fleet and the modules it needs. Book a call to get a price for your business, or start a 14 day free trial.',
  },
];

export const PRICING_FAQS: Faq[] = [
  {
    question: 'How much does CivDocs cost?',
    answer:
      'CivDocs pricing is custom for each business, based on its size, crew, fleet and the modules it needs. Book a call to get a price for your business, or start a 14 day free trial.',
  },
  {
    question: 'What is CivDocs pricing based on?',
    answer:
      'It\'s based on the size of your business, your crew, your fleet and the modules you need.',
  },
  {
    question: 'Is there a free trial, and do I need a credit card?',
    answer:
      'Yes, there\'s a 14 day free trial, and no credit card is required.',
  },
  {
    question: 'Does CivDocs handle EBA and CFMEU allowances automatically?',
    answer:
      'Yes. CivDocs handles EBA and CFMEU allowances automatically. Once the supervisor signs off, the hours, overtime and allowances push into Xero, MYOB or QuickBooks payroll as a draft timesheet.',
  },
  {
    question: 'Does CivDocs connect to Xero, MYOB and QuickBooks?',
    answer:
      'Yes. CivDocs connects to Xero, MYOB and QuickBooks for invoicing and payroll. Invoices and approved hours arrive as drafts, so your team can check them before they\'re finalised.',
  },
  {
    question: 'How do I get a price for my business?',
    answer:
      'Book a call and we\'ll talk through your crew, fleet and the modules you need, or start a 14 day free trial and see it on your own jobs first.',
  },
  {
    question: 'Does CivDocs include machine service history, service schedules and maintenance tracking?',
    answer:
      'Yes. CivDocs tracks planned service history on a timeline by engine hours, with custom intervals such as 250, 500, 1,000 hours or any interval you set, for machines and by kilometres for trucks and light vehicles, with automated email reminders to your mechanic before a service is due. Mechanics and admins can create PDF Field Service Reports inside CivDocs, upload existing service sheets, and log unscheduled breakdown repairs and expendables (fuel, cutting edges, ripper tines) separately under Maintenance. All costs flow into each machine\'s Earnings and upkeep profit report.',
  },
  {
    question: 'Can we import our old service history into CivDocs and export records later?',
    answer:
      'Yes. Older service history can be bulk imported from a CSV file or from the Plant and Equipment Register Excel (.xlsx) workbook. A machine\'s full service history can be exported as a PDF for audits and resale, individual Field Service Reports open as PDFs, and the Plant Pack link shares a machine\'s latest service and compliance documents by SMS or email.',
  },
];

/** Builds FAQPage JSON-LD from the same array the page renders. */
export function faqPageJsonLd(faqs: Faq[], id: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': id,
    inLanguage: 'en-AU',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}

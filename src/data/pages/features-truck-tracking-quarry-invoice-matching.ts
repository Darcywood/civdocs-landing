import type { ContentPageData } from '@/data/pages/types';
import { batch3cScreenshots } from '@/data/pages/batch3c-screenshots';

export const featuresTruckTrackingQuarryInvoiceMatching: ContentPageData = {
  slug: "quarry-invoice-matching",
  route: "/features/truck-tracking/quarry-invoice-matching",
  title: "Quarry Invoice Reconciliation Against Site Docket Photos | CivDocs",
  description: "Because every docket is photographed on site, put the quarry's invoice into Bills at the end of the month and CivDocs AI matches it against the dockets that came in, so you're not overcharged.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Truck tracking", href: "/features/truck-tracking" },
    { name: "Quarry invoice matching" },
  ],
  h1: "Quarry invoices matched by AI against the dockets photographed on site",
  topAnswer: "Because every docket is photographed on site, at the end of the month you put the quarry's invoice into Bills in CivDocs. The AI matches the quarry invoice against the dockets that came in on site, so you're not getting overcharged. It saves going through a pile of paper dockets by hand to check what the quarry has billed.",
  audience: "For civil contractors, earthmoving businesses and plant hire companies that buy material from quarries and check quarry invoices each month.",
  proof: {
    text: "\"End of month invoicing takes 20 minutes, not half a day.\"",
    attribution: "Harry, HLM Earthworks",
  },
  screenshot: batch3cScreenshots.quarryTrucks,
  sections: [
    {
      id: "why-quarry-invoices-need-checking",
      h2: "Why quarry invoices need checking",
      body: "Loads used to be counted by hand in a book. Loads got missed, the book got left in the back of the truck, and the numbers got forgotten. When the quarry's invoice arrived at the end of the month, checking it against what actually came onto site meant digging out the dockets and the book.",
    },
    {
      id: "photographing-dockets-on-site",
      h2: "Photographing dockets on site",
      body: "The match only works because the dockets are captured on site during the day:\n\n- Add a truck by its number plate. The truck captain running the trucks for the day, or the truck drivers themselves, can add plates.\n- Every load, tap Add load on the number plate. Each load records tonnes or cubic metres and is time stamped.\n- Optionally attach the docket as a time-stamped photo.\n- Anything can be edited or fixed, for example if someone taps a load by mistake.\n\nSee [truck tracking](/features/truck-tracking) for the full steps, and [site diary docket photos](/features/site-diary/docket-photos) for docket photos added to the project scope.",
      screenshot: batch3cScreenshots.siteDiary,
    },
    {
      id: "matching-the-quarry-invoice-at-the-end-of-the-month",
      h2: "Matching the quarry invoice at the end of the month",
      body: "| Step | What happens |\n|---|---|\n| During the month | Dockets are photographed on site as loads come in. |\n| End of the month | Put the quarry's invoice into Bills. |\n| Matching | The AI matches the quarry invoice against the dockets that came in on site. |\n| Result | You can see if you're being overcharged. |\n\nThis saves time and money, with no missed loads and no wrong numbers.",
    },
    {
      id: "end-of-day-records-to-back-it-up",
      h2: "End of day records to back it up",
      body: "At the end of the day, click Export data and export as a PDF or CSV. Each truck's number plate is a header, with all its loads and the total tonnes underneath, and everything is time stamped. Download it or share it straight from the PDF viewer, ready to send to management.\n\nOn civil projects, each load also comes off the quantity still to come in. See [loads to project quantities](/features/truck-tracking/loads-to-project-quantities).",
    },
    {
      id: "who-checks-quarry-invoices",
      h2: "Who checks quarry invoices",
      body: "Quarry invoice matching is for businesses that buy material from quarries, such as [civil contractors](/civil-contractors) and [plant hire companies](/plant-hire). Quarries that run CivDocs themselves and invoice their own customers use the quarry module instead, see [quarry software for quarry operators](/industries/quarries).",
    },
  ],
  faqs: [
    {
      question: "How does CivDocs check a quarry invoice?",
      answer: "Because every docket is photographed on site, at the end of the month you put the quarry's invoice into Bills. The AI matches the quarry invoice against the dockets that came in on site, so you're not getting overcharged.",
    },
    {
      question: "Where does the quarry invoice go?",
      answer: "You put the quarry's invoice into Bills.",
    },
    {
      question: "When is the quarry invoice matched?",
      answer: "At the end of the month.",
    },
    {
      question: "What does the AI match the invoice against?",
      answer: "The dockets that came in on site.",
    },
    {
      question: "How are dockets captured on site?",
      answer: "Every load, tap Add load on the number plate. Each load records tonnes or cubic metres and is time stamped, and the docket can be attached as a time-stamped photo.",
    },
    {
      question: "Is this the same as the quarry module?",
      answer: "No. Quarry invoice matching checks the invoices a business gets from a quarry. Quarries that run CivDocs make up quarry dockets and invoice their own customers.",
    },
  ],
  cta: {
    h2: "Check the quarry invoice against what came onto site",
    body: "Start a 14 day free trial and photograph your dockets on site for a month. Or book a call and we'll walk you through quarry invoice matching.",
  },
  relatedLinks: [
    {
      href: '/best/civil-cost-tracking-software-australia',
      title: 'Best civil cost tracking software',
      text: 'See how bill matching fits into civil cost tracking software.',
    },
  ],
  dateModified: '2026-12-24',
};

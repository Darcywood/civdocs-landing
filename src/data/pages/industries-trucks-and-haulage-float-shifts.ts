import type { ContentPageData } from '@/data/pages/types';

export const industriesTrucksAndHaulageFloatShifts: ContentPageData = {
  slug: "float-shifts",
  route: "/industries/trucks-and-haulage/float-shifts",
  title: "Float Shift Charges & Plant Transport Dockets | CivDocs",
  description: "Stop losing money on missed plant floats. Price float shifts with flat rates, distance thresholds and waiting time using Google Maps pins, create a receipt and bill every move.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Industries" },
    { name: "Trucks & Haulage", href: "/industries/trucks-and-haulage" },
    { name: "Float Shifts" },
  ],
  h1: "Float shift charges for plant transport, billed properly every time",
  topAnswer: "CivDocs Float Fees lets you set up flat-rate float charges with distance thresholds and waiting time, calculates the driving distance between two job pins using Google Maps, and automatically prompts operators to add a float whenever a machine moves between jobs. Each float creates its own receipt, shows on the day's docket and lands on the job ready to invoice.",
  audience: "For plant hire owners, civil contractors and float drivers who are sick of missed float charges, unbilled waiting time and 50 paper dockets a day.",
  proof: {
    text: "Logging a float takes 10 seconds in CivDocs, creates its own receipt, shows on the day's docket and flags missed moves automatically when a machine changes jobs.",
  },
  screenshot: {
    src: "/images/device/d-float-fees.webp",
    alt: "CivDocs Float Fees setup showing flat rates, distance thresholds and waiting time",
    caption: "CivDocs Float Fees setup showing flat rates, distance thresholds and waiting time",
    width: 1600,
    height: 1064,
    device: "desktop",
  },
  sections: [
    {
      id: "how-floats-leak-money",
      h2: "Why plant floats are one of the biggest profit leaks",
      body: "Companies lose serious money on floats without noticing until the end of the month:\n\n- **Operators forget to log the move:** Thirty days later the float company's invoice turns up and nobody remembers which job that machine moved to.\n- **Wrong rates and unbilled waiting time:** Floats get charged at an old flat rate, and the hour the float driver waited for site access never makes it onto the invoice.\n- **Client disputes with no docket:** Without a receipt showing the move, clients push back on the charge.\n- **Paper docket overload:** Float drivers writing out 50 paper copies a day when logging it digitally takes 10 seconds.",
    },
    {
      id: "how-float-pricing-works",
      h2: "Flat rates, distance thresholds, Google Maps pins and waiting time",
      body: "Under **Plant > Float Fees**, you can create as many float shift charges as your fleet needs.\n\n| Component | How CivDocs handles it |\n|---|---|\n| Flat rate | Set the base flat rate for the float shift |\n| Distance threshold | Add a distance threshold and per-kilometre rate (for example, over 40 km, every extra kilometre is charged at $10/km) |\n| Driving distance lookup | A Google Maps distance lookup calculates the driving distance between the two job pins automatically so floats are priced on the fly |\n| Waiting time | The operator enters waiting time in minutes or hours straight on the float shift |\n| Scope | Tracks what you charge the client (not the external float company's supplier cost) |",
      screenshot: {
        src: "/images/device/m-logbook-day.webp",
        alt: "CivDocs logbook on a phone where a float shift is added to the day",
        caption: "CivDocs logbook on a phone where a float shift is added to the day",
        width: 940,
        height: 2000,
        device: "phone",
      },
    },
    {
      id: "catching-missed-floats",
      h2: "Automatic prompts that catch missed floats",
      body: "You don't have to rely on operators remembering to tell the office that a machine moved. CivDocs flags when a machine moves between jobs. When the operator logs their hours on the new job, a prompt pops up: this machine moved from Job A to Job B, do you want to add a float?\n\nOperators and admins can also add a float shift directly from the main dashboard using **Add float shift**. Every float appears on that day's docket, generates its own receipt and sits on the job ready to invoice at the push of a button. See [Plant Float Fees](/features/plant-and-equipment/float-fees) for the full feature breakdown.",
    },
    {
      id: "how-to-set-up-and-add",
      h2: "How to set up and log a float shift",
      body: "1. Go to **Plant > Float Fees** and click **Create float shift**.\n2. Enter your flat rate, optional distance threshold and per-kilometre rate, plus waiting time if needed, then save.\n3. On site or in the office, click **Add float shift** on the main dashboard (or accept the prompt when an operator logs hours on a machine that changed jobs).\n4. Pick the float shift charge and the two jobs it moved between, enter any waiting time, and save. The driving distance is worked out from the job pins and the charge goes straight onto the job for invoicing.",
    },
  ],
  faqs: [
    {
      question: "How does CivDocs know how many kilometres a float travelled?",
      answer: "CivDocs uses a Google Maps distance (Matrix API) lookup between the two job pins to work out the driving distance automatically.",
    },
    {
      question: "Can operators log waiting time on a float?",
      answer: "Yes. When adding a float shift, the operator can enter waiting time in minutes or hours so it is charged on the docket instead of forgotten.",
    },
    {
      question: "Does Float Fees track what an external float contractor bills us?",
      answer: "No. Float Fees tracks what you charge your client for the float shift, creating a docket entry, receipt and billable charge on the job.",
    },
    {
      question: "What stops operators from forgetting to log a machine move?",
      answer: "CivDocs detects when a machine moves from one job to another and pops up a prompt asking if they want to add a float when they log their hours.",
    },
  ],
  cta: {
    h2: "Stop missing float charges on your plant moves",
    body: "Start a free trial or book a walkthrough to set up your float shift charges and job-pin distance pricing in CivDocs.",
  },
  relatedLinks: [
    {
      href: "/industries/trucks-and-haulage",
      title: "Trucks and haulage hub",
      text: "Overview of CivDocs for tipper, haulage and plant fleets.",
    },
    {
      href: "/features/plant-and-equipment/float-fees",
      title: "Float Fees feature",
      text: "Full details on Plant > Float Fees.",
    },
    {
      href: "/features/logbook/day-dockets",
      title: "Day dockets",
      text: "How daily dockets and float receipts flow straight to invoicing.",
    },
    {
      href: "/plant-hire/end-of-month-invoicing",
      title: "End-of-month invoicing",
      text: "Turn approved dockets and float charges into Xero, MYOB or QuickBooks invoices.",
    },
  ],
  dateModified: '2026-12-26',
};

import type { ContentPageData } from '@/data/pages/types';

export const featuresPlantAndEquipmentFloatFees: ContentPageData = {
  slug: "float-fees",
  route: "/features/plant-and-equipment/float-fees",
  title: "Float Fee Charges for Plant Hire: Distance and Waiting Time | CivDocs",
  description: "Set up float shift charges in CivDocs with a flat rate, a distance threshold and per-km rate, and waiting time. CivDocs flags when a machine moves between jobs, so floats get onto the docket and the job.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Plant and equipment", href: "/features/plant-and-equipment" },
    { name: "Float fees" },
  ],
  h1: "Float fee charges for plant hire, with distance and waiting time",
  topAnswer: "CivDocs float fees help make sure floats get charged. Set up float shift charges with a flat rate, a distance threshold with a per-kilometre rate, and waiting time. A Google Maps lookup works out the driving distance between job pins. When a machine moves between jobs, CivDocs asks if you want to add a float.",
  audience: "For Australian plant hire companies that move machines between jobs on a float.",
  proof: {
    text: "\"Perfect for tracking UTS/GPS and float movements.\"",
    attribution: "Reece, Glade Civil",
  },
  screenshot: {
    src: "/images/device/d-float-fees.webp",
    alt: "CivDocs Plant Float Fees screen listing float charges with flat rates, distance thresholds and waiting time",
    caption: "CivDocs Plant Float Fees screen listing float charges with flat rates, distance thresholds and waiting time",
    width: 1600,
    height: 1064,
    device: "desktop",
  },
  sections: [
    {
      id: "floats-that-slipped-through",
      h2: "Floats that slipped through",
      body: "Companies lose a lot of money from operators forgetting to log floats. Thirty days later it's easy to forget, then the float company's invoice turns up and nobody knows where that float was from. Floats got charged at the wrong rate, waiting time never got billed, and clients argued because there was no docket for the float.\n\nFloat drivers were writing out something like 50 paper copies a day, when it takes 10 seconds in CivDocs.",
    },
    {
      id: "setting-up-float-shift-charges",
      h2: "Setting up float shift charges",
      body: "Float shift charges are set up in Plant > Float Fees. Create as many float shift charges as you need.\n\n| Setting | What it does |\n|---|---|\n| Flat rate | What you think the float will cost |\n| Distance threshold | For example, over 40 km, every extra kilometre is charged at $10/km |\n| Waiting time | The operator enters however many minutes or hours it was |\n| Distance lookup | A Google Maps distance lookup works out the driving distance between the two job pins, so floats can be priced on the fly |\n\nTo set one up: go to Plant > Float Fees and click Create float shift, set the flat rate, add a distance threshold and per-km rate if you charge one, set up waiting time if needed, and save.\n\nFloat fees track what you charge the client, not the float company's cost.",
    },
    {
      id: "civdocs-catches-floats-when-a-machine-moves",
      h2: "CivDocs catches floats when a machine moves",
      body: "CivDocs flags when a machine moves between jobs. When the operator logs their hours, it pops up: this machine's moved from this job to this job, do you want to add a float?\n\nFloats can also be added from the main dashboard with Add float shift, and operators can add them too. Float shifts are also added from the attachments section of the [logbook](/features/logbook).",
      screenshot: {
        src: "/images/device/m-logbook-day.webp",
        alt: "CivDocs logbook on a phone where a float shift is added from the attachments section",
        caption: "CivDocs logbook on a phone where a float shift is added from the attachments section",
        width: 940,
        height: 2000,
        device: "phone",
      },
    },
    {
      id: "adding-a-float",
      h2: "Adding a float",
      body: "1. On the main dashboard, click Add float shift. Or accept the prompt when an operator logs hours on a machine that's changed jobs.\n2. Pick the float shift charge and the jobs it moved between. The driving distance is worked out from the job pins.\n3. Enter any waiting time.\n4. It goes on the docket, creates a receipt and lands on the job for invoicing.",
    },
    {
      id: "from-the-float-to-the-invoice",
      h2: "From the float to the invoice",
      body: "The float shows on that day's [day docket](/features/logbook/day-dockets) and creates its own receipt, and the cost goes onto the job, ready to invoice at the push of a button. See [invoicing](/features/invoicing).\n\nOn big sites using master day dockets, the admin can add float fees when creating the master docket at the end of the day. The [owner dashboard](/features/dashboard) also lists scheduled jobs and float bookings for the next 14 days, with overdue items flagged.",
    },
    {
      id: "float-fees-as-part-of-plant-and-equipment",
      h2: "Float fees as part of plant and equipment",
      body: "Float Fees is one of the tabs in [plant and equipment](/features/plant-and-equipment). For the other charges that used to get missed, see [attachment charges](/features/plant-and-equipment/attachments). Float fees matter most to [plant hire companies](/plant-hire) moving machines between clients' jobs, and to [civil contractors](/civil-contractors) who float machines between sites.",
    },
  ],
  faqs: [
    {
      question: "How do float fees work in CivDocs?",
      answer: "Set up float shift charges in Plant > Float Fees with a flat rate, an optional distance threshold and per-km rate, and waiting time. A Google Maps lookup works out the driving distance between the two job pins.",
    },
    {
      question: "How does CivDocs stop floats being missed?",
      answer: "CivDocs flags when a machine moves between jobs. When the operator logs their hours, it pops up to say the machine has moved from one job to another and asks if they want to add a float.",
    },
    {
      question: "Can waiting time be charged on a float?",
      answer: "Yes. Waiting time can be added to a float shift charge, and the operator enters however many minutes or hours it was.",
    },
    {
      question: "Where does a float end up?",
      answer: "The float shows on that day's docket and creates its own receipt. The cost goes onto the job, ready to invoice.",
    },
    {
      question: "Does CivDocs track what the float company charges us?",
      answer: "No. Float fees track what you charge the client, not the float company's cost.",
    },
  ],
  cta: {
    h2: "Never forget to charge a float again",
    body: "Start a 14 day free trial and set up your float shift charges in CivDocs. Or book a call and we'll walk you through it.",
  },
  relatedLinks: [
    {
      href: '/case-studies/glade-civil',
      title: 'Customer story',
      text: 'How Glade Civil tracks machine profitability, servicing and float fees.',
    },
  ],
  dateModified: '2026-12-24',
};

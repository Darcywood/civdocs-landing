import type { ContentPageData } from '@/data/pages/types';

export const featuresLogbookSupervisorSignOff: ContentPageData = {
  slug: "supervisor-sign-off",
  route: "/features/logbook/supervisor-sign-off",
  title: "Docket Sign Off by SMS: Supervisor Sign-Off on Site or Off Site | CivDocs",
  description: "Get day dockets signed off by the supervisor on the phone, or send the docket sign off by SMS or email if he's off site. Admins can see which days are still waiting and resend the link.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Logbook", href: "/features/logbook" },
    { name: "Supervisor sign-off" },
  ],
  h1: "Docket sign off by SMS, email or on the phone",
  topAnswer: "CivDocs lets a supervisor sign off a day's docket on the operator's phone, or by SMS or email if he's off site. Once the prestart, hours, attachments and materials and charges are in, the operator taps the purple Supervisor sign-off button. Admins can see which days are waiting on sign-off and resend the link.",
  audience: "For Australian plant hire companies that need a supervisor to sign off each day's hours before the docket goes out.",
  proof: {
    text: "\"Makes it easy to keep track of where I've been working, and makes sure I never forget to invoice hours or attachments.\"",
    attribution: "Morgan, Fogarty Earthmoving",
  },
  screenshot: {
    src: "/images/device/m-logbook-signoff.webp",
    alt: "CivDocs supervisor sign-off on a phone, with options to sign on the phone or send by SMS or email",
    caption: "CivDocs supervisor sign-off on a phone, with options to sign on the phone or send by SMS or email",
    width: 940,
    height: 2000,
    device: "phone",
  },
  sections: [
    {
      id: "why-sign-off-gets-stuck",
      h2: "Why sign-off gets stuck",
      body: "A docket is only useful for charging the client if the supervisor agrees with what's on it. When the supervisor is on another part of the site, or running between sites, getting a signature on a paper docket means waiting, driving back, or sending photos back and forth.\n\nIn CivDocs the sign-off can happen on the spot, or the operator can send it to the supervisor wherever he is.",
    },
    {
      id: "how-supervisor-sign-off-works",
      h2: "How supervisor sign-off works",
      body: "1. The operator does the prestart, logs hours, and adds any attachments and materials and charges.\n2. A purple Supervisor sign-off button pops up.\n3. If the supervisor is on site, the operator hands him the phone to sign off on everything.\n4. If he's off site, the operator sends the sign-off to him by SMS or email.\n5. After sign-off, the operator taps Create day docket, checks the preview, and the branded PDF, with your logo and company colours, is emailed to the job's day docket recipients. See [custom day dockets](/features/logbook/custom-day-dockets).\n\nThe full day is covered on the [digital plant hire logbook](/features/logbook) page, and the docket itself on [branded day dockets](/features/logbook/day-dockets).",
      screenshot: {
        src: "/images/device/m-day-docket-preview.webp",
        alt: "CivDocs signed day docket on a phone showing the supervisor's signature",
        caption: "CivDocs signed day docket on a phone showing the supervisor's signature",
        width: 940,
        height: 2000,
        device: "phone",
      },
    },
    {
      id: "sign-off-options-at-a-glance",
      h2: "Sign-off options at a glance",
      body: "| Situation | What happens |\n|---|---|\n| Supervisor on site | The operator hands him the phone and he signs off on everything |\n| Supervisor off site | The operator sends the sign-off to him by SMS or email |\n| Day still waiting on sign-off | The logbook overview flags it, and an admin can send the sign-off by SMS or email from there |\n| Hours were wrong | The admin changes the hours, then sends the supervisor sign-off link back to the supervisor to sign off again |\n| Job doesn't need dockets | Turn on No supervisor sign off required in that job's setup |\n| Master day docket job | Operators don't sign off each day. The admin signs off the master docket or sends it to the supervisor for approval |",
    },
    {
      id: "chasing-sign-offs-from-the-office",
      h2: "Chasing sign-offs from the office",
      body: "The logbook overview is for admins only. Supervisors and employees can't access it. Days still waiting on sign-off are flagged as No supervisor sign-off, and the admin can send the supervisor sign-off by SMS or email from there.\n\nIf an employee put in the wrong hours, the admin goes into that employee's logbook, changes the hours, then sends the supervisor sign-off link back to the supervisor to sign off again.",
    },
    {
      id: "what-sign-off-means-for-payroll",
      h2: "What sign-off means for payroll",
      body: "Supervisor sign-off is on by default, so hours need a supervisor's sign-off before they go to payroll. Turn it off to send hours to payroll straight away. Once the supervisor signs off, the hours are sent to payroll. There's also a setting to send hours through even without a sign-off.\n\nSee [payroll sync from site hours](/features/payroll) and [site hours into Xero payroll](/integrations/xero/payroll).",
    },
    {
      id: "jobs-that-dont-need-sign-off",
      h2: "Jobs that don't need sign-off",
      body: "If a job doesn't need day dockets, turn on No supervisor sign off required in that job's setup. Operators can still do their prestarts and log their hours, they just won't create a day docket. It's set per job, so you can keep sign-off on for clients who want dockets and turn it off where it isn't needed.\n\nOn big hourly hire sites, [master day dockets](/features/logbook/master-day-dockets) work differently: each operator just does their prestart and logs their hours, with no supervisor signature each, and the admin signs off the one master docket or sends it to the supervisor. For wet hire work in general, see [wet hire dockets](/plant-hire/wet-hire-dockets).",
    },
  ],
  faqs: [
    {
      question: "Can a supervisor sign off a docket by SMS?",
      answer: "Yes. Once the day's prestart, hours, attachments and materials and charges are in, the operator taps the purple Supervisor sign-off button and can send it to the supervisor by SMS or email if he's off site.",
    },
    {
      question: "Can the supervisor sign off on the operator's phone?",
      answer: "Yes. If the supervisor is on site, the operator can hand him the phone to sign off on everything.",
    },
    {
      question: "How do admins see which days haven't been signed off?",
      answer: "In the logbook overview, which is for admins only. Days still waiting on sign-off are flagged as No supervisor sign-off, and the admin can send the supervisor sign-off by SMS or email from there.",
    },
    {
      question: "What if the hours need changing after sign-off?",
      answer: "The admin goes into the employee's logbook, changes the hours, then sends the supervisor sign-off link back to the supervisor to sign off again. If a docket was already created, clear the day and void the day docket, then make the changes.",
    },
    {
      question: "Do hours need sign-off before they go to payroll?",
      answer: "By default, yes. Supervisor sign-off is on by default, so hours need a supervisor's sign-off before they go to payroll. You can turn it off to send hours to payroll straight away.",
    },
    {
      question: "Can we turn off sign-off for jobs that don't need dockets?",
      answer: "Yes. Turn on No supervisor sign off required in that job's setup. Operators can still do their prestarts and log their hours, they just won't create a day docket.",
    },
  ],
  cta: {
    h2: "Get dockets signed off without chasing paper",
    body: "Start a 14 day free trial and send your next supervisor sign-off from the operator's phone. Or book a call and we'll walk you through it.",
  },
  dateModified: '2027-01-01',
};

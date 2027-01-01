import type { ContentPageData } from '@/data/pages/types';

export const featuresEmployeesAndOnboardingTicketsAndLicences: ContentPageData = {
  slug: "tickets-and-licences",
  route: "/features/employees-and-onboarding/tickets-and-licences",
  title: "Ticket Expiry Reminder App for Construction: Tickets and Licences | CivDocs",
  description: "Keep every employee's tickets and licences on their page in CivDocs, let employees add their own, and set up admins to get reminded before a licence or ticket expires.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Employees and onboarding", href: "/features/employees-and-onboarding" },
    { name: "Tickets and licences" },
  ],
  h1: "Tickets and licences with expiry reminders",
  topAnswer: "CivDocs keeps all of an employee's tickets and licences on their page under Settings > Employees, and employees can add their own too. Admins who are set up get reminded before a licence or ticket expires, so nobody turns up on site with an expired ticket.",
  audience: "For office admins at Australian civil contractors and plant hire companies who keep track of crew tickets and licences.",
  proof: {
    text: "\"I don't have time to figure out complicated systems between jobs. CivDocs is the one that stuck, dead simple, and it's stayed that way.\"",
    attribution: "Jacko, Elev8 Earthworks",
  },
  screenshot: {
    src: "/images/device/d-employee-tickets.webp",
    alt: "CivDocs employee page showing tickets and licences with expiry dates and reminders",
    caption: "CivDocs employee page showing tickets and licences with expiry dates and reminders",
    width: 1600,
    height: 1064,
    device: "desktop",
  },
  sections: [
    {
      id: "tickets-in-a-folder-or-on-the-boss-s-phone",
      h2: "Tickets in a folder or on the boss's phone",
      body: "Tickets and licences used to sit in a folder, or as photos on the boss's phone, and someone could turn up on site with an expired ticket. In CivDocs, each employee's tickets and licences sit on their page with their expiry dates. See [employees and onboarding](/features/employees-and-onboarding).",
    },
    {
      id: "tracking-tickets-and-licences-step-by-step",
      h2: "Tracking tickets and licences, step by step",
      body: "1. Go to Settings > Employees and open the employee.\n2. Add their tickets and licences with expiry dates, or have them add their own.\n3. Set up who gets the expiry reminders.",
      screenshot: {
        src: "/images/device/m-onboarding-form.webp",
        alt: "CivDocs onboarding on a phone where a new starter uploads tickets",
        caption: "CivDocs onboarding on a phone where a new starter uploads tickets",
        width: 940,
        height: 2000,
        device: "phone",
      },
    },
    {
      id: "expiry-reminders-to-admins",
      h2: "Expiry reminders to admins",
      body: "Admins who are set up get reminded before a licence or ticket expires. Choose who gets the reminders when you set up the employee's tickets and licences.",
    },
    {
      id: "tickets-on-a-new-starter-s-onboarding",
      h2: "Tickets on a new starter's onboarding",
      body: "Onboarding templates can request particular tickets for a new starter to upload, so their tickets are on file before the admin approves the onboarding. Once approved, the employee is created in CivDocs and in Xero. More on [CivDocs and Xero](/integrations/xero).",
    },
    {
      id: "what-else-is-on-each-employee-s-page",
      h2: "What else is on each employee's page",
      body: "| On the employee's page | What it shows |\n|---|---|\n| Tickets and licences | All their tickets and licences, with expiry dates |\n| Labour charge-out rates | One rate for each type of pay, for example normal, overtime and inclement weather |\n| Prestarts and forms | Every prestart and custom form they've completed |\n| Leave | Any upcoming leave requests |\n\nSee [prestarts](/features/prestarts), [forms and safety](/features/forms-and-safety) and [timesheets and leave](/features/timesheets-and-leave).",
    },
  ],
  faqs: [
    {
      question: "Where are employee tickets and licences kept in CivDocs?",
      answer: "On each employee's page under Settings > Employees. All their tickets and licences are there.",
    },
    {
      question: "Can employees add their own tickets?",
      answer: "Yes. Employees can add their own tickets and licences.",
    },
    {
      question: "Who gets the ticket expiry reminders?",
      answer: "Admins who are set up get reminded before a licence or ticket expires. You choose who gets the reminders.",
    },
    {
      question: "Can new starters upload tickets during onboarding?",
      answer: "Yes. Onboarding templates can request particular tickets for them to upload.",
    },
    {
      question: "Can employees be archived?",
      answer: "Yes. Employees can be archived from Settings > Employees.",
    },
  ],
  cta: {
    h2: "Know before a ticket runs out",
    body: "Start a 14 day free trial and add your crew's tickets. Or book a call and we'll set up expiry reminders with you.",
  },
  relatedLinks: [
    {
      href: "/features/employees-and-onboarding",
      title: "Employees and onboarding",
      text: "Every employee in one place, with tickets, licences and onboarding.",
    },
    {
      href: "/features/employees-and-onboarding/employee-onboarding",
      title: "Employee onboarding",
      text: "Request tickets during onboarding so they are on file from day one.",
    },
    {
      href: "/best/construction-licence-and-ticket-tracking-software-australia",
      title: "Best construction licence and ticket tracking software Australia",
      text: "Compare construction licence and ticket tracking software in Australia.",
    },
  ],
  dateModified: "2026-12-24",
};

import type { ContentPageData } from '@/data/pages/types';

export const featuresEmployeesAndOnboardingEmployeeOnboarding: ContentPageData = {
  slug: "employee-onboarding",
  route: "/features/employees-and-onboarding/employee-onboarding",
  title: "Digital Employee Onboarding into Xero for Civil Crews | CivDocs",
  description: "Onboard new operators and civil staff digitally in two parts: get them into the app for morning prestarts immediately, collect TFNs, tickets and signed docs, approve and create in Xero.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Employees and onboarding", href: "/features/employees-and-onboarding" },
    { name: "Employee Onboarding" },
  ],
  h1: "Digital employee onboarding straight into CivDocs and Xero",
  topAnswer: "CivDocs Employee Onboarding replaces the stack of paper forms in the ute with a two-part digital onboarding flow. Part one gets a new starter into the app straight away so they can do their morning prestart on site; part two stays on their dashboard to finish at home with their TFN, emergency contact, signed policies and uploaded tickets. Once an admin approves it, CivDocs creates the employee in CivDocs and in Xero.",
  audience: "For civil contractors and plant hire offices tired of chasing paper TFN declarations, super forms and missing tickets for weeks.",
  proof: {
    text: "Two-part onboarding gets new starters onto their prestart immediately, collects TFNs, tickets and signed documents, and creates the approved employee in CivDocs and Xero.",
  },
  screenshot: {
    src: "/images/device/m-onboarding-form.webp",
    alt: "CivDocs new starter onboarding on a phone, part one for getting onto site",
    caption: "CivDocs new starter onboarding on a phone, part one for getting onto site",
    width: 940,
    height: 2000,
    device: "phone",
  },
  sections: [
    {
      id: "paper-forms-in-the-ute",
      h2: "Why paper new-starter packs slow down both site and payroll",
      body: "Hiring a new operator on Monday usually creates four headaches:\n\n- A crumpled stack of paper forms sitting in the cab of the ute.\n- Payroll chasing TFN declarations and super details for two weeks.\n- The office retyping every field into Xero by hand.\n- New starters walking onto site before anyone has sighted their inductions or tickets.",
    },
    {
      id: "two-part-onboarding-flow",
      h2: "How two-part onboarding works (site first, paperwork that night)",
      body: "CivDocs splits onboarding into two practical parts because nobody carries their tax file number on site at 6:30 am:\n\n| Stage | What happens |\n|---|---|\n| Onboarding template | Start from the built-in default template or build your own custom templates with as many questions as you need, documents to read, documents to sign and specific tickets to upload |\n| Part one (on site) | Gets the new employee into the CivDocs app straight away so they can complete their prestart and start work |\n| Part two (at home) | Stays on their dashboard until they finish the rest of your company onboarding: tax file number, emergency contact, signed documents, uploaded tickets and everything needed to set up a new employee in Xero |\n| Admin review and approval | When submitted, it returns to the admin automatically. Approve it, or send it back with a note of what to fix |\n| Automatic creation | Once approved, the employee is created in CivDocs and in **Xero** automatically |",
      screenshot: {
        src: "/images/pages/integrations-xero.webp",
        alt: "CivDocs Xero integration connecting approved employee onboarding and payroll",
        caption: "Employee Onboarding works with Xero now; QuickBooks and MYOB employee onboarding sync is coming.",
        width: 1440,
        height: 804,
      },
    },
    {
      id: "accounting-support-and-tickets",
      h2: "Accounting integration status and ongoing ticket tracking",
      body: "Employee Onboarding works with **Xero** now. QuickBooks and MYOB support for creating new employees from onboarding is coming.\n\nEvery ticket your new starter uploads during onboarding flows straight into your company register under [Tickets and Licences](/features/employees-and-onboarding/tickets-and-licences), so expiry tracking starts on day one. See the full [Employees and Onboarding hub](/features/employees-and-onboarding) for the rest of the crew workflow.",
    },
  ],
  faqs: [
    {
      question: "Does a new starter have to finish their TFN and super paperwork before they can do a morning prestart?",
      answer: "No. Part one gets them into the CivDocs app straight away so they can complete their prestart on site. Part two stays on their dashboard to finish at home that night when they have their TFN and documents handy.",
    },
    {
      question: "What if a new employee uploads the wrong ticket or misses a field?",
      answer: "When they submit part two, it goes to an admin for review. The admin can send it back with a note explaining what to change before approving it.",
    },
    {
      question: "Which accounting software does Employee Onboarding push into?",
      answer: "Employee Onboarding pushes approved new employees into Xero now. QuickBooks and MYOB employee onboarding sync is coming.",
    },
    {
      question: "Can we customise the questions, policies and tickets in our onboarding pack?",
      answer: "Yes. CivDocs includes a default template and lets you build custom templates with as many questions as you want, documents to read, documents to sign and specific tickets to upload.",
    },
  ],
  cta: {
    h2: "Stop retyping new-starter packs into Xero",
    body: "Start a free trial or book a walkthrough to set up your custom Employee Onboarding template in CivDocs.",
  },
  relatedLinks: [
    {
      href: "/features/employees-and-onboarding",
      title: "Employees and onboarding hub",
      text: "Manage crew profiles, onboarding packs and compliance tickets.",
    },
    {
      href: "/features/employees-and-onboarding/tickets-and-licences",
      title: "Tickets and licences",
      text: "Store uploaded licences and tickets with expiry visibility across your crew.",
    },
    {
      href: "/integrations/xero/payroll",
      title: "Xero payroll integration",
      text: "Send signed-off crew hours straight to Xero draft timesheets.",
    },
    {
      href: "/features/prestarts",
      title: "Prestarts",
      text: "Get new starters completing prestarts on their phone from morning one.",
    },
    {
      href: "/best/construction-licence-and-ticket-tracking-software-australia",
      title: "Best construction licence and ticket tracking software Australia",
      text: "Compare construction licence and ticket tracking software in Australia.",
    },
  ],
  dateModified: "2026-12-26",
};

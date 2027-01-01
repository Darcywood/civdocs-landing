import type { ContentPageData } from '@/data/pages/types';

export const featuresClientsClientOnboarding: ContentPageData = {
  slug: "client-onboarding",
  route: "/features/clients/client-onboarding",
  title: "Client Onboarding Forms & Trade Agreement Packs | CivDocs",
  description: "Send custom client onboarding forms and trade agreement PDFs by SMS or email. Clients enter their own ABN and billing details and sync into CivDocs and your accounting software.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Clients", href: "/features/clients" },
    { name: "Client Onboarding" },
  ],
  h1: "Client onboarding forms and trade agreement packs for civil and plant hire",
  topAnswer: "CivDocs lets you build a custom client onboarding form with whatever questions you need, send it to a new client by SMS or email, and save their answers straight onto their client profile. When the client submits their details, CivDocs creates the client in CivDocs and in your connected accounting software (Xero, MYOB or QuickBooks), and you can also send a trade agreement pack by SMS or email for signature.",
  audience: "For plant hire offices, civil contractors and admins sick of chasing ABNs, accounts contacts and unsigned trade agreements by email.",
  proof: {
    text: "Clients fill in their own ABN, accounts contact and billing details by SMS or email, while signed trade agreement PDFs return straight to CivDocs and every admin's inbox.",
  },
  screenshot: {
    src: "/images/device/d-client-onboarding.webp",
    alt: "CivDocs client onboarding form setup with questions and a trade agreement pack",
    caption: "CivDocs client onboarding form setup with questions and a trade agreement pack",
    width: 1600,
    height: 1064,
    device: "desktop",
  },
  sections: [
    {
      id: "chasing-abns-and-accounts",
      h2: "Why new client setup turns into a week of chasing",
      body: "When a new job starts at short notice, the office usually only has the site supervisor's mobile number. Nobody on site knows who sits in the client's accounts department, ABNs and billing emails get chased back and forth, the office ends up retyping every new client into Xero by hand, and trade agreements never get signed before the machines roll onto site.",
      screenshot: {
        src: "/images/device/m-onboarding-form.webp",
        alt: "CivDocs client onboarding form opened on a phone from the SMS or email link",
        caption: "CivDocs client onboarding form opened on a phone from the SMS or email link",
        width: 940,
        height: 2000,
        device: "phone",
      },
    },
    {
      id: "onboarding-and-trade-agreements",
      h2: "Custom client onboarding forms and trade agreement packs",
      body: "| Feature | How it works in CivDocs |\n|---|---|\n| Custom onboarding template | Build a custom client onboarding form with as many questions as you need, such as ABN, accounts contact and billing details |\n| Sent by SMS or email | Flick the form link straight to the client by SMS or email when a new job is kicking off |\n| No bank details collected | The onboarding form collects client and billing details only; it does not collect bank details |\n| Automatic client creation | When the client submits, their answers are saved on their profile and the client is created in CivDocs and in your connected accounting software (Xero, MYOB or QuickBooks) |\n| Trade agreement packs | Set up a trade agreement pack with PDFs ready to sign, sent by SMS or email. Once signed, the completed copy comes back to your CivDocs account and to every admin's email |",
      screenshot: {
        src: "/images/pages/integrations-xero.webp",
        alt: "CivDocs accounting integration settings connecting clients and invoicing to Xero",
        caption: "New clients created through onboarding flow straight into CivDocs and your connected accounting software without manual retyping.",
        width: 1440,
        height: 804,
      },
    },
    {
      id: "how-to-onboard-a-client",
      h2: "How to set up and onboard a new client",
      body: "1. **Build your template:** Create a custom client onboarding form with the questions your office needs answered (ABN, accounts email, billing contact and payment terms).\n2. **Send by SMS or email:** When a new client comes on board, send the form link by SMS or email, along with your trade agreement pack if you use one.\n3. **Client completes it themselves:** They fill in their own details and sign the trade agreement PDFs.\n4. **Ready for jobs and invoicing:** The client is created in CivDocs and your accounting software with all their answers stored on their profile, ready to attach [per-client rates and fuel levies](/features/clients/per-client-rates-and-fuel-levy) and start creating jobs.\n\nNote: Once a client exists, later edits in CivDocs or in your accounting software do not sync back and forth automatically. See the full [Clients hub](/features/clients) for rates, payment terms and revenue tracking.",
    },
  ],
  faqs: [
    {
      question: "Does the client onboarding form ask clients for bank details?",
      answer: "No. The client onboarding form does not collect bank details. You can add custom questions for ABN, accounts contacts, billing emails and any other company details you need.",
    },
    {
      question: "Where do signed trade agreements go once the client signs them?",
      answer: "The signed trade agreement PDF comes straight back to your CivDocs account and is also emailed to every admin.",
    },
    {
      question: "Does client onboarding create the client in Xero, MYOB or QuickBooks?",
      answer: "Yes. When the client submits the onboarding form, they are created in CivDocs and in your connected accounting software (Xero, MYOB or QuickBooks).",
    },
    {
      question: "If we edit a client's details later in Xero, does it update CivDocs automatically?",
      answer: "No. Clients can be imported or created across systems, but later edits in one system do not sync back and forth to the other.",
    },
  ],
  cta: {
    h2: "Stop chasing ABNs and unsigned trade agreements",
    body: "Start a free trial or book a walkthrough to set up your custom client onboarding form and trade agreement pack in CivDocs.",
  },
  relatedLinks: [
    {
      href: "/features/clients",
      title: "Clients hub",
      text: "Manage client profiles, active jobs, revenue and accounting links.",
    },
    {
      href: "/features/clients/per-client-rates-and-fuel-levy",
      title: "Per-client rates and fuel levy",
      text: "Set client-specific machine rates, labour rates, payment terms and fuel levies.",
    },
    {
      href: "/integrations/xero",
      title: "Xero integration",
      text: "How CivDocs connects invoicing, payroll, clients and purchase orders with Xero.",
    },
    {
      href: "/features/jobs",
      title: "Jobs",
      text: "Attach jobs under a client to track active work and ready-to-invoice totals.",
    },
  ],
  dateModified: "2026-12-26",
};

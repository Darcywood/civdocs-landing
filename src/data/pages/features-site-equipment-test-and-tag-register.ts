import type { ContentPageData } from '@/data/pages/types';
import { batch3cScreenshots } from '@/data/pages/batch3c-screenshots';

export const featuresSiteEquipmentTestAndTagRegister: ContentPageData = {
  slug: "test-and-tag-register",
  route: "/features/site-equipment/test-and-tag-register",
  title: "Test and Tag Register App with Email Reminders | CivDocs",
  description: "Keep a full register of everything that needs testing and tagging in CivDocs, set when you want to be warned, and get email warnings before items are due. Export to CSV and re-upload.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Site equipment", href: "/features/site-equipment" },
    { name: "Test and tag register" },
  ],
  h1: "Test and tag register with email warnings before items are due",
  topAnswer: "The CivDocs test and tag register lists everything that needs testing and tagging, like chains, slings and fire extinguishers. You set a custom date for when you want to be warned before something's due, and warnings go by email to whoever is set up to receive them. Export the register as a CSV, update it and re-upload it.",
  audience: "For yard managers, mechanics and admins who keep test and tag records for site gear and equipment.",
  proof: {
    text: "\"Out of everything we've tried, CivDocs is the best system out there.\"",
    attribution: "Cirsty, Bono's Excavations",
  },
  screenshot: batch3cScreenshots.plant,
  sections: [
    {
      id: "the-binder-or-spreadsheet-nobody-kept-up",
      h2: "The binder or spreadsheet nobody kept up",
      body: "The test and tag register used to be a binder or spreadsheet that nobody kept up. Items came due without anyone being warned. The CivDocs register keeps everything that needs testing and tagging in one place and sends email warnings before items are due.",
    },
    {
      id: "what-goes-in-the-register",
      h2: "What goes in the register",
      body: "The register covers everything in the company that needs testing and tagging. Test and tag items tracked in [site equipment](/features/site-equipment) include chains, slings and fire extinguishers.",
    },
    {
      id: "warnings-before-items-are-due",
      h2: "Warnings before items are due",
      body: "| Setting | How it works |\n|---|---|\n| When to warn | Set a custom date for when you want to be warned before something's due. |\n| Who gets warned | Warnings go by email to whoever is set up to receive them. |\n| How many people | Add as many emails as you want. |",
      screenshot: {
        src: "/images/device/m-site-equipment-checkout.webp",
        alt: "CivDocs Site Equipment on a phone showing tagged gear and its status",
        caption: "CivDocs Site Equipment on a phone showing tagged gear and its status",
        width: 940,
        height: 2000,
        device: "phone",
      },
    },
    {
      id: "updating-the-register-by-csv",
      h2: "Updating the register by CSV",
      body: "1. Go to the test and tag register and export it as a CSV.\n2. Update the dates for everything that's been tested.\n3. Re-import the CSV (re-upload).\n\nThat makes it easy to update a batch of items after a testing round, instead of changing each one on screen.",
    },
    {
      id: "test-and-tag-next-to-servicing",
      h2: "Test and tag next to servicing",
      body: "Machine servicing is handled separately with [service reminders](/features/plant-and-equipment/service-reminders), which email the mechanic before a machine is due for a service by hours. Site gear can also be [checked in and out](/features/site-equipment/check-in-check-out) and tagged out for servicing and repairs.\n\nThe test and tag register is used by [plant hire companies](/plant-hire) and [civil contractors](/civil-contractors).",
    },
  ],
  faqs: [
    {
      question: "What is the test and tag register?",
      answer: "It's a full register of everything that needs testing and tagging, for every piece of equipment in the company.",
    },
    {
      question: "How do test and tag reminders work?",
      answer: "Set a custom date for when you want to be warned before something's due. Warnings go by email to whoever is set up to receive them.",
    },
    {
      question: "How many people can get the warning emails?",
      answer: "Add as many emails as you want.",
    },
    {
      question: "Can the test and tag register be exported?",
      answer: "Yes. Export the register as a CSV, update it, and re-upload it.",
    },
    {
      question: "How do I update the register after testing?",
      answer: "Go to the test and tag register and export it as a CSV, update the dates for everything that's been tested, and re-import the CSV.",
    },
    {
      question: "What items go in the register?",
      answer: "Everything that needs testing and tagging, including test and tag items like chains, slings and fire extinguishers.",
    },
  ],
  cta: {
    h2: "Get warned before test and tag items are due",
    body: "Start a 14 day free trial and load your test and tag register into CivDocs. Or book a call and we'll walk you through it.",
  },
  dateModified: '2026-12-24',
};

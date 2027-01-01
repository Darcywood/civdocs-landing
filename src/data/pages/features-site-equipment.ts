import type { ContentPageData } from '@/data/pages/types';

export const featuresSiteEquipment: ContentPageData = {
  slug: "site-equipment",
  route: "/features/site-equipment",
  title: "Construction Equipment Tracking App for Tools and Site Gear | CivDocs",
  description: "Track everything that isn't a machine, like DPUs, jumping jacks, water trailers, chains and slings. Check gear in and out on your phone with a full audit history in CivDocs.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Site equipment" },
  ],
  h1: "Construction equipment tracking for tools and site gear",
  topAnswer: "CivDocs site equipment tracks everything that isn't a machine, like DPUs, jumping jacks, water trailers, and test and tag items like chains, slings and fire extinguishers. Crews check gear in and out on their phone, every move goes into a full audit history, and a test and tag register emails warnings before items are due.",
  audience: "For plant hire companies, civil contractors and yard managers who keep track of tools, small equipment and test and tag items.",
  proof: {
    text: "\"I don't have time to figure out complicated systems between jobs. CivDocs is the one that stuck, dead simple, and it's stayed that way.\"",
    attribution: "Jacko, Elev8 Earthworks",
  },
  screenshot: {
    src: "/images/device/d-site-equipment-register.webp",
    alt: "CivDocs Site Equipment register listing tools and site gear with status and holder",
    caption: "CivDocs Site Equipment register listing tools and site gear with status and holder",
    width: 1600,
    height: 1064,
    device: "desktop",
  },
  sections: [
    {
      id: "gear-that-went-missing-without-anyone-noticing",
      h2: "Gear that went missing without anyone noticing",
      body: "There was no real way to track where gear was going. Things went missing because nobody knew where anything was. Gear got left on site or stolen and nobody even realised. Now there's a full audit history: if something goes missing, you can see exactly who had it last and which job it went to. It saves money on buying new tools and equipment.\n\nSite equipment is set up under Settings > Plant > Site Equipment, and used day to day under Site Works > Site Equipment, alongside Site Diary and Truck Tracking.",
    },
    {
      id: "what-you-can-track",
      h2: "What you can track",
      body: "Anything that isn't a machine, for example:\n\n| Type | Examples |\n|---|---|\n| Small site equipment | DPUs, jumping jacks, water trailers |\n| Test and tag items | Chains, slings, fire extinguishers |\n\nMachines, trucks and attachments are managed separately in [plant and equipment](/features/plant-and-equipment).",
    },
    {
      id: "toolkits",
      h2: "Toolkits",
      body: "- Create a toolkit, for example a container.\n- Put as many tools as you want inside it, to keep track of everything.\n- Assign people to a particular toolkit or tool.",
      screenshot: {
        src: "/images/device/m-site-equipment-checkout.webp",
        alt: "CivDocs Site Equipment on a phone showing gear checked out and check in buttons",
        caption: "CivDocs Site Equipment on a phone showing gear checked out and check in buttons",
        width: 940,
        height: 2000,
        device: "phone",
      },
    },
    {
      id: "checking-gear-in-and-out",
      h2: "Checking gear in and out",
      body: "Employees, supervisors and admins check gear in and out on their phone under Site Works > Site Equipment. They see everything they've got out at the moment, or checked out in their name, and click to check it out or put it back into the yard. Gear can also be tagged out for servicing and repairs.\n\nEvery move is recorded in a full audit history: who had it, when, and which job. See [check in and check out](/features/site-equipment/check-in-check-out).",
    },
    {
      id: "test-and-tag-register",
      h2: "Test and tag register",
      body: "The test and tag register holds everything that needs testing and tagging. You set a custom date for when you want to be warned before something's due, and warnings go by email to whoever is set up to receive them. The register can be exported as a CSV, updated and re-uploaded. See the [test and tag register](/features/site-equipment/test-and-tag-register).",
    },
    {
      id: "dry-hire-and-charging",
      h2: "Dry hire and charging",
      body: "Site equipment can be marked as dry hired, but it can't be charged out to a client through CivDocs.",
    },
    {
      id: "site-equipment-for-plant-hire-and-civil-businesses",
      h2: "Site equipment for plant hire and civil businesses",
      body: "Site equipment is tracked alongside the [site diary](/features/site-diary) and [truck tracking](/features/truck-tracking) under Site Works, on jobs run by [plant hire companies](/plant-hire) and [civil contractors](/civil-contractors).",
    },
  ],
  faqs: [
    {
      question: "What can I track in site equipment?",
      answer: "Anything that isn't a machine, for example DPUs, jumping jacks, water trailers, and test and tag items like chains, slings and fire extinguishers.",
    },
    {
      question: "Who can check gear in and out?",
      answer: "Employees, supervisors and admins do it on their phone under Site Works > Site Equipment.",
    },
    {
      question: "Can I see who had a piece of gear last?",
      answer: "Yes. Every move is recorded in a full audit history: who had it, when, and which job. If something goes missing, you can see exactly who had it last and which job it went to.",
    },
    {
      question: "What is a toolkit?",
      answer: "A toolkit is a group of tools, for example a container. You can put as many tools as you want inside it and assign people to a particular toolkit or tool.",
    },
    {
      question: "Can site equipment be charged out to a client?",
      answer: "No. Site equipment can be marked as dry hired, but it can't be charged out to a client through CivDocs.",
    },
    {
      question: "Where is site equipment set up?",
      answer: "It's set up under Settings > Plant > Site Equipment, and used day to day under Site Works > Site Equipment.",
    },
  ],
  cta: {
    h2: "Know where every tool and bit of gear is",
    body: "Start a 14 day free trial and add your site equipment to CivDocs. Or book a call and we'll walk you through it.",
  },
  relatedLinks: [
    {
      href: "/features/site-equipment/check-in-check-out",
      title: "Check in and check out",
      text: "Check gear out or put it back into the yard on your phone, with a full audit history.",
    },
    {
      href: "/features/site-equipment/test-and-tag-register",
      title: "Test and tag register",
      text: "A full register of test and tag items, with custom email warnings and CSV export.",
    },
  ],
  dateModified: '2026-12-24',
};

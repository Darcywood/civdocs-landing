import type { ContentPageData } from '@/data/pages/types';

export const featuresSiteEquipmentCheckInCheckOut: ContentPageData = {
  slug: "check-in-check-out",
  route: "/features/site-equipment/check-in-check-out",
  title: "Tool Check Out App for Construction Gear and Toolkits | CivDocs",
  description: "Employees, supervisors and admins check site gear out or put it back into the yard on their phone in CivDocs, and every move is recorded in a full audit history.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Site equipment", href: "/features/site-equipment" },
    { name: "Check in and check out" },
  ],
  h1: "Check tools and site gear in and out, with a full audit history",
  topAnswer: "In CivDocs, employees, supervisors and admins check site gear in and out on their phone under Site Works > Site Equipment. They see everything they've got out at the moment, click to check it out or put it back into the yard, and every move is recorded in a full audit history of who had it, when, and which job.",
  audience: "For crews, supervisors and yard managers who take tools and site gear out to jobs and bring it back.",
  proof: {
    text: "\"Perfect for tracking UTS/GPS and float movements.\"",
    attribution: "Reece, Glade Civil",
  },
  screenshot: {
    src: "/images/device/m-site-equipment-checkout.webp",
    alt: "CivDocs Site Equipment on a phone showing gear checked out, ready to check back in",
    caption: "CivDocs Site Equipment on a phone showing gear checked out, ready to check back in",
    width: 940,
    height: 2000,
    device: "phone",
  },
  sections: [
    {
      id: "nobody-knew-where-anything-was",
      h2: "Nobody knew where anything was",
      body: "There was no real way to track where gear was going. Things went missing because nobody knew where anything was. Gear got left on site or stolen and nobody even realised. With a full audit history, if something goes missing, you can see exactly who had it last and which job it went to.",
    },
    {
      id: "checking-gear-out-and-back-in",
      h2: "Checking gear out and back in",
      body: "1. On your phone, go to Site Works > Site Equipment.\n2. See everything you've got out at the moment, or checked out in your name.\n3. Click to check gear out, or put it back into the yard.\n\nEmployees, supervisors and admins all do it this way. Gear can also be tagged out for servicing and repairs, so a jumping jack or DPU in for repair doesn't look like it's gone missing.",
    },
    {
      id: "what-the-audit-history-records",
      h2: "What the audit history records",
      body: "| Recorded on every move | Why it helps |\n|---|---|\n| Who had it | See exactly who had something last |\n| When | See when it went out and came back |\n| Which job | See which job it went to |\n\nThat history is what saves money on buying new tools and equipment.",
      screenshot: {
        src: "/images/device/d-site-equipment-history.webp",
        alt: "CivDocs site equipment audit history showing check out and check in entries",
        caption: "CivDocs site equipment audit history showing check out and check in entries",
        width: 1600,
        height: 1064,
        device: "desktop",
      },
    },
    {
      id: "toolkits-and-assigning-people",
      h2: "Toolkits and assigning people",
      body: "Gear can be grouped into toolkits. Create a toolkit, for example a container, put as many tools as you want inside it, and assign people to a particular toolkit or tool. See [site equipment](/features/site-equipment) for what can be tracked, including DPUs, jumping jacks, water trailers, chains, slings and fire extinguishers.",
    },
    {
      id: "servicing-and-test-and-tag",
      h2: "Servicing and test and tag",
      body: "Gear tagged out for servicing and repairs is separate from testing and tagging. Items that need testing and tagging, like chains, slings and fire extinguishers, are kept in the [test and tag register](/features/site-equipment/test-and-tag-register), which emails warnings before items are due.\n\nCheck in and check out is used by crews at [plant hire companies](/plant-hire) and [civil contractors](/civil-contractors), alongside the [site diary](/features/site-diary) in Site Works.",
    },
  ],
  faqs: [
    {
      question: "How do I check out a tool in CivDocs?",
      answer: "On your phone, go to Site Works > Site Equipment, see everything you've got out at the moment, and click to check it out, or put it back into the yard.",
    },
    {
      question: "Who can check gear in and out?",
      answer: "Employees, supervisors and admins do it on their phone.",
    },
    {
      question: "What does the audit history show?",
      answer: "Every move is recorded in a full audit history: who had it, when, and which job.",
    },
    {
      question: "Can gear be tagged out for repairs?",
      answer: "Yes. Gear can be tagged out for servicing and repairs.",
    },
    {
      question: "Can I see what I've got checked out?",
      answer: "Yes. You see everything you've got out at the moment, or checked out in your name.",
    },
    {
      question: "Can tools be grouped together?",
      answer: "Yes. Create a toolkit, for example a container, put as many tools as you want inside it, and assign people to a particular toolkit or tool.",
    },
  ],
  cta: {
    h2: "Stop losing track of tools and site gear",
    body: "Start a 14 day free trial and check a few tools in and out on your phone. Or book a call and we'll walk you through it.",
  },
  dateModified: '2026-12-24',
};

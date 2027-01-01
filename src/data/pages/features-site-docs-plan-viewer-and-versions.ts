import type { ContentPageData } from '@/data/pages/types';
import { batch3cScreenshots } from '@/data/pages/batch3c-screenshots';

export const featuresSiteDocsPlanViewerAndVersions: ContentPageData = {
  slug: "plan-viewer-and-versions",
  route: "/features/site-docs/plan-viewer-and-versions",
  title: "Construction Plan Viewer on Mobile with Old Versions Kept | CivDocs",
  description: "Open drainage and pavement plans in the CivDocs plan viewer and zoom in really far, so plans are easier to read on site. Old versions are kept as V2, V3 and so on.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Site docs", href: "/features/site-docs" },
    { name: "Plan viewer and versions" },
  ],
  h1: "Construction plan viewer that zooms in on site, with old versions kept",
  topAnswer: "CivDocs Site Docs has a plan viewer for plans like drainage and pavement makeups. You can zoom in really far, so plans are a lot easier to read on site. Old versions are kept, and a new upload becomes V2, V3 and so on, so the crew can open the current plan and earlier versions are still there.",
  audience: "For civil contractors, supervisors and crews who read plans on site, on plant hire jobs and civil projects.",
  proof: {
    text: "\"I don't have time to figure out complicated systems between jobs. CivDocs is the one that stuck, dead simple, and it's stayed that way.\"",
    attribution: "Jacko, Elev8 Earthworks",
  },
  screenshot: {
    src: "/images/device/m-plan-viewer.webp",
    alt: "CivDocs plan viewer on a phone zoomed into a drainage plan",
    caption: "CivDocs plan viewer on a phone zoomed into a drainage plan",
    width: 940,
    height: 2000,
    device: "phone",
  },
  sections: [
    {
      id: "paper-plans-in-the-back-of-the-ute",
      h2: "Paper plans in the back of the ute",
      body: "Before CivDocs, paper plans were floating around in the back of the ute. [Site Docs](/features/site-docs) keeps all the documents that go with a job in one place, on both plant hire jobs and civil projects, and everyone can open everything in Site Docs.",
    },
    {
      id: "plan-viewer",
      h2: "Plan viewer",
      body: "There's a viewer for plans like drainage and pavement makeups. You can zoom in really far, so plans are a lot easier to read on site.\n\n| Plan | In the plan viewer |\n|---|---|\n| Drainage plans | Zoom in really far to read details on site |\n| Pavement makeups | Zoom in really far to read details on site |",
    },
    {
      id: "versions",
      h2: "Versions",
      body: "Old versions are kept. A new upload becomes V2, V3 and so on, so earlier versions of a plan can still be found. That means no more operators working off an old plan, with every version kept.",
      screenshot: batch3cScreenshots.siteDocs,
    },
    {
      id: "plans-next-to-the-other-job-documents",
      h2: "Plans next to the other job documents",
      body: "Plans sit in Site Docs alongside traffic guidance schemes (TGS) and traffic management plans (TMP), Dial Before You Dig, permits, survey files and machine control files. Survey CSV files can be turned into a KML, see [CSV to KML survey files](/features/site-docs/csv-to-kml-survey-files).\n\nPlans and versions are used on jobs run by [civil contractors](/civil-contractors) and [plant hire companies](/plant-hire), alongside the [site diary](/features/site-diary).",
    },
  ],
  faqs: [
    {
      question: "Can I view construction plans on my phone in CivDocs?",
      answer: "Yes. Site Docs has a viewer for plans like drainage and pavement makeups, and everyone can open everything in Site Docs.",
    },
    {
      question: "How far can I zoom in on a plan?",
      answer: "You can zoom in really far, so plans are a lot easier to read on site.",
    },
    {
      question: "Are old versions of a plan kept?",
      answer: "Yes. Old versions are kept. A new upload becomes V2, V3 and so on.",
    },
    {
      question: "Who can open plans in Site Docs?",
      answer: "Everyone can open everything in Site Docs.",
    },
    {
      question: "What other documents go in Site Docs?",
      answer: "Plans, traffic guidance schemes (TGS) and traffic management plans (TMP), Dial Before You Dig, permits, and survey files and machine control files.",
    },
    {
      question: "Does Site Docs work on plant hire jobs?",
      answer: "Yes. Site Docs holds all the documents that go with a job, on both plant hire jobs and civil projects.",
    },
  ],
  cta: {
    h2: "Get the current plan onto every phone on site",
    body: "Start a 14 day free trial and upload a job's plans to Site Docs. Or book a call and we'll walk you through it.",
  },
  dateModified: '2026-12-24',
};

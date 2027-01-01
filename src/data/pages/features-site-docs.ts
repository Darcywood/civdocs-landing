import type { ContentPageData } from '@/data/pages/types';

export const featuresSiteDocs: ContentPageData = {
  slug: 'site-docs',
  route: '/features/site-docs',
  title: 'Construction Document Management for Site Plans and Permits | CivDocs',
  description:
    'CivDocs Site Docs keeps plans, TGSs, TMPs, Dial Before You Dig, permits, survey and machine control files for each job in one place, open to the crew, with old versions kept.',
  breadcrumb: [
    { name: 'CivDocs', href: '/' },
    { name: 'Features' },
    { name: 'Site docs' },
  ],
  h1: 'Construction document management for site plans, permits and survey files',
  topAnswer:
    'CivDocs Site Docs is construction document management for the documents that go with a job, on plant hire jobs and civil projects: plans, traffic guidance schemes and traffic management plans, Dial Before You Dig, permits, and survey and machine control files. Everyone can open everything in Site Docs, and old versions are kept.',
  audience: 'For civil contractors and plant hire companies whose crews need the current plans and permits on site.',
  proof: {
    text: '"I don\'t have time to figure out complicated systems between jobs. CivDocs is the one that stuck, dead simple, and it\'s stayed that way."',
    attribution: 'Jacko, Elev8 Earthworks',
  },
  screenshot: {
    src: '/images/device/d-site-docs.webp',
    alt: 'CivDocs Site Docs listing jobs with documents, survey files and control point counts',
    caption: 'CivDocs Site Docs listing jobs with documents, survey files and control point counts',
    width: 1600,
    height: 1064,
    device: 'desktop',
  },
  sections: [
    {
      id: 'plans-in-the-back-of-the-ute',
      h2: 'Plans in the back of the ute',
      body: 'Before CivDocs, paper plans were floating around in the back of the ute. Site Docs puts every document for the job in one place, where the whole crew can open it.',
    },
    {
      id: 'what-goes-in-site-docs',
      h2: 'What goes in Site Docs',
      body: 'All the documents that go with a job, on both plant hire jobs and civil projects:\n\n| Document | Notes |\n|---|---|\n| Plans | Opened in the plan viewer, for example drainage and pavement makeups |\n| Traffic guidance schemes (TGS) and traffic management plans (TMP) | Kept with the job |\n| Dial Before You Dig | Kept with the job |\n| Permits | Kept with the job |\n| Survey files | A CSV of the job\'s points can be turned into a KML. See [CSV to KML survey files](/features/site-docs/csv-to-kml-survey-files). |\n| Machine control files | Loaded onto the machine from Site Docs |',
    },
    {
      id: 'plan-viewer',
      h2: 'Plan viewer',
      body: "There's a viewer for plans like drainage and pavement makeups. You can zoom in really far, so plans are a lot easier to read on site. See [plan viewer and versions](/features/site-docs/plan-viewer-and-versions).",
      screenshot: {
        src: '/images/device/m-site-docs-list.webp',
        alt: 'CivDocs Site Docs on a phone showing job documents available on site',
        caption: 'CivDocs Site Docs on a phone showing job documents available on site',
        width: 940,
        height: 2000,
        device: 'phone',
      },
    },
    {
      id: 'versions',
      h2: 'Versions',
      body: 'Old versions are kept. A new upload becomes V2, V3 and so on, so you can still find the earlier version of a plan. See [plan viewer and versions](/features/site-docs/plan-viewer-and-versions).',
    },
    {
      id: 'survey-files-csv-to-kml',
      h2: 'Survey files: CSV to KML',
      body: "Upload a CSV of the job's points, select the zone and the datum and geoid (GDA94 or GDA2020 with AUSGeoid, Australia only), and CivDocs creates the KML. Open the KML on a map in the CivDocs app to see where everything is, which makes setting up a total station easier.\n\nIf you set up your total station or grader the day before, the main dashboard asks if you want to see the setup. Tap Open Map to see all your control points while you're setting up the total station. The full steps are on [CSV to KML survey files](/features/site-docs/csv-to-kml-survey-files). If you just want a KML to open in Google Earth, use the [free CSV to KML converter](/free-tools/csv-to-kml).",
    },
    {
      id: 'machine-control-files',
      h2: 'Machine control files',
      body: 'Put machine control files into Site Docs from the laptop. In the machine, open CivDocs in the browser on the machine control tablet, pull the earthworks files off, and load them into the machine. It works on any machine control tablet that can open a web browser, and saves going through Trimble Siteworks or similar to get files into the machine. See [machine control file upload straight to the in-cab tablet](/features/site-docs/machine-control-files).',
    },
    {
      id: 'site-docs-for-civil-and-plant-hire-jobs',
      h2: 'Site docs for civil and plant hire jobs',
      body: 'Site Docs works on plant hire jobs and civil projects, so [civil contractors](/civil-contractors) and [plant hire companies](/plant-hire) keep their job documents the same way. The daily record of what happened on site is kept in the [site diary](/features/site-diary).',
    },
  ],
  faqs: [
    {
      question: 'Who can see documents in Site Docs?',
      answer: 'Everyone can open everything in Site Docs.',
    },
    {
      question: 'What happens to old versions of a plan?',
      answer: 'Old versions are kept. A new upload becomes V2, V3 and so on.',
    },
    {
      question: 'Can CivDocs turn a survey CSV into a KML?',
      answer:
        "Yes. Upload a CSV of the job's points, select the zone and the datum and geoid (GDA94 or GDA2020 with AUSGeoid, Australia only), and CivDocs creates the KML, which you can open on a map in the CivDocs app.",
    },
    {
      question: 'How do machine control files get onto the machine?',
      answer:
        'Put the machine control files into Site Docs from the laptop. In the machine, open CivDocs in the browser on the machine control tablet, pull the earthworks files off, and load them into the machine. It works on any machine control tablet that can open a web browser.',
    },
    {
      question: 'Does Site Docs work on plant hire jobs and civil projects?',
      answer: 'Yes. Site Docs holds the documents that go with a job, on both plant hire jobs and civil projects.',
    },
  ],
  cta: {
    h2: 'Get the current plans onto every phone on site',
    body: "Start a 14 day free trial and put your next job's plans, permits and survey files into Site Docs. Or book a call and we'll walk you through it.",
  },
  relatedLinks: [
    {
      href: '/features/site-docs/plan-viewer-and-versions',
      title: 'Plan viewer and versions',
      text: 'Plans zoomed in on site, with old versions kept as V2, V3 and so on.',
    },
    {
      href: '/features/site-docs/machine-control-files',
      title: 'Machine control files',
      text: 'Machine control file upload straight to the in-cab tablet.',
    },
  ],
  dateModified: '2026-12-24',
};

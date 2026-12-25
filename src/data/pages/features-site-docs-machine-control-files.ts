import type { ContentPageData } from '@/data/pages/types';

export const featuresSiteDocsMachineControlFiles: ContentPageData = {
  slug: "machine-control-files",
  route: "/features/site-docs/machine-control-files",
  title: "Machine Control File Upload to In-Cab Tablets | CivDocs",
  description: "Upload earthworks machine control files into CivDocs Site Docs from a laptop and download them straight onto any machine control tablet with a web browser.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Site docs", href: "/features/site-docs" },
    { name: "Machine Control Files" },
  ],
  h1: "Machine control file upload straight to the machine tablet",
  topAnswer: "CivDocs Site Docs lets you upload machine control files from your laptop straight onto the job. In the cab, the operator opens CivDocs in the web browser on their machine control tablet, downloads the earthworks files and loads them straight into the machine. It works on any machine control tablet that can open a browser, with automatic version history (V2, V3 and so on).",
  audience: "For civil project engineers, supervisors and earthmoving operators tired of driving USB sticks to site or fighting file-transfer portals.",
  proof: {
    text: "Works on any machine control tablet that opens a web browser, saving you from driving out USB sticks or going through Trimble Siteworks just to move files.",
  },
  screenshot: {
    src: "/images/pages/wave2-site-docs.webp",
    alt: "CivDocs Site Docs job folder storing plans, survey files and machine control files",
    caption: "Upload machine control files into Site Docs from the office so operators can pull them straight from the cab.",
    width: 1440,
    height: 804,
  },
  sections: [
    {
      id: "how-transfer-works",
      h2: "How machine control file upload works in three steps",
      body: "1. **Upload from the laptop:** Open the job or project in CivDocs, go to **Site Docs** and upload your earthworks machine control files.\n2. **Open CivDocs on the machine tablet:** Sitting in the machine, open CivDocs in the web browser on the machine control tablet.\n3. **Pull the files down and load them in:** Download the latest version straight from Site Docs and load it into the machine control system.\n\nBecause everyone on the job can access Site Docs, operators don't have to wait on a supervisor's laptop or an email attachment to get the right surface.",
    },
    {
      id: "versions-and-compatibility",
      h2: "Browser compatibility, version control and everything else in Site Docs",
      body: "| Capability | How it works in CivDocs Site Docs |\n|---|---|\n| Tablet support | Works on any machine control tablet that can open a web browser |\n| No extra transfer step | Saves going through Trimble Siteworks or similar just to get design files into the machine |\n| Version history | Previous versions are kept automatically, and each new upload becomes V2, V3 and so on |\n| Job types | Works on both plant hire jobs and civil projects |\n| Other job files alongside | Keep plans (with deep zoom viewer), TGS and TMP traffic plans, Dial Before You Dig, permits and [CSV-to-KML survey files](/features/site-docs/csv-to-kml-survey-files) in the same folder |",
      screenshot: {
        src: "/images/pages/features-plant-and-equipment-detail.webp",
        alt: "CivDocs plant and machine detail view used alongside Site Docs on site",
        caption: "Keep machine documents, plans and machine control files inside the same app your operators already use every morning.",
        width: 1440,
        height: 804,
      },
    },
    {
      id: "pair-with-survey-kml",
      h2: "Pair machine control files with CSV-to-KML survey points",
      body: "If your crew is also setting up a total station, upload the job's survey points CSV into Site Docs, pick the zone and Australian datum and geoid (**GDA94** or **GDA2020 with AUSGeoid**), and CivDocs generates a KML you can open on a map inside the app.\n\nSee how earthmoving crews use both together on [Survey and machine control for earthmoving](/industries/earthmoving/survey-and-machine-control), or browse the [Site Docs hub](/features/site-docs).",
    },
  ],
  faqs: [
    {
      question: "Do we need Trimble Siteworks to move files into the machine?",
      answer: "No. As long as the machine control tablet can open a web browser, you can open CivDocs in the browser, download the files from Site Docs and load them into the machine.",
    },
    {
      question: "How do operators know they are loading the latest design revision?",
      answer: "Site Docs keeps old versions and numbers each new upload as V2, V3 and so on, so crews can see which file is the latest revision.",
    },
    {
      question: "Who can open machine control files in Site Docs?",
      answer: "Everyone on the job can open everything in Site Docs, so operators can pull files down themselves without chasing admin permissions.",
    },
    {
      question: "Does this work on both plant hire jobs and civil projects?",
      answer: "Yes. Site Docs works identically on plant hire jobs and civil projects.",
    },
  ],
  cta: {
    h2: "Get design files onto the machine tablet without the ute run",
    body: "Start a free trial or book a walkthrough to see Site Docs machine control uploads and version history in CivDocs.",
  },
  relatedLinks: [
    {
      href: "/features/site-docs",
      title: "Site Docs hub",
      text: "Plans, permits, traffic plans, survey files and machine control files in one place.",
    },
    {
      href: "/industries/earthmoving/survey-and-machine-control",
      title: "Survey and machine control for earthmoving",
      text: "How earthmoving crews combine CSV-to-KML maps and tablet file transfers.",
    },
    {
      href: "/features/site-docs/csv-to-kml-survey-files",
      title: "CSV to KML survey files",
      text: "Convert Australian survey CSV points using GDA94 or GDA2020 with AUSGeoid.",
    },
    {
      href: "/features/site-docs/plan-viewer-and-versions",
      title: "Plan viewer and versions",
      text: "Deep-zoom drainage and pavement plans with automatic V2/V3 versioning.",
    },
  ],
  dateModified: '2026-12-26',
};

import type { ContentPageData } from '@/data/pages/types';

export const industriesEarthmovingSurveyAndMachineControl: ContentPageData = {
  slug: "survey-and-machine-control",
  route: "/industries/earthmoving/survey-and-machine-control",
  title: "Survey Files & Machine Control Transfer to Tablet | CivDocs",
  description: "Convert Australian CSV survey points to KML (GDA94 and GDA2020 with AUSGeoid), view control points on a map and pull machine control files straight onto your in-cab tablet.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Industries" },
    { name: "Earthmoving", href: "/industries/earthmoving" },
    { name: "Survey & Machine Control" },
  ],
  h1: "Survey files and machine control file transfer onto the in-cab tablet",
  topAnswer: "CivDocs Site Docs lets the office upload machine control files from a laptop so operators can open CivDocs in the browser on any machine control tablet, pull the earthworks files down and load them straight into the machine. You can also upload a CSV of survey control points, convert it to a KML using GDA94 or GDA2020 with AUSGeoid, and open the points on a map while setting up a total station.",
  audience: "For Australian earthmoving crews, civil supervisors and operators running GPS or total station machine control on site.",
  proof: {
    text: "Works on any machine control tablet with a web browser, with Australian GDA94 and GDA2020 AUSGeoid CSV-to-KML conversion built into Site Docs.",
  },
  screenshot: {
    src: "/images/device/d-machine-control-files.webp",
    alt: "CivDocs Site Docs with machine control files uploaded for a job",
    caption: "CivDocs Site Docs with machine control files uploaded for a job",
    width: 1600,
    height: 1064,
    device: "desktop",
  },
  sections: [
    {
      id: "usb-sticks-and-paper-plans",
      h2: "No more driving USB sticks out to site or digging through old versions",
      body: "Getting updated design files into a machine or finding control points on a new pad usually means chasing USB sticks, emailing files around or logging into separate survey transfer software.\n\nIn CivDocs, all job files live together in **Site Docs** on both plant hire jobs and civil projects: plans, traffic guidance schemes (TGS) and traffic management plans (TMP), Dial Before You Dig, permits, survey files and machine control files. Old versions are kept automatically as V2, V3 and so on, and everyone on the job can open what they need.",
      screenshot: {
        src: "/images/device/m-plan-viewer.webp",
        alt: "CivDocs plan viewer on a phone zoomed into a site plan",
        caption: "CivDocs plan viewer on a phone zoomed into a site plan",
        width: 940,
        height: 2000,
        device: "phone",
      },
    },
    {
      id: "machine-control-and-survey-table",
      h2: "How survey files and machine control transfer work on site",
      body: "| Workflow | How it works in CivDocs |\n|---|---|\n| Machine control file transfer | Upload earthworks files into Site Docs from a laptop. In the cab, open CivDocs in the browser on the machine control tablet, pull the files down and load them into the machine. |\n| Tablet compatibility | Works on any machine control tablet that can open a web browser, without needing to go through Trimble Siteworks or similar just to move files. |\n| CSV to KML survey conversion | Upload a CSV of the job's survey points, choose the zone plus datum and geoid (GDA94 or GDA2020 with AUSGeoid, Australia only), and CivDocs generates the KML. |\n| Total station setup map | Open the KML on a map inside the CivDocs app to see where every control point sits while setting up a total station. |\n| Next-day setup prompt | If you set up your total station or machine the day before, the main dashboard asks if you want to view the setup and lets you tap Open Map to see your control points. |",
      screenshot: {
        src: "/images/device/m-site-docs-list.webp",
        alt: "CivDocs Site Docs on a phone where the operator opens survey and machine control files",
        caption: "CivDocs Site Docs on a phone where the operator opens survey and machine control files",
        width: 940,
        height: 2000,
        device: "phone",
      },
    },
    {
      id: "plan-viewer-and-free-tool",
      h2: "Deep-zoom plan viewer and free CSV-to-KML tool",
      body: "Site Docs also includes a plan viewer built for drainage and pavement makeups so you can zoom in far enough to read fine details on a phone or tablet instead of unfolding soggy paper plans in the back of the ute.\n\nWant to test the survey conversion right now? Try our [free CSV to KML converter](/free-tools/csv-to-kml), or read the dedicated feature pages for [machine control file upload](/features/site-docs/machine-control-files) and [CSV to KML survey files](/features/site-docs/csv-to-kml-survey-files).",
    },
  ],
  faqs: [
    {
      question: "Which machine control tablets work with CivDocs Site Docs?",
      answer: "Any machine control tablet that can open a web browser. You open CivDocs in the tablet's browser, download the earthworks files from Site Docs and load them straight into the machine.",
    },
    {
      question: "Which Australian datums and geoids are supported for CSV to KML?",
      answer: "CivDocs supports GDA94 and GDA2020 with AUSGeoid (Australia only), with zone selection when you upload your CSV of survey points.",
    },
    {
      question: "What happens when an updated revision of a plan or design file is uploaded?",
      answer: "CivDocs keeps previous versions automatically and numbers new uploads as V2, V3 and so on, so crews know which revision is current.",
    },
    {
      question: "How does the total station setup prompt work?",
      answer: "If you set up your total station the day before, the main dashboard asks if you want to see the setup. Tap Open Map to view all your control points on the map while setting up.",
    },
  ],
  cta: {
    h2: "Send design files straight to the machine tablet",
    body: "Start a free trial or book a quick walkthrough to see Site Docs, CSV-to-KML mapping and machine control file transfers in action.",
  },
  relatedLinks: [
    {
      href: "/industries/earthmoving",
      title: "Earthmoving hub",
      text: "Truck loads, machine hours, site diary and Site Docs for earthmoving crews.",
    },
    {
      href: "/features/site-docs/machine-control-files",
      title: "Machine control files",
      text: "Step-by-step guide to uploading and pulling machine control files in Site Docs.",
    },
    {
      href: "/features/site-docs/csv-to-kml-survey-files",
      title: "CSV to KML survey files",
      text: "Convert Australian survey CSV points into KML maps inside CivDocs.",
    },
    {
      href: "/free-tools/csv-to-kml",
      title: "Free CSV to KML converter",
      text: "Try the GDA94 and GDA2020 survey point converter free on civdocs.com.au.",
    },
  ],
  dateModified: '2026-12-26',
};

import type { ContentPageData } from '@/data/pages/types';

export const featuresSiteDocsCsvToKmlSurveyFiles: ContentPageData = {
  slug: 'csv-to-kml-survey-files',
  route: '/features/site-docs/csv-to-kml-survey-files',
  title: 'CSV to KML Survey Points for Total Station Setup | CivDocs',
  description:
    'Upload a survey CSV to CivDocs Site Docs, pick the zone and datum, and get a KML you can open on a map in the CivDocs app to see your control points for total station setup.',
  breadcrumb: [
    { name: 'CivDocs', href: '/' },
    { name: 'Features' },
    { name: 'Site docs', href: '/features/site-docs' },
    { name: 'CSV to KML survey files' },
  ],
  h1: 'Turn survey CSV points into a KML for total station setup',
  topAnswer:
    "CivDocs turns CSV to KML survey points inside Site Docs. Upload a CSV of the job's points, select the zone and the datum and geoid, GDA94 or GDA2020 with AUSGeoid, and CivDocs creates the KML. Open it on a map in the CivDocs app to see where everything is, which makes setting up a total station easier.",
  audience: 'For surveyors, engineers and crews setting up a total station on civil and plant hire jobs.',
  proof: {
    text: '"I don\'t have time to figure out complicated systems between jobs. CivDocs is the one that stuck, dead simple, and it\'s stayed that way."',
    attribution: 'Jacko, Elev8 Earthworks',
  },
  screenshot: {
    src: '/images/device/d-survey-kml.webp',
    alt: 'CivDocs survey CSV to KML screen listing control points with a datum option',
    caption: 'CivDocs survey CSV to KML screen listing control points with a datum option',
    width: 1600,
    height: 1064,
    device: 'desktop',
  },
  sections: [
    {
      id: 'finding-the-right-control-points-on-site',
      h2: 'Finding the right control points on site',
      body: "Setting up a total station is quicker when you can see where the control points are before you start. CivDocs takes the CSV of the job's points and creates a KML, so the points can be opened on a map in the app.",
    },
    {
      id: 'how-to-make-a-kml-from-a-survey-csv',
      h2: 'How to make a KML from a survey CSV',
      body: "1. Open [Site Docs](/features/site-docs) for the job.\n2. Upload a CSV of the job's points.\n3. Select the zone and the datum and geoid: GDA94 or GDA2020 with AUSGeoid. This works for Australia only.\n4. CivDocs creates the KML.\n5. Open the KML on a map in the CivDocs app to see where everything is.",
      screenshot: {
        src: '/images/device/m-site-docs-list.webp',
        alt: 'CivDocs Site Docs on a phone showing survey files and control points for a job',
        caption: 'CivDocs Site Docs on a phone showing survey files and control points for a job',
        width: 940,
        height: 2000,
        device: 'phone',
      },
    },
    {
      id: 'datum-and-geoid-options',
      h2: 'Datum and geoid options',
      body: '| Setting | Options in CivDocs |\n|---|---|\n| Datum and geoid | GDA94 or GDA2020, with AUSGeoid |\n| Zone | Select the zone for the job |\n| Coverage | Australia only |',
    },
    {
      id: 'total-station-setup-prompt-on-the-dashboard',
      h2: 'Total station setup prompt on the dashboard',
      body: "If you set up your total station or grader the day before, the main dashboard asks if you want to see the setup. Tap Open Map to see all your control points while you're setting up the total station. See the [owner dashboard](/features/dashboard).",
    },
    {
      id: 'the-free-csv-to-kml-converter',
      h2: 'The free CSV to KML converter',
      body: "CivDocs also has a [free CSV to KML converter](/free-tools/csv-to-kml) on the website. Upload your control point CSV, pick GDA94 or GDA2020 and the MGA zone, and download a KML you can open in Google Earth. No account is needed. Inside CivDocs, the KML is kept with the job's other documents in Site Docs.",
    },
    {
      id: 'survey-files-alongside-the-rest-of-the-job',
      h2: 'Survey files alongside the rest of the job',
      body: "Survey files sit in Site Docs with the plans, permits and machine control files for the job, on both plant hire jobs and civil projects. Machine control files can be pulled onto the machine control tablet through the browser. Site Docs is used by [civil contractors](/civil-contractors) and [plant hire companies](/plant-hire), and there's more on datums in [GDA2020 vs GDA94 and MGA zones](/blog/gda2020-vs-gda94-mga-zones-civil-construction-australia-2026) and [survey control points in Google Earth](/blog/survey-control-points-setup-google-earth-civil-contractors-australia-2026).",
    },
  ],
  faqs: [
    {
      question: 'Which datums does the CivDocs CSV to KML conversion support?',
      answer:
        'GDA94 or GDA2020 with AUSGeoid. You select the zone and the datum and geoid when you upload the CSV.',
    },
    {
      question: 'Does it work outside Australia?',
      answer: 'No. The CSV to KML conversion in Site Docs is for Australia only.',
    },
    {
      question: 'Where do I open the KML?',
      answer:
        'Open the KML on a map in the CivDocs app to see where everything is, which makes setting up a total station easier.',
    },
    {
      question: 'What is the total station setup prompt?',
      answer:
        "If you set up your total station or grader the day before, the main dashboard asks if you want to see the setup. Tap Open Map to see all your control points while you're setting up the total station.",
    },
    {
      question: 'Can I convert a CSV to KML without a CivDocs account?',
      answer:
        'Yes. The free CSV to KML converter on the CivDocs website converts a control point CSV to a KML you can open in Google Earth, with no account required.',
    },
  ],
  cta: {
    h2: 'See every control point on a map before you set up',
    body: "Start a 14 day free trial and turn your next job's survey CSV into a KML in Site Docs. Or book a call and we'll walk you through it.",
  },
  dateModified: '2026-12-24',
};

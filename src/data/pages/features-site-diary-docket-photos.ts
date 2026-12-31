import type { ContentPageData } from '@/data/pages/types';
import { batch3cScreenshots } from '@/data/pages/batch3c-screenshots';

export const featuresSiteDiaryDocketPhotos: ContentPageData = {
  slug: "docket-photos",
  route: "/features/site-diary/docket-photos",
  title: "Truck Docket Photo Upload to the Project Scope | CivDocs",
  description: "When a truck comes in, take a photo of the docket and upload it in the CivDocs site diary, then select the project scope and add the docket to it.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Site diary", href: "/features/site-diary" },
    { name: "Docket photos" },
  ],
  h1: "Truck docket photos uploaded straight to the project scope",
  topAnswer: "In the CivDocs site diary, when a truck comes in, you take a photo of the docket and upload it, then select the project scope and add the dockets to it. The supervisor, foreman or even the operator can do it, and employees can add dockets too. It replaces paper dockets and photos lost in people's phones.",
  audience: "For supervisors, foremen and crews on civil projects and plant hire jobs who collect truck and supplier dockets on site.",
  proof: {
    text: "\"CivDocs saves us around 30 hours of admin every week, I can spend that time on site instead of stuck behind a desk.\"",
    attribution: "Ryan, Campbell Earthmoving",
  },
  screenshot: batch3cScreenshots.siteDiary,
  sections: [
    {
      id: "dockets-and-photos-lost-in-phones",
      h2: "Dockets and photos lost in phones",
      body: "Supervisors were trying to keep a paper diary and taking photos on their phones. The photos got lost straight away, and nobody really knew what was happening on site each day. The site diary gets rid of things getting lost in people's phones.\n\nSite Diary sits under Site Works on the sidebar, alongside Truck Tracking and Site Equipment. It's also inside each job and project. You select the project at the top first, and everything goes from there.",
    },
    {
      id: "adding-a-docket-photo",
      h2: "Adding a docket photo",
      body: "1. Select the project at the top of the [site diary](/features/site-diary).\n2. When a truck comes in, take a photo of the docket.\n3. Upload it in the site diary.\n4. Select the project scope and add the dockets to it.\n\nDockets are uploaded against the project and project scope in the same way prestarts and timesheets come in, so the supervisor brings everything together for the project costs. For how those costs add up, see [job cost tracking](/civil-contractors/job-cost-tracking).",
      screenshot: {
        src: "/images/device/d-site-diary-desktop.webp",
        alt: "CivDocs Site Diary showing docket photos under Deliveries and hire",
        caption: "CivDocs Site Diary showing docket photos under Deliveries and hire",
        width: 1600,
        height: 1064,
        device: "desktop",
      },
    },
    {
      id: "who-can-add-dockets",
      h2: "Who can add dockets",
      body: "| Role | What they see | Can they add dockets? |\n|---|---|---|\n| Admins | Everything, including progress and all the dollar figures | Yes, and they can add costs and anything else they want |\n| Supervisors | Progress as quantities still to be done, but no dollar figures | Yes, day dockets, materials and the rest |\n| Employees | No progress and no dollar figures | Yes |\n\nThe supervisor, foreman or even the operator can log what happens on site for the day.",
    },
    {
      id: "dockets-next-to-the-rest-of-the-day",
      h2: "Dockets next to the rest of the day",
      body: "Docket photos sit in the same diary as notes, photos, plant and machines, labour hours and materials, so the day's dockets are kept with everything else that happened on site. You can search back through previous days and look at people's tasks and photos, and inside the job or project you can click Site Diary, then Export Data, to export everything out.\n\nTruck loads counted by number plate are tracked separately in [truck tracking](/features/truck-tracking), where a docket can be attached to each load as a time-stamped photo. Plant hire day dockets signed by the client are covered on [day dockets](/features/logbook/day-dockets).",
    },
    {
      id: "docket-photos-on-civil-and-plant-hire-jobs",
      h2: "Docket photos on civil and plant hire jobs",
      body: "Docket photos go into the site diary on civil projects run by [civil contractors](/civil-contractors) and on jobs run by [plant hire companies](/plant-hire).",
    },
  ],
  faqs: [
    {
      question: "How do I upload a truck docket photo?",
      answer: "When a truck comes in, take a photo of the docket and upload it in the site diary, then select the project scope and add the dockets to it.",
    },
    {
      question: "Who can add docket photos to the site diary?",
      answer: "The supervisor, foreman or even the operator can log what happens on site. Employees can add dockets, even though they see no progress and no dollar figures.",
    },
    {
      question: "Are dockets added to the project scope?",
      answer: "Yes. Dockets are uploaded against the project and project scope, the same way prestarts and timesheets come in.",
    },
    {
      question: "Can I find docket photos from previous days?",
      answer: "Yes. You can search back through previous days and look at people's tasks and photos.",
    },
    {
      question: "Can site diary dockets be exported?",
      answer: "Yes. Inside the job or project, click Site Diary, then Export Data to export everything out.",
    },
    {
      question: "Where is the site diary?",
      answer: "Site Diary sits under Site Works on the sidebar, alongside Truck Tracking and Site Equipment. It's also inside each job and project.",
    },
  ],
  cta: {
    h2: "Stop losing docket photos in people's phones",
    body: "Start a 14 day free trial and upload a few docket photos to the site diary. Or book a call and we'll walk you through it.",
  },
  dateModified: '2026-12-24',
};

import type { ContentPageData } from '@/data/pages/types';

export const featuresSiteDiary: ContentPageData = {
  slug: 'site-diary',
  route: '/features/site-diary',
  title: 'Digital Site Diary App for Civil and Plant Hire Sites | CivDocs',
  description:
    'The CivDocs site diary is where the supervisor, foreman or operator logs the day on site: docket photos, tasks, notes, photos, plant, labour hours and materials.',
  breadcrumb: [
    { name: 'CivDocs', href: '/' },
    { name: 'Features' },
    { name: 'Site diary' },
  ],
  h1: 'Digital site diary for everything that happens on site',
  topAnswer:
    "The CivDocs site diary is a digital site diary where the supervisor, foreman or operator logs everything that happens on site for the day: docket photos, checklist tasks, notes, photos, plant and machines, labour hours and materials. It replaces the paper diary and site photos lost in people's phones, and the whole diary can be exported.",
  audience: 'For supervisors, foremen and admins on civil projects and plant hire jobs.',
  proof: {
    text: '"CivDocs saves us around 30 hours of admin every week, I can spend that time on site instead of stuck behind a desk."',
    attribution: 'Ryan, Campbell Earthmoving',
  },
  screenshot: {
    src: '/images/device/m-site-diary-day.webp',
    alt: 'CivDocs site diary on a phone with the day\'s notes, photos, plant and labour',
    caption: 'CivDocs site diary on a phone with the day\'s notes, photos, plant and labour',
    width: 940,
    height: 2000,
    device: 'phone',
  },
  sections: [
    {
      id: 'the-paper-diary-and-the-photos-lost-in-phones',
      h2: 'The paper diary and the photos lost in phones',
      body: "Supervisors were trying to keep a paper diary and taking photos on their phones. The photos got lost straight away, and nobody really knew what was happening on site each day. The site diary gets rid of things getting lost in people's phones.\n\nSite Diary sits under Site Works on the sidebar, alongside Truck Tracking and Site Equipment. It's also inside each job and project. You select the project at the top first, and everything goes from there.",
    },
    {
      id: 'what-goes-in-the-site-diary',
      h2: 'What goes in the site diary',
      body: "| Item | How it works |\n|---|---|\n| Dockets | A truck comes in, you take a photo of the docket and upload it. Select the project scope and add the dockets to it. See [docket photos](/features/site-diary/docket-photos). |\n| Checklist tasks | Admins and supervisors create tasks in Scheduling. They pop up in that employee's logbook to check off, and photos can be added to them. |\n| Notes and photos | What happened on site, to look back on later. Notes and photos can be tied to a project scope, to the job, or just to the site diary itself. See [daily checklist tasks, notes and site photos](/features/site-diary/daily-tasks-notes-photos). |\n| Plant and machines | Each machine has a day rate or an hourly rate. When it's added, you choose whether to use the hourly or the day rate. |\n| Labour hours | Timesheet hours, which get added to the project's cost. |\n| Materials | Materials used on site that day. |\n| Forms | Admins and supervisors can see which forms were completed on site that day. Forms aren't started from inside the site diary. |",
      screenshot: {
        src: '/images/device/d-site-diary-desktop.webp',
        alt: 'CivDocs Site Diary desktop view showing a project day with notes, photos, plant and labour',
        caption: 'CivDocs Site Diary desktop view showing a project day with notes, photos, plant and labour',
        width: 1600,
        height: 1064,
        device: 'desktop',
      },
    },
    {
      id: 'plant-and-machines-in-the-diary',
      h2: 'Plant and machines in the diary',
      body: "When an operator does their prestart, it grabs their name and the machine, so the machine shows up in the site diary already filled in with the operator's name and hours. The supervisor or admin just selects which costs they want and can change any hours if needed. See [prestarts](/features/prestarts).",
    },
    {
      id: 'how-hours-flow-in-on-civil-projects',
      h2: 'How hours flow in on civil projects',
      body: 'On civil contractor projects, the site diary is where the supervisor brings everything together for the project costs.\n\n- **Prestarts:** when an employee does a prestart and selects the project and project scope, it comes up in the site diary for the supervisor. The hours are assigned to the project automatically, and the site diary flags it for the supervisor.\n- **Timesheets:** when an employee does their timesheet and selects the project and project scope, it pops up in the site diary. The supervisor can edit the hours if they want, and the hours go onto the labour cost code for that project and project scope. See [crew timesheets](/civil-contractors/timesheets).\n- **Dockets:** uploaded against the project and project scope in the same way.\n\nFor how this adds up across a project, see [job cost tracking](/civil-contractors/job-cost-tracking).',
    },
    {
      id: 'who-sees-what',
      h2: 'Who sees what',
      body: '- **Admins:** see everything, including progress and all the dollar figures. They can add costs and add anything they want.\n- **Supervisors:** see progress as quantities still to be done, but no dollar figures. They can add day dockets, materials and the rest.\n- **Employees:** see no progress and no dollar figures. They can add dockets.',
    },
    {
      id: 'looking-back-and-exporting',
      h2: 'Looking back and exporting',
      body: "You can search back through previous days and look at people's tasks and photos. Inside the job or project, click Site Diary, then Export Data to export everything out.\n\nTruck loads are counted separately in [truck tracking](/features/truck-tracking), which also sits under Site Works.",
    },
    {
      id: 'site-diary-for-civil-and-plant-hire-businesses',
      h2: 'Site diary for civil and plant hire businesses',
      body: 'The site diary is used on civil projects run by [civil contractors](/civil-contractors) and on jobs run by [plant hire companies](/plant-hire). Plans, permits and survey files for the job are kept in [site docs](/features/site-docs).',
    },
  ],
  faqs: [
    {
      question: 'Who can log entries in the site diary?',
      answer: 'The supervisor, foreman or even the operator can log what happens on site for the day.',
    },
    {
      question: 'Can I upload truck docket photos to the site diary?',
      answer:
        'Yes. When a truck comes in, take a photo of the docket and upload it in the site diary, then select the project scope and add the dockets to it.',
    },
    {
      question: 'Can employees see project costs in the site diary?',
      answer:
        'No. Employees see no progress and no dollar figures, but they can add dockets. Supervisors see quantities still to be done but no dollar figures. Admins see everything.',
    },
    {
      question: 'Can I look back at previous days?',
      answer: "Yes. You can search back through previous days and look at people's tasks and photos.",
    },
    {
      question: 'Can the site diary be exported?',
      answer: 'Yes. Inside the job or project, click Site Diary, then Export Data to export everything out.',
    },
    {
      question: 'Are checklist tasks created in the site diary?',
      answer:
        "Admins and supervisors create tasks in Scheduling. They pop up in that employee's logbook to check off, and photos can be added to them.",
    },
  ],
  cta: {
    h2: 'Keep every site day in one place',
    body: "Start a 14 day free trial and log a few days on site in the CivDocs site diary. Or book a call and we'll walk you through it.",
  },
  relatedLinks: [
    {
      href: '/free-tools/templates/daily-site-diary',
      title: 'Free daily site diary template',
      text: 'A blank daily site diary for weather, work done, plant, labour and truck loads.',
    },
    {
      href: '/features/site-diary/docket-photos',
      title: 'Docket photos',
      text: 'Truck docket photos uploaded in the site diary and added to the project scope.',
    },
    {
      href: '/features/site-diary/daily-tasks-notes-photos',
      title: 'Daily tasks, notes and photos',
      text: 'Daily checklist tasks, notes and site photos.',
    },
  ],
  dateModified: '2026-12-24',
};

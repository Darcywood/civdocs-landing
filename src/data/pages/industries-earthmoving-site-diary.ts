import type { ContentPageData } from '@/data/pages/types';

export const industriesEarthmovingSiteDiary: ContentPageData = {
  slug: "site-diary",
  route: "/industries/earthmoving/site-diary",
  title: "Digital Site Diary App for Earthworks Crews: Dockets, Plant and Labour | CivDocs",
  description: "CivDocs is a digital site diary app for earthworks crews. Supervisors, foremen or operators log docket photos, tasks, notes, plant, labour hours and materials for each day, then search back and export.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Industries" },
    { name: "Earthmoving", href: "/industries/earthmoving" },
    { name: "Site diary" },
  ],
  h1: "Digital site diary app for earthworks crews",
  topAnswer: "CivDocs is a digital site diary app for earthworks crews. The supervisor, foreman or even the operator picks the project and logs the day's docket photos, checklist tasks, notes, photos, plant and machines, labour hours and materials. Prestarts and timesheets show up in the site diary for the supervisor, and previous days can be searched and exported.",
  audience: "For earthmoving and excavation supervisors, foremen and operators who record what happens on site each day.",
  proof: {
    text: "\"Out of everything we've tried, CivDocs is the best system out there.\"",
    attribution: "Cirsty, Bono's Excavations",
  },
  screenshot: {
    src: "/images/pages/wave2-site-diary.webp",
    alt: "CivDocs Site Diary for Palm Beach Carpark Test Job on Thursday 24 December, with notes, Materials in, Subbie, Add load and Add docket, and plant and labour empty for the day",
    caption: "Site Diary for a selected project, with notes, load and docket buttons, and plant and labour for the day.",
    width: 1440,
    height: 804,
  },
  sections: [
    {
      id: "paper-diaries-and-photos-lost-in-peoples-phones",
      h2: "Paper diaries and photos lost in people's phones",
      body: "Supervisors were trying to keep a paper diary and taking photos on their phones. The photos got lost straight away, and nobody really knew what was happening on site each day. The site diary gets rid of things getting lost in people's phones.\n\nSite Diary sits under Site Works on the sidebar, next to Truck Tracking and Site Equipment. It's also inside each job and project.",
    },
    {
      id: "what-goes-in-the-earthworks-site-diary",
      h2: "What goes in the earthworks site diary",
      body: "The site diary is where everything that happens on site for the day gets logged. You select the project at the top first, and everything goes from there.\n\n| In the site diary | What it covers |\n|---|---|\n| Dockets | A truck comes in, you take a photo of the docket and upload it, select the project scope and add the dockets to it |\n| Checklist tasks | Admins and supervisors create tasks in scheduling. They pop up in that employee's logbook to check off, and photos can be added to them |\n| Notes and photos | What happened on site, to look back on later. Notes and photos can be tied to a project scope, to the job, or just to the site diary itself |\n| Plant and machines | Machines from the day's prestarts, filled in with the operator's name and hours |\n| Labour hours | Timesheets, which get added to the project's cost |\n| Materials | Materials recorded for the day |\n| Forms | Admins and supervisors can see which forms were completed on site that day. Forms aren't started from inside the site diary |\n\nMore on the module itself is on the [digital site diary](/features/site-diary) page.",
    },
    {
      id: "who-sees-what",
      h2: "Who sees what",
      body: "The site diary shows different things depending on the role.\n\n- **Admins:** see everything, including progress and all the dollar figures. They can add costs and add anything they want.\n- **Supervisors:** see progress as quantities still to be done, but no dollar figures. They can add day dockets, materials and the rest.\n- **Employees:** see no progress and no dollar figures. They can add dockets.",
    },
    {
      id: "plant-prestarts-and-timesheets-in-the-diary",
      h2: "Plant, prestarts and timesheets in the diary",
      body: "Each machine has a day rate or an hourly rate set up. When it's added to the site diary, you choose whether to use the hourly or the day rate. When an operator does their prestart, it grabs their name and the machine, so the machine shows up in the site diary already filled in with the operator's name and hours. The supervisor or admin just selects which costs they want and can change any hours if needed. See [machine hours from prestarts](/industries/earthmoving/machine-hours).\n\nWhen an employee does their timesheet and selects the project and project scope, it pops up in the site diary. The supervisor can edit the hours if they want, and the hours go onto the labour cost code for that project and project scope. Crew hours are covered on [civil contractor timesheets](/civil-contractors/timesheets).",
      screenshot: {
        src: "/images/pages/wave2-timesheets.webp",
        alt: "CivDocs Timesheets list showing crew members, weekly hours and the Timesheets menu with My Leave, My Shifts, Approve timesheets and Approve leave",
        caption: "The Timesheets menu in civil contractor view, with each person's week of hours.",
        width: 1440,
        height: 804,
      },
    },
    {
      id: "looking-back-and-exporting",
      h2: "Looking back and exporting",
      body: "You can search back through previous days and look at people's tasks and photos. Inside the job or project, click Site Diary, then Export Data to export everything out.\n\nDocket photos and loads tie the diary to [truck load tracking](/industries/earthmoving/truck-loads), and the costs feed [civil contractor job cost tracking](/civil-contractors/job-cost-tracking). For the full earthmoving picture, see [earthmoving software for earthmoving and excavation contractors](/industries/earthmoving).",
    },
  ],
  faqs: [
    {
      question: "What is a digital site diary?",
      answer: "A digital site diary is where everything that happens on site for the day gets logged, on a phone or computer instead of paper. In CivDocs that includes docket photos, checklist tasks, notes and photos, plant and machines, labour hours, materials and the forms completed that day.",
    },
    {
      question: "Who can fill in the site diary?",
      answer: "The supervisor, foreman or even the operator can log it. You select the project at the top first, and everything goes from there.",
    },
    {
      question: "Can employees see costs in the site diary?",
      answer: "No. Employees see no progress and no dollar figures. Supervisors see progress as quantities still to be done, but no dollar figures. Admins see everything, including progress and all the dollar figures.",
    },
    {
      question: "How do docket photos get into the site diary?",
      answer: "A truck comes in, you take a photo of the docket and upload it in the site diary. Select the project scope and add the dockets to it.",
    },
    {
      question: "Can I look back at earlier days?",
      answer: "Yes. You can search back through previous days and look at people's tasks and photos. Inside the job or project, click Site Diary, then Export Data to export everything out.",
    },
    {
      question: "Do timesheets show up in the site diary?",
      answer: "Yes. When an employee does their timesheet and selects the project and project scope, it pops up in the site diary. The supervisor can edit the hours, and they go onto the labour cost code.",
    },
  ],
  cta: {
    h2: "Keep every earthworks day in one digital site diary",
    body: "Start a 14 day free trial and log your next day on site in the CivDocs site diary. Or book a call and we'll walk you through it.",
  },
  dateModified: '2026-12-24',
};

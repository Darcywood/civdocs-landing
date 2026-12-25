import type { ContentPageData } from '@/data/pages/types';

export const featuresSiteDiaryDailyTasksNotesPhotos: ContentPageData = {
  slug: "daily-tasks-notes-photos",
  route: "/features/site-diary/daily-tasks-notes-photos",
  title: "Daily Site Notes, Checklist Tasks & Site Photos App | CivDocs",
  description: "Stop losing site photos in people's phones. Log daily site notes, photos tied to a job or project scope and crew checklist tasks from Scheduling, searchable and exportable anytime.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Site diary", href: "/features/site-diary" },
    { name: "Daily Tasks, Notes & Photos" },
  ],
  h1: "Construction daily site notes, checklist tasks and site photos in one diary",
  topAnswer: "CivDocs Site Diary puts daily notes, site photos and checklist tasks in one place under Site Works and inside every job and project. Supervisors, foremen and operators log notes and photos against the diary, the job or a specific project scope, while checklist tasks created in Scheduling pop up in each worker's logbook to tick off with photos, all searchable by date and exportable.",
  audience: "For civil supervisors, foremen, project managers and admins who need daily site records that don't disappear inside someone's camera roll.",
  proof: {
    text: "Search back through any previous day's tasks, notes and site photos inside the job or project, and click Export Data whenever you need a record.",
  },
  screenshot: {
    src: "/images/pages/wave2-site-diary.webp",
    alt: "CivDocs Site Diary showing daily notes, photos, checklist tasks, plant and dockets",
    caption: "Pick the job or project at the top and log daily notes, photos, dockets and tasks in one place.",
    width: 1440,
    height: 804,
  },
  sections: [
    {
      id: "photos-lost-in-phones",
      h2: "Paper diaries and site photos trapped on people's phones",
      body: "Before CivDocs, supervisors tried to keep a paper diary while snapping progress photos on their personal phones. Two weeks later, when a client queried a variation or a hidden service, the photos were buried in someone's camera roll and nobody had a clear record of what happened on site that day.\n\nSite Diary sits under **Site Works** on the sidebar (alongside Truck Tracking and Site Equipment) and directly inside every job and project.",
    },
    {
      id: "tasks-notes-photos-breakdown",
      h2: "How daily tasks, notes, photos and permissions work",
      body: "| Element | How it works in Site Diary |\n|---|---|\n| Notes and photos | Log what happened on site and attach photos directly to a project scope, to the job or to the site diary itself |\n| Checklist tasks | Admins and supervisors create tasks in [Scheduling](/features/scheduling). They pop up in that employee's logbook to check off, with photos attached as proof |\n| Dockets, plant and labour | Day dockets, prestart-linked machines (hourly or day rate), timesheet labour hours and materials all sit in the same daily record |\n| Completed forms visibility | Admins and supervisors can see which safety or custom forms were completed on site that day (forms are started under Forms, not inside the diary) |\n| Search and export | Search back through previous days to inspect people's tasks and photos, or click **Export Data** inside the job or project |",
      screenshot: {
        src: "/images/pages/wave2-scheduling.webp",
        alt: "CivDocs Scheduling board where supervisors hover over a crew member to assign daily tasks",
        caption: "Create tasks in Scheduling by hovering over an employee; they appear in that worker's logbook and feed back into the Site Diary.",
        width: 1440,
        height: 804,
      },
    },
    {
      id: "role-visibility",
      h2: "Role-based visibility so crews see what they need without seeing dollars",
      body: "Not everyone on site should see contract dollars, and CivDocs separates visibility cleanly by role:\n\n- **Admins:** See everything, including progress and all dollar figures, and can add costs or edit anything.\n- **Supervisors:** See progress as quantities still to be done, with no dollar figures, and can add day dockets, materials, notes and photos.\n- **Employees:** See no progress and no dollar figures, and can add dockets and check off their assigned tasks with photos.\n\nSee the full [Site Diary overview](/features/site-diary) and [docket photos in Site Diary](/features/site-diary/docket-photos).",
    },
  ],
  faqs: [
    {
      question: "Where do supervisors create daily checklist tasks for the crew?",
      answer: "Admins and supervisors create tasks in Scheduling by hovering over an employee and clicking Create task. The task appears on that employee's weekly view and logbook so they can tick it off and attach photos.",
    },
    {
      question: "Can site photos and notes be linked to a specific project scope?",
      answer: "Yes. Notes and photos can be tied to a specific project scope, to the overall job, or just to the site diary for that day.",
    },
    {
      question: "Can supervisors or operators see dollar figures inside the Site Diary?",
      answer: "No. Only admins see dollar figures. Supervisors see progress as quantities still to be done, and employees see no progress or dollar figures.",
    },
    {
      question: "Can we look back at older days and export the Site Diary?",
      answer: "Yes. You can search back through previous days to view tasks, notes and photos, and click Export Data inside the job or project to export everything out.",
    },
  ],
  cta: {
    h2: "Keep every site note, photo and task off personal phones",
    body: "Start a free trial or book a quick walkthrough to see Site Diary and Scheduling tasks running on a real civil job.",
  },
  relatedLinks: [
    {
      href: "/features/site-diary",
      title: "Site Diary hub",
      text: "Everything that flows into CivDocs Site Diary each day.",
    },
    {
      href: "/features/site-diary/docket-photos",
      title: "Site Diary docket photos",
      text: "Photograph truck and material dockets straight onto a project scope.",
    },
    {
      href: "/features/scheduling",
      title: "Scheduling",
      text: "Dispatch crews by SMS and assign checklist tasks directly from the board.",
    },
    {
      href: "/industries/earthmoving/site-diary",
      title: "Site diary for earthmoving",
      text: "How earthworks supervisors use Site Diary to keep daily records straight.",
    },
  ],
  dateModified: '2026-12-26',
};

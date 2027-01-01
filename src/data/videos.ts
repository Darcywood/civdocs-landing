/**
 * Full ISO 8601 datetime with a timezone offset, e.g. '2026-12-28T09:00:00+11:00'.
 * Date-only values such as '2026-12-28' are invalid for VideoObject.uploadDate.
 */
export type VideoUploadDate = string;

const VIDEO_UPLOAD_DATE =
  /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:Z|[+-]\d{2}:\d{2})$/;

export function assertVideoUploadDate(uploadDate: string): VideoUploadDate {
  if (!VIDEO_UPLOAD_DATE.test(uploadDate)) {
    throw new Error(
      `VideoObject uploadDate must be a full ISO 8601 datetime with a timezone, e.g. 2026-12-28T09:00:00+11:00. Got: ${uploadDate}`,
    );
  }
  return uploadDate;
}

export interface TutorialVideo {
  id: string;
  title: string;
  description: string;
  /** Full ISO 8601 datetime with Sydney offset, e.g. '2026-12-28T09:00:00+11:00'. */
  uploadDate: VideoUploadDate;
  pages: string[];
}

const SOFTWARE_LINE =
  'CivDocs is software for Australian civil contractors and plant hire companies, covering timesheets, prestarts, logbooks, job costs and invoicing.';

export const tutorialVideos: TutorialVideo[] = [
  {
    id: 'Jt58Rc0F0j4',
    title: 'CivDocs Employee Onboarding: Set Up Your Account from the Invite',
    description: `Darcy shows a new employee how to accept a CivDocs invite, create an account and join their company's team. It covers finding the invite email, setting a password and accepting the pending invitation. ${SOFTWARE_LINE}`,
    uploadDate: '2026-12-28T09:00:00+11:00',
    pages: ['/video-tutorials'],
  },
  {
    id: 'ahLemubxOF0',
    title: 'How to Invite Employees to CivDocs | Admin Setup',
    description: `How to invite your crew to CivDocs from Settings, then Employees. You enter their email, pick whether they're an employee, supervisor or admin, and add an hourly rate for cost tracking, then the invite goes straight to their inbox. ${SOFTWARE_LINE}`,
    uploadDate: '2026-12-28T09:00:00+11:00',
    pages: ['/video-tutorials'],
  },
  {
    id: 'KqOrxa5kwGo',
    title: 'How to Add a Machine to Your Fleet in CivDocs',
    description: `Adding a machine to CivDocs, including current hours, when the next service is due, and the hourly, overtime, daily and weekly rates. The daily rate is the one used for cost tracking. ${SOFTWARE_LINE}`,
    uploadDate: '2026-12-28T09:00:00+11:00',
    pages: ['/features/plant-and-equipment', '/video-tutorials'],
  },
  {
    id: 'sTToCr9dU0s',
    title: 'CivDocs for Civil Contractors: Setup Overview',
    description: `A quick intro from Darcy on setting up a civil contracting company in CivDocs. The tutorials that follow cover adding your first machine, setting up projects and how the cost tracking works. ${SOFTWARE_LINE}`,
    uploadDate: '2026-12-28T09:00:00+11:00',
    pages: ['/civil-contractors', '/video-tutorials'],
  },
  {
    id: 'pzu33osr-1k',
    title: 'How to Create a Project in CivDocs | Civil Contractors',
    description: `Creating your first project in CivDocs from Settings, then Projects. You add the project name, a project code and an overall project budget, which is the starting point for project scopes and cost tracking. ${SOFTWARE_LINE}`,
    uploadDate: '2026-12-28T09:00:00+11:00',
    pages: ['/civil-contractors/project-budgets', '/video-tutorials'],
  },
  {
    id: 'zYKQ5jBxTFg',
    title: 'How Employees Do Timesheets in CivDocs | Civil Crews',
    description: `How employees and supervisors fill in timesheets in CivDocs. Each day the employee picks the project and project scope, enters start, finish and break times, then submits the week as a PDF to a supervisor for sign off. CivDocs also handles EBA and CFMEU allowances automatically, so allowances are worked out with the hours instead of being added by hand. ${SOFTWARE_LINE}`,
    uploadDate: '2026-12-28T09:00:00+11:00',
    pages: ['/features/timesheets-and-leave', '/civil-contractors/timesheets', '/video-tutorials'],
  },
  {
    id: 'v6x2sETVsYA',
    title: 'How to Do a Plant Prestart in CivDocs | Fault Reporting',
    description: `Doing a machine prestart in CivDocs. The operator picks the project, project scope and machine, enters plant hours, works through the checklist, signs it and sends the PDF report to the supervisor. A fault logged on the prestart, like brake fluid here, shows up on the main dashboard. ${SOFTWARE_LINE}`,
    uploadDate: '2026-12-28T09:00:00+11:00',
    pages: [
      '/features/prestarts',
      '/features/prestarts/fault-reporting',
      '/best/plant-prestart-app-australia',
      '/video-tutorials',
    ],
  },
  {
    id: 'vklgnstL008',
    title: 'Automatic Job Cost Tracking for Civil Projects in CivDocs',
    description: `How automatic cost tracking works in CivDocs. Each project has project scopes, like 4,000 tonne of rock or 200 metres of kerb, and each scope has cost codes with their own budgets. When crews do prestarts and timesheets they pick the project and scope, so plant and labour costs are assigned to the right cost code automatically. ${SOFTWARE_LINE}`,
    uploadDate: '2026-12-28T09:00:00+11:00',
    pages: ['/civil-contractors/job-cost-tracking', '/video-tutorials'],
  },
  {
    id: '7YZaGxj94ZM',
    title: 'How to Create a Project Scope in CivDocs | Cost Tracking',
    description: `Setting up a project scope in CivDocs, using 2,000 tonne of class 3 rock to be installed as the example. You add a description, planned quantity and unit of measure, then link cost codes for materials, labour and plant and give each one a budget. ${SOFTWARE_LINE}`,
    uploadDate: '2026-12-28T09:00:00+11:00',
    pages: ['/civil-contractors/job-cost-tracking', '/video-tutorials'],
  },
  {
    id: 'Ztcu_pey_EQ',
    title: 'How to Set Up Cost Codes in CivDocs | Civil Job Costing',
    description: `Setting up cost codes in CivDocs. There's a pre-built list to start from, and you can add custom codes for materials, plant and labour, like Sand Install Material, Sand Install Plant and Sand Install Labour. ${SOFTWARE_LINE}`,
    uploadDate: '2026-12-28T09:00:00+11:00',
    pages: [
      '/best/civil-job-costing-software-australia',
      '/best/civil-cost-tracking-software-australia',
      '/video-tutorials',
    ],
  },
  {
    id: 'u6k1FfO_nVw',
    title: 'How to Add Materials to a Project in CivDocs',
    description: `Adding materials to a project in CivDocs, with the supplier, unit and default rate, using class 3 crushed rock as the example. You can also create a new material on the fly from the dashboard and it gets assigned to the project scope. ${SOFTWARE_LINE}`,
    uploadDate: '2026-12-29T09:00:00+11:00',
    pages: ['/blog/materials-costed-to-project-scope', '/features/jobs/materials-and-charges', '/video-tutorials'],
  },
  {
    id: 'pDFy-lDH4fY',
    title: 'Track Daily Progress and Materials on Civil Projects in CivDocs',
    description: `Recording daily progress and materials against a project scope in CivDocs. At the end of the day the supervisor enters the quantity done, like 750 of 2,000 tonne, and adds the materials that came through the gate, which are costed to the materials cost code automatically. ${SOFTWARE_LINE}`,
    uploadDate: '2026-12-29T09:00:00+11:00',
    pages: [
      '/features/site-diary',
      '/features/site-diary/daily-tasks-notes-photos',
      '/video-tutorials',
    ],
  },
  {
    id: 'XVyrpSoWZys',
    title: 'CivDocs for Plant Hire Companies: Setup Overview',
    description: `A quick intro from Darcy on setting up a plant hire company in CivDocs. The tutorials that follow cover the logbook, creating jobs and the booking system. ${SOFTWARE_LINE}`,
    uploadDate: '2026-12-29T09:00:00+11:00',
    pages: ['/plant-hire', '/best/plant-hire-software-australia', '/video-tutorials'],
  },
  {
    id: 'Hh6RHQi8VlA',
    title: 'How to Set Up Machine Attachments in CivDocs | Plant Hire',
    description: `Setting up an attachment like a UTS in CivDocs, charged hourly or at a flat daily rate. Once it's saved, operators can pick the attachment when they fill in their logbook so it gets charged on the job. ${SOFTWARE_LINE}`,
    uploadDate: '2026-12-29T09:00:00+11:00',
    pages: ['/features/plant-and-equipment/attachments', '/video-tutorials'],
  },
  {
    id: 'iqehMzRHyFc',
    title: 'How to Set Up a Plant Hire Job in CivDocs',
    description: `Creating your first plant hire job in CivDocs with the job name, client and location, plus optional start and end dates. After that, the machines and hours worked on the job are assigned to it automatically. ${SOFTWARE_LINE}`,
    uploadDate: '2026-12-29T09:00:00+11:00',
    pages: ['/features/jobs', '/video-tutorials'],
  },
];

const BLOCKED_PATHS = new Set(['/features/projects', '/civil-contractors/progress-claims']);

export function youtubePosterUrl(id: string): string {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

export function youtubeEmbedUrl(id: string): string {
  return `https://www.youtube-nocookie.com/embed/${id}`;
}

export function youtubeWatchUrl(id: string): string {
  return `https://www.youtube.com/watch?v=${id}`;
}

export function getVideosForPath(path: string): TutorialVideo[] {
  if (BLOCKED_PATHS.has(path)) return [];
  const matches = tutorialVideos.filter((video) => video.pages.includes(path));
  return path === '/video-tutorials' ? matches : matches.slice(0, 2);
}

export function videoObjectJsonLd(video: TutorialVideo) {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: video.title,
    description: video.description,
    thumbnailUrl: youtubePosterUrl(video.id),
    uploadDate: assertVideoUploadDate(video.uploadDate),
    embedUrl: youtubeEmbedUrl(video.id),
    contentUrl: youtubeWatchUrl(video.id),
  };
}

for (const video of tutorialVideos) {
  assertVideoUploadDate(video.uploadDate);
}

export function escapeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

import type { ContentPageData } from '@/data/pages/types';

export const featuresScheduling: ContentPageData = {
  slug: "scheduling",
  route: "/features/scheduling",
  title: "Construction Scheduling Software for Crews and Plant | CivDocs",
  description: "Drag-and-drop scheduling in CivDocs. See every job, project and person by month, week or day, drop crews, machines, trucks and subbies onto jobs, and release the schedule by SMS with the site pin and contacts.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Scheduling" },
  ],
  h1: "Construction scheduling software for crews, machines and trucks",
  topAnswer: "CivDocs scheduling is a drag-and-drop dispatch board for civil contractors and plant hire companies. It shows where every job, project and person is by month, week or day. Drop people, machines, trucks, light vehicles and subbies onto jobs, and when you release the schedule, the crew get an SMS with the site, a map pin and contacts.",
  audience: "For Australian civil contractors and plant hire companies planning crews and plant across jobs.",
  proof: {
    text: "\"CivDocs saves us around 30 hours of admin every week, I can spend that time on site instead of stuck behind a desk.\"",
    attribution: "Ryan, Campbell Earthmoving",
  },
  screenshot: {
    src: "/images/pages/wave2-scheduling.webp",
    alt: "CivDocs Scheduling month view for December 2026, with employees and machines listed beside the calendar and two events on the board",
    caption: "The Scheduling board, with employees and machines ready to drop onto jobs.",
    width: 1440,
    height: 804,
  },
  sections: [
    {
      id: "the-whiteboard-and-the-nightly-ring-around",
      h2: "The whiteboard and the nightly ring-around",
      body: "Scheduling used to be a whiteboard in the office that nobody else could see, phone calls every morning, and the boss ringing round the night before. Operators rocked up to the wrong site. Machines sat in the yard while a job was crying out for one, because nobody was sure where the fleet was.\n\nCivDocs puts the week on one board that everyone can see, and sends each person their details by SMS once it's released.",
    },
    {
      id: "dispatch-view-by-month-week-or-day",
      h2: "Dispatch view by month, week or day",
      body: "The dispatch view shows where every job, project and person is for the week. Use the month, week and day views to plan the fleet a month out, fine-tune the week, or drill into one busy day. Click into a job or project for a detailed view of it.",
    },
    {
      id: "drag-and-drop-people-and-plant-onto-jobs",
      h2: "Drag and drop people and plant onto jobs",
      body: "The whole thing is drag and drop. Drop a job or project on, then drop people and plant onto it. You can schedule people, machines, toolkits, subcontractors, light vehicles, trucks, pretty much everything. To pair an operator with a machine, drop one onto the other's card.",
    },
    {
      id: "clash-warnings-for-leave-and-double-bookings",
      h2: "Clash warnings for leave and double-bookings",
      body: "Scheduling warns you if someone is on approved leave. It also warns you if someone's already scheduled on another job that day, and lets you split them between the two jobs.\n\nApproved leave is set in CivDocs: crew request time off, the admin approves or declines it, and approved leave blocks them from being scheduled. More on [leave and double-booking clash warnings](/features/scheduling/clash-warnings).",
    },
    {
      id: "releasing-the-schedule-by-sms",
      h2: "Releasing the schedule by SMS",
      body: "Nothing goes out until you click Release (or Release all), so you're in full control. Employees get an SMS with where they're going, the start time, a Google Maps pin, the supervisor's name and number from the job or project, and the site contact's number in case they get lost on site.\n\nMore on [crew dispatch by SMS](/features/scheduling/sms-dispatch).",
      screenshot: {
        src: "/images/pages/wave2-scheduling.webp",
        alt: "CivDocs Scheduling screen showing the December 2026 calendar, employee and equipment panels, and Add event",
        caption: "Jobs stay on the Scheduling board until you release the schedule to the crew.",
        width: 1440,
        height: 804,
      },
    },
    {
      id: "crew-view-tasks-and-dry-hire",
      h2: "Crew view, tasks and dry hire",
      body: "- **Crew view.** Crew see their week in the app as well as by SMS.\n- **Tasks.** Hover over an employee in Scheduling to create a task for them. It shows on their weekly view and in View my tasks.\n- **Dry hire.** Scheduling a machine or attachment on a job adds it to the job's revenue automatically, so dry hire charges are already there at invoicing time. See [invoicing](/features/invoicing) and [attachment charges](/features/plant-and-equipment/attachments). More on [dry hire for plant hire](/plant-hire/dry-hire).\n- **Timesheets.** On civil timesheets, the project is pre-selected if the worker is scheduled to it.",
    },
    {
      id: "how-to-schedule-a-crew-on-a-job",
      h2: "How to schedule a crew on a job",
      body: "1. Open Scheduling and pick the month, week or day view.\n2. Drag the job or project onto the board.\n3. Drag people, machines, toolkits, subbies, light vehicles or trucks into the job.\n4. To pair an operator with a machine, drop one onto the other's card.\n5. If a warning pops up (on leave, or already on another job), change it or split their day between the two jobs.\n6. Click Release (or Release all) to send the SMS.",
    },
    {
      id: "scheduling-across-the-business",
      h2: "Scheduling across the business",
      body: "The [owner dashboard](/features/dashboard) lists scheduled jobs and float bookings for the next 14 days under Upcoming, with overdue items flagged. Scheduling is used by [plant hire companies](/plant-hire) sending machines and operators to clients' jobs, and by [civil contractors](/civil-contractors) running crews across projects. Machines and attachments on the board come from [plant and equipment](/features/plant-and-equipment).",
    },
  ],
  faqs: [
    {
      question: "What can we schedule in CivDocs?",
      answer: "People, machines, toolkits, subcontractors, light vehicles, trucks, pretty much everything. Drop a job or project onto the board, then drop people and plant onto it.",
    },
    {
      question: "Does CivDocs warn about leave or double-bookings?",
      answer: "Yes. It warns you if someone is on approved leave, and if someone's already scheduled on another job that day, and lets you split them between the two jobs.",
    },
    {
      question: "When does the crew find out where they're going?",
      answer: "Nothing goes out until you click Release or Release all. Then employees get an SMS with where they're going, the start time, a Google Maps pin, the supervisor's name and number, and the site contact's number.",
    },
    {
      question: "Can we plan more than a week ahead?",
      answer: "Yes. There are month, week and day views, so you can plan the fleet a month out, fine-tune the week, or drill into one busy day.",
    },
    {
      question: "Does scheduling help with dry hire invoicing?",
      answer: "Yes. Scheduling a machine or attachment on a job adds it to the job's revenue automatically, so dry hire charges are already there at invoicing time.",
    },
    {
      question: "Can we give someone a task from the schedule?",
      answer: "Yes. Hover over an employee in Scheduling to create a task for them. It shows on their weekly view and in View my tasks.",
    },
  ],
  cta: {
    h2: "Put the whiteboard away",
    body: "Start a 14 day free trial and schedule your crews and plant in CivDocs. Or book a call and we'll walk you through the dispatch board.",
  },
  relatedLinks: [
    {
      href: "/features/scheduling/sms-dispatch",
      title: "SMS dispatch",
      text: "When you release the schedule, each employee gets an SMS with the start time, map pin and site contacts.",
    },
    {
      href: "/features/scheduling/clash-warnings",
      title: "Leave and double-booking clash warnings",
      text: "Warnings when someone is on approved leave or already scheduled on another job that day.",
    },
    {
      href: "/best/construction-scheduling-software-australia",
      title: "Best construction scheduling software in Australia",
      text: "Buyer guide comparing construction scheduling software for Australian civil contractors and plant hire companies.",
    },
    {
      href: "/civil-contractors/crew-scheduling-software",
      title: "Construction crew scheduling software",
      text: "Roster civil crews, operators, machines, trucks and subbies onto jobs.",
    },
  ],
  dateModified: '2026-12-24',
};

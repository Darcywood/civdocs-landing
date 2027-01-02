import type { ContentPageData } from '@/data/pages/types';

export const featuresSchedulingSmsDispatch: ContentPageData = {
  slug: "sms-dispatch",
  route: "/features/scheduling/sms-dispatch",
  title: "Crew Dispatch SMS for Construction: Map Pin and Site Contact | CivDocs",
  description: "When you release the CivDocs schedule, each employee gets an SMS with where they're going, the start time, a Google Maps pin, the supervisor's name and number, and the site contact.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Scheduling", href: "/features/scheduling" },
    { name: "SMS dispatch" },
  ],
  h1: "Crew dispatch by SMS, with a map pin and the supervisor's contact",
  topAnswer: "When you release the schedule in CivDocs, each employee gets an SMS with where they're going, the start time, a Google Maps pin, the supervisor's name and number from the job or project, and the site contact's number. Nothing goes out until you click Release or Release all, so you're in full control.",
  audience: "For Australian civil contractors and plant hire companies that tell crews where to be each day.",
  proof: {
    text: "\"Makes it easy to keep track of where I've been working, and makes sure I never forget to invoice hours or attachments.\"",
    attribution: "Morgan, Fogarty Earthmoving",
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
      id: "the-night-before-ring-around",
      h2: "The night-before ring-around",
      body: "Scheduling used to be phone calls every morning, and the boss ringing round the night before. Operators rocked up to the wrong site. With CivDocs, the week goes on one board, and each person gets their details by SMS once you release it. See [construction scheduling](/features/scheduling).",
    },
    {
      id: "what-the-dispatch-sms-includes",
      h2: "What the dispatch SMS includes",
      body: "| In the SMS | Where it comes from |\n|---|---|\n| Where they're going | The job or project they're scheduled on |\n| Start time | The scheduled start |\n| Map pin | A Google Maps pin for the site |\n| Supervisor's name and number | The supervisor on the job or project |\n| Site contact's number | The site contact, in case they get lost on site |",
      screenshot: {
        src: "/images/pages/features-dashboard.webp",
        alt: "CivDocs owner dashboard for December 2026 showing Upcoming float booking, ready to claim, ready to invoice and a Targets button",
        caption: "The owner dashboard lists upcoming scheduled jobs and float bookings for the next 14 days.",
        width: 1440,
        height: 804,
      },
    },
    {
      id: "release-when-you-re-ready",
      h2: "Release when you're ready",
      body: "Nothing goes out until you click Release (or Release all), so you're in full control. You can plan the fleet a month out, fine-tune the week, or drill into one busy day, and release when the plan is set.\n\nBefore you release, Scheduling warns you if someone is on approved leave, or if someone's already scheduled on another job that day, and lets you split them between the two jobs. Approved leave is managed in [timesheets and leave](/features/timesheets-and-leave).",
    },
    {
      id: "crew-view-and-tasks",
      h2: "Crew view and tasks",
      body: "Crew see their week in the app as well as by SMS. Hover over an employee in Scheduling to create a task for them. It shows on their weekly view and in View my tasks.\n\nOn civil timesheets, the project is pre-selected if the worker is scheduled to it. The [owner dashboard](/features/dashboard) lists scheduled jobs and float bookings for the next 14 days under Upcoming.",
    },
    {
      id: "sending-the-schedule-step-by-step",
      h2: "Sending the schedule, step by step",
      body: "1. Open Scheduling and pick the month, week or day view.\n2. Drag the job or project onto the board.\n3. Drag people, machines, toolkits, subbies, light vehicles or trucks into the job.\n4. To pair an operator with a machine, drop one onto the other's card.\n5. If a warning pops up (on leave, or already on another job), change it or split their day between the two jobs.\n6. Click Release (or Release all) to send the SMS.\n\nScheduling is used by [plant hire companies](/plant-hire) and [civil contractors](/civil-contractors).",
    },
  ],
  faqs: [
    {
      question: "What does the CivDocs schedule SMS include?",
      answer: "Where they're going, the start time, a Google Maps pin, the supervisor's name and number from the job or project, and the site contact's number in case they get lost on site.",
    },
    {
      question: "Does the schedule go out as soon as it's built?",
      answer: "No. Nothing goes out until you click Release (or Release all), so you're in full control.",
    },
    {
      question: "Can crew see their schedule in the app?",
      answer: "Yes. Crew see their week in the app as well as by SMS.",
    },
    {
      question: "Where do the supervisor's name and number come from?",
      answer: "From the job or project. The SMS includes the supervisor's name and number from the job or project.",
    },
    {
      question: "What if someone is on leave or booked on another job?",
      answer: "Scheduling warns you if someone is on approved leave, or if someone's already scheduled on another job that day, and lets you split them between the two jobs.",
    },
    {
      question: "Can I add a task for someone on the schedule?",
      answer: "Yes. Hover over an employee in Scheduling to create a task for them. It shows on their weekly view and in View my tasks.",
    },
  ],
  cta: {
    h2: "Send the crew their day by SMS",
    body: "Start a 14 day free trial and release your first schedule. Or book a call and we'll show you scheduling and the dispatch SMS.",
  },
  relatedLinks: [
    {
      href: "/civil-contractors/crew-scheduling-software",
      title: "Construction crew scheduling software",
      text: "Roster civil crews, operators, machines, trucks and subbies onto jobs.",
    },
  ],
  dateModified: "2026-12-24",
};

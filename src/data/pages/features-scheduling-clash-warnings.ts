import type { ContentPageData } from '@/data/pages/types';

export const featuresSchedulingClashWarnings: ContentPageData = {
  slug: "clash-warnings",
  route: "/features/scheduling/clash-warnings",
  title: "Scheduling Clash Warnings: Leave & Double-Booking | CivDocs",
  description: "Catch approved leave and double-booked crew before you release the schedule. Split a worker between two jobs in one click and send SMS dispatch pins only when ready.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Scheduling", href: "/features/scheduling" },
    { name: "Clash Warnings" },
  ],
  h1: "Scheduling clash warnings for approved leave and double-booked crews",
  topAnswer: "CivDocs Scheduling checks every drag-and-drop allocation in real time and warns you immediately if an employee is on approved leave or already scheduled on another job that day. If someone genuinely needs to cover two sites, CivDocs lets you split them between both jobs cleanly, and nothing goes out to the crew by SMS until you click Release.",
  audience: "For civil allocators, plant hire dispatchers and supervisors building daily and weekly schedules across multiple sites.",
  proof: {
    text: "Real-time warnings flag approved leave and same-day double-bookings on the drag-and-drop board before a single SMS leaves the office.",
  },
  screenshot: {
    src: "/images/pages/wave2-scheduling.webp",
    alt: "CivDocs Scheduling drag-and-drop dispatch board across jobs, crews and plant",
    caption: "Plan by month, week or day and catch leave or double-booking clashes before clicking Release.",
    width: 1440,
    height: 804,
  },
  sections: [
    {
      id: "whiteboard-double-bookings",
      h2: "Why whiteboard rosters cause double-booked operators every week",
      body: "When allocations live on an office whiteboard or across phone calls the night before, two supervisors can book the same operator onto two different sites, or someone gets rostered onto a job while they are on approved annual leave. By the time anyone notices at 6:30 am, a machine is sitting idle with no operator.",
    },
    {
      id: "two-clash-checks",
      h2: "The two clash warnings built into CivDocs Scheduling",
      body: "| Clash type | What CivDocs does when you drag someone onto a job |\n|---|---|\n| Approved leave clash | Warns you immediately if the person has approved leave in [My Leave](/features/timesheets-and-leave/leave-requests) on that date, blocking accidental rostering |\n| Double-booking clash | Warns you if the person is already scheduled on another job that day, and gives you the option to move them or split their day between the two jobs |\n| Controlled SMS release | Nothing goes out to crews while you shuffle the board. Crew only get their SMS with job pin, start time and site contact once you click **Release** or **Release all** |",
      screenshot: {
        src: "/images/device/m-leave-request.webp",
        alt: "CivDocs My Leave on a phone where a crew member requests leave that scheduling checks for clashes",
        caption: "CivDocs My Leave on a phone where a crew member requests leave that scheduling checks for clashes",
        width: 940,
        height: 2000,
        device: "phone",
      },
    },
    {
      id: "splitting-days-and-releasing",
      h2: "How to resolve a clash and release the schedule",
      body: "1. Open **Scheduling** and pick the month, week or day view.\n2. Drag your jobs or projects onto the board, then drag people, machines, toolkits, subcontractors, light vehicles or trucks onto each job.\n3. Pair an operator with a machine by dropping one card onto the other.\n4. If a clash warning pops up because someone is on approved leave, pick another operator. If they are already on another job, either reassign them or split their day between the two jobs.\n5. Once the board is clean, click **Release** (or **Release all**) to send the SMS dispatch with the start time, Google Maps pin, supervisor's name and number, and site contact's number.\n\nRead more on [SMS dispatch](/features/scheduling/sms-dispatch) and the full [Scheduling hub](/features/scheduling).",
    },
  ],
  faqs: [
    {
      question: "What happens if an operator genuinely needs to work two jobs in one day?",
      answer: "When the double-booking warning pops up, CivDocs lets you split that person between the two jobs for the day rather than forcing you to choose only one.",
    },
    {
      question: "Does a worker get spammed with SMS messages while I am fixing clashes on the board?",
      answer: "No. Nothing is sent to the crew while you drag, drop and fix clashes. SMS notifications only go out when you click Release or Release all.",
    },
    {
      question: "How does Scheduling know someone is on leave?",
      answer: "Any leave approved under My Leave automatically blocks that employee out in Scheduling and raises a clash warning if you try to assign them.",
    },
    {
      question: "What else can we schedule alongside people?",
      answer: "You can drag and drop people, machines, toolkits, subcontractors, light vehicles and trucks onto jobs and projects, and drop an operator onto a machine card to pair them.",
    },
  ],
  cta: {
    h2: "Catch every double-booking before 6 am",
    body: "Start a free trial or book a walkthrough to test drag-and-drop Scheduling, clash warnings and SMS dispatch.",
  },
  relatedLinks: [
    {
      href: "/features/scheduling",
      title: "Scheduling hub",
      text: "Month, week and day dispatch board for civil and plant hire fleets.",
    },
    {
      href: "/features/scheduling/sms-dispatch",
      title: "SMS dispatch",
      text: "Send start times, Google Maps pins and supervisor contacts in one click.",
    },
    {
      href: "/features/timesheets-and-leave/leave-requests",
      title: "Leave requests",
      text: "Approved leave automatically blocks crew out in Scheduling.",
    },
    {
      href: "/plant-hire/dry-hire",
      title: "Dry hire scheduling",
      text: "Scheduling a machine or attachment onto a job adds dry hire revenue automatically.",
    },
    {
      href: "/civil-contractors/crew-scheduling-software",
      title: "Construction crew scheduling software",
      text: "Roster civil crews, operators, machines, trucks and subbies onto jobs.",
    },
  ],
  dateModified: "2026-12-26",
};

import type { ContentPageData } from '@/data/pages/types';

export const featuresEmployeesAndOnboarding: ContentPageData = {
  slug: "employees-and-onboarding",
  route: "/features/employees-and-onboarding",
  title: "Employee Onboarding Software for Construction: Employees and Tickets | CivDocs",
  description: "Keep every employee in CivDocs under Settings > Employees: invites by SMS or email, tickets and licences with expiry reminders, labour charge-out rates, and onboarding approved into CivDocs and Xero.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Employees and onboarding" },
  ],
  h1: "Employee onboarding software for construction crews",
  topAnswer: "CivDocs keeps every employee in one place under Settings > Employees. Invite them by SMS or email with their role, keep their tickets and licences with expiry reminders, and set labour charge-out rates for every pay type. Once the admin approves a new starter's onboarding, the employee is created in CivDocs and in Xero.",
  audience: "For office admins and owners at Australian civil contractors and plant hire companies who add staff, track tickets and onboard new starters.",
  proof: {
    text: "\"Out of everything we've tried, CivDocs is the best system out there.\"",
    attribution: "Cirsty, Bono's Excavations",
  },
  screenshot: {
    src: "/images/device/d-employees-list.webp",
    alt: "CivDocs Settings Employees list showing employees, roles and status",
    caption: "CivDocs Settings Employees list showing employees, roles and status",
    width: 1600,
    height: 1064,
    device: "desktop",
  },
  sections: [
    {
      id: "what-used-to-go-missing",
      h2: "What used to go missing",
      body: "Tickets and licences sat in a folder, or as photos on the boss's phone, and someone could turn up on site with an expired ticket. New starters came with a stack of paper forms, TFN declarations and super forms were chased for weeks, and the office retyped everything into Xero. CivDocs puts employees, their tickets and their onboarding in one place.",
    },
    {
      id: "every-employee-in-one-place",
      h2: "Every employee in one place",
      body: "Settings > Employees shows all current employees. Invite them by SMS or email to get the app, and pick their role: admin, supervisor or employee. Employees can be archived.\n\n| On each employee's page | What it's for |\n|---|---|\n| Tickets and licences | All their tickets and licences. Employees can add their own too |\n| Expiry reminders | Admins who are set up get reminded before a licence or ticket expires |\n| Labour charge-out rates | One rate for each type of pay, for example normal, overtime (time and a half, double time) and inclement weather |\n| Prestarts and forms | Every prestart and custom form they've completed |\n| Leave | Any upcoming leave requests |\n\nMore on [tickets and licences with expiry reminders](/features/employees-and-onboarding/tickets-and-licences).",
    },
    {
      id: "onboarding-new-starters",
      h2: "Onboarding new starters",
      body: "There's a default onboarding template, and you can create your own custom templates, with as many questions as you want. Add documents for them to read, and documents for them to sign, and request particular tickets for them to upload. It collects their tax file number, emergency contact and everything else needed to set up a new employee in Xero.\n\n**Part one** gets them into the app straight away, so they can do their prestart on site. **Part two** stays on their dashboard until they finish the rest of the company onboarding. Usually they do it at home that night, because they won't have their TFN and other details on site.\n\nEmployee onboarding works with Xero now. QuickBooks and MYOB are coming. More on [digital employee onboarding into Xero](/features/employees-and-onboarding/employee-onboarding).",
      screenshot: {
        src: "/images/device/m-onboarding-form.webp",
        alt: "CivDocs new starter onboarding on a phone with contact details and tickets",
        caption: "CivDocs new starter onboarding on a phone with contact details and tickets",
        width: 940,
        height: 2000,
        device: "phone",
      },
    },
    {
      id: "approving-onboarding",
      h2: "Approving onboarding",
      body: "When a new starter finishes, it goes back to the admin automatically. The admin approves it, or sends it back with a note of what to change. Once approved, the employee is created in CivDocs and in Xero.\n\n1. Send the onboarding to the new employee.\n2. They complete part one and get straight into the app.\n3. They finish part two from their dashboard when they can.\n4. Review it when it comes back. Approve it, or send it back with a note.\n5. Once approved, they're created in CivDocs and Xero.",
    },
    {
      id: "employees-across-payroll-leave-and-scheduling",
      h2: "Employees across payroll, leave and scheduling",
      body: "Employees are mapped to payroll employees in payroll setup, and each person gets paid from the pay rate picked there, including overtime. See [payroll](/features/payroll) and [overtime rules](/features/payroll/overtime-rules).\n\nLeave requests show on each employee's page. Approved leave shows on their timesheet and blocks them from being scheduled, see [timesheets and leave](/features/timesheets-and-leave) and [scheduling](/features/scheduling). Prestarts and custom forms are covered in [forms and safety](/features/forms-and-safety).",
    },
  ],
  faqs: [
    {
      question: "How do we add an employee in CivDocs?",
      answer: "Go to Settings > Employees and invite the employee by SMS or email. Pick their role: admin, supervisor or employee.",
    },
    {
      question: "What roles can an employee have?",
      answer: "Admin, supervisor or employee.",
    },
    {
      question: "Does CivDocs remind us before a ticket expires?",
      answer: "Yes. Admins who are set up get reminded before a licence or ticket expires.",
    },
    {
      question: "Can new starters set up their own onboarding?",
      answer: "New starters complete the onboarding you send them. Part one gets them into the app straight away so they can do their prestart, and part two stays on their dashboard until they finish the rest.",
    },
    {
      question: "Is a new employee created in Xero after onboarding?",
      answer: "Yes. Once the admin approves the onboarding, the employee is created in CivDocs and in Xero. Employee onboarding works with Xero now, and QuickBooks and MYOB are coming.",
    },
    {
      question: "Can we set different labour charge-out rates for overtime?",
      answer: "Yes. Each employee's page holds labour charge-out rates, one for each type of pay, for example normal, overtime (time and a half, double time) and inclement weather.",
    },
  ],
  cta: {
    h2: "Get new starters on site and their paperwork sorted",
    body: "Start a 14 day free trial and onboard your first employee. Or book a call and we'll set up your onboarding template with you.",
  },
  relatedLinks: [
    {
      href: "/features/employees-and-onboarding/tickets-and-licences",
      title: "Tickets and licences",
      text: "Keep every employee's tickets and licences on their page, with expiry reminders for admins.",
    },
    {
      href: "/features/employees-and-onboarding/employee-onboarding",
      title: "Digital employee onboarding into Xero",
      text: "Two-part onboarding that gets new starters into the app, then creates the approved employee in CivDocs and Xero.",
    },
    {
      href: "/best/construction-licence-and-ticket-tracking-software-australia",
      title: "Best construction licence and ticket tracking software Australia",
      text: "Compare construction licence and ticket tracking software in Australia.",
    },
  ],
  dateModified: "2026-12-24",
};

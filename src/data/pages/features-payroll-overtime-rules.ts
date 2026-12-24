import type { ContentPageData } from '@/data/pages/types';

export const featuresPayrollOvertimeRules: ContentPageData = {
  slug: "overtime-rules",
  route: "/features/payroll/overtime-rules",
  title: "Overtime Rules for Construction Payroll, Daily or Weekly | CivDocs",
  description: "Set overtime rules in CivDocs with sliders for time and a half and double time, daily or weekly. Signed-off site hours go to Xero, MYOB or QuickBooks payroll as a draft timesheet.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Payroll", href: "/features/payroll" },
    { name: "Overtime rules" },
  ],
  h1: "Overtime rules for construction payroll, set your way",
  topAnswer: "CivDocs lets you set overtime rules the way your company pays overtime, daily or weekly, with sliders for time and a half and double time. For example, daily normal time to 8 hours, time and a half from 8 to 10 and double time after 10, or weekly time and a half over 38 hours and double time over 40.",
  audience: "For payroll and office staff at Australian plant hire companies and civil contractors who work out overtime from site hours.",
  proof: {
    text: "\"CivDocs saves us around 30 hours of admin every week, I can spend that time on site instead of stuck behind a desk.\"",
    attribution: "Ryan, Campbell Earthmoving",
  },
  screenshot: {
    src: "/images/pages/features-payroll.webp",
    alt: "CivDocs weekly timesheet for Darcy Wood showing 41.5 hours, hours by project, day by day entries and a Sync to Xero button",
    caption: "A weekly CivDocs timesheet with site hours ready to check before payroll.",
    width: 1440,
    height: 804,
  },
  sections: [
    {
      id: "overtime-worked-out-from-site-hours",
      h2: "Overtime worked out from site hours",
      body: "Before, the office collected paper timesheets and docket books and worked out overtime by hand. In CivDocs, the hours come from the plant hire logbook or civil contractor timesheets, and once a supervisor or admin signs off, they push into Xero, MYOB or QuickBooks payroll and land as a draft timesheet for the office to check.\n\nSee [payroll sync from site hours](/features/payroll) for the full payroll flow, and [supervisor sign-off](/features/logbook/supervisor-sign-off) for how sign-off works on the logbook.",
    },
    {
      id: "setting-up-overtime-rules",
      h2: "Setting up overtime rules",
      body: "In payroll setup, under **How your company pays overtime**, there are sliders for time and a half and double time.\n\n| Rule | Example setup |\n|---|---|\n| Daily | Normal time to 8 hours, time and a half from 8 to 10 hours, double time after 10 |\n| Weekly | Anything over 38 hours is time and a half up to 40, then anything over 40 is double time |\n\nThese are examples. Set it up however your company works.\n\n**Pay rates.** Pick from the dropdown what each person gets paid, including overtime, and it's saved. **Employee mapping.** Once connected you see your full list of payroll employees, and you map each CivDocs employee to their payroll employee, for example their Xero employee.",
    },
    {
      id: "other-rates-alongside-overtime",
      h2: "Other rates alongside overtime",
      body: "Every rate is covered: overtime, public holidays, leave, RDOs, inclement weather, night shift and more. You can make your own custom rates in CivDocs.\n\nCrew can also claim allowances with their hours. See [allowances, travel kilometres and yard fuel](/features/payroll/allowances).",
    },
    {
      id: "overtime-on-labour-charge-out",
      h2: "Overtime on labour charge-out",
      body: "Payroll rates are what you pay. Charge-out is what you bill. Each employee's page under Settings > Employees holds their labour charge-out rates, one for each type of pay, for example normal, overtime (time and a half, double time) and inclement weather. See [employees and onboarding](/features/employees-and-onboarding).",
    },
    {
      id: "where-the-signed-off-hours-go",
      h2: "Where the signed-off hours go",
      body: "Signed-off hours land in payroll as a draft timesheet. CivDocs writes once. If the admin changes the timesheet in Xero after that, Xero's version stays.\n\nMore on each payroll connection: [site hours into Xero payroll](/integrations/xero/payroll), [site hours into MYOB payroll](/integrations/myob/payroll) and [site hours into QuickBooks payroll](/integrations/quickbooks/payroll).",
      screenshot: {
        src: "/images/pages/integrations-xero.webp",
        alt: "CivDocs Xero Account Mappings screen mapping Labour, Machine Hire, Machine Attachments, Allowances and progress claims to Xero accounts",
        caption: "Xero account mappings, with Payroll available on the same integrations screen.",
        width: 1440,
        height: 804,
      },
    },
  ],
  faqs: [
    {
      question: "Can we set up our own overtime rules in CivDocs?",
      answer: "Yes. There are sliders for time and a half and double time, set daily or weekly, and you set it up however your company works.",
    },
    {
      question: "Can overtime be worked out daily or weekly?",
      answer: "Yes. For example, daily normal time to 8 hours, time and a half from 8 to 10 hours and double time after 10, or weekly anything over 38 hours as time and a half up to 40, then anything over 40 as double time.",
    },
    {
      question: "Can each person have their own overtime pay rate?",
      answer: "Yes. In payroll setup, pick from the dropdown what each person gets paid, including overtime, and it's saved.",
    },
    {
      question: "Are public holidays, RDOs and night shift covered?",
      answer: "Yes. Every rate is covered, including overtime, public holidays, leave, RDOs, inclement weather and night shift, and you can make your own custom rates in CivDocs.",
    },
    {
      question: "When do overtime hours go to payroll?",
      answer: "Once the supervisor or admin signs off. The hours push into Xero, MYOB or QuickBooks payroll and land as a draft timesheet for the office to check.",
    },
    {
      question: "Can we charge overtime to clients at a different rate?",
      answer: "Yes. Each employee's page under Settings > Employees holds labour charge-out rates for each type of pay, for example normal, overtime (time and a half, double time) and inclement weather.",
    },
  ],
  cta: {
    h2: "Set overtime your way, then let the hours go through",
    body: "Start a 14 day free trial and set up your overtime rules. Or book a call and we'll set them up with you the way your company pays overtime.",
  },
  dateModified: "2026-12-24",
};

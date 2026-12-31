import type { ContentPageData } from '@/data/pages/types';

export const industriesTrucksAndHaulageTruckEarnings: ContentPageData = {
  slug: "truck-earnings",
  route: "/industries/trucks-and-haulage/truck-earnings",
  title: "Truck Profitability Tracking: Earnings & Upkeep | CivDocs",
  description: "Know what each tipper or haulage truck actually earns and costs. Pull logged revenue, maintenance, repayments and fuel burn into one view for owned or hired-in trucks.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Industries" },
    { name: "Trucks & Haulage", href: "/industries/trucks-and-haulage" },
    { name: "Truck Earnings" },
  ],
  h1: "Truck profitability tracking: what each truck earns and costs",
  topAnswer: "CivDocs tracks every truck's earnings and upkeep in one place under Plant > Trucks. Pick any time frame to see what a truck earned from logged work, minus its servicing and maintenance costs, finance repayments and estimated fuel burn, so you know exactly which trucks make money and which ones are costing you.",
  audience: "For tipper owners, haulage managers and civil fleet operators who want real profit per truck without waiting for a yearly accountant spreadsheet.",
  proof: {
    text: "Every truck's revenue, service costs, finance repayments and fuel burn sit in one Earnings and upkeep tab, for both owned and hired-in trucks.",
  },
  screenshot: {
    src: "/images/device/d-truck-earnings.webp",
    alt: "CivDocs Earnings and upkeep for a truck showing revenue, servicing, repayments and net profit",
    caption: "CivDocs Earnings and upkeep for a truck showing revenue, servicing, repayments and net profit",
    width: 1600,
    height: 1064,
    device: "desktop",
  },
  sections: [
    {
      id: "gut-feel-profit",
      h2: "Stop running trucks on gut feel until the finance payments hurt",
      body: "Too many fleet owners only find out a truck had a bad quarter when the accountant hands back a spreadsheet once a year, or when repair bills and repayments start eating cash flow.\n\nIn CivDocs, the Trucks tab works the same way as the Machines tab: details, rates, documents, service and maintenance history, and Earnings and upkeep all live on the truck's own page.",
    },
    {
      id: "what-goes-into-truck-profit",
      h2: "What goes into each truck's Earnings and upkeep",
      body: "Open any truck under **Plant > Trucks** and select **Earnings and upkeep** for any date range.\n\n| Line item | Where the number comes from |\n|---|---|\n| Truck revenue | Pulled automatically from the hours and work logged against that truck in CivDocs |\n| Service and maintenance costs | Taken off automatically from the truck's logged service and maintenance history |\n| Finance repayments | Enter the repayment figure if the truck is financed, or leave it blank if you own it outright |\n| Fuel burn rate | Set a litres-per-hour burn rate (for example, 10 litres an hour over 100 hours shows 1,000 litres) for a rough fuel cost and to drive client fuel levies |\n| Owned or hired-in trucks | Add trucks you own or trucks you hire in from another operator with what you pay for them |",
      screenshot: {
        src: "/images/pages/features-plant-and-equipment-detail.webp",
        alt: "CivDocs Plant detail view showing rates, service history and documents on a single asset",
        caption: "Keep each truck's rates, rego, service history and documents on its own page.",
        width: 1440,
        height: 804,
      },
    },
    {
      id: "multiple-rates-and-reminders",
      h2: "Up to 6 rates per truck and service reminders that don't slip",
      body: "Each truck can hold up to 6 charge-out rates, such as normal time, overtime (time and a half and double time), inclement weather and night shift, plus client-specific overrides when you bill different clients different rates.\n\nService history, prestart history, faults and service reminders sit on the same page, so rego and scheduled services don't slip while the truck is busy on a project. See [service history](/features/plant-and-equipment/service-history) and [maintenance](/features/plant-and-equipment/maintenance) for how planned services and breakdown repairs are recorded. For the broader plant fleet view, see [Plant and Equipment](/features/plant-and-equipment) and [Machine profitability](/features/plant-and-equipment/machine-profitability).",
    },
    {
      id: "how-to-check-truck-profit",
      h2: "How to see what a truck is making",
      body: "1. Go to **Plant > Trucks** and open the truck.\n2. Open **Earnings and upkeep**.\n3. Pick the time frame you want to check.\n4. Make sure repayments, fuel burn rate and service costs are filled in so the profit or loss figure reflects real running costs.",
    },
  ],
  faqs: [
    {
      question: "Can I track profit on trucks I hire in from another operator?",
      answer: "Yes. You can add hired-in trucks with what you pay for them alongside your own fleet, so Earnings and upkeep shows whether hired-in gear is making or losing money.",
    },
    {
      question: "What if I own a truck outright with no repayments?",
      answer: "Leave the repayments field off. CivDocs will still calculate earnings against your logged maintenance, servicing and fuel burn rate.",
    },
    {
      question: "How does the fuel burn rate help with client billing?",
      answer: "Setting a truck or machine's fuel burn rate gives you a rough fuel cost in Earnings and upkeep and also drives fuel levy variance calculations on clients who are billed against a budgeted fuel rate.",
    },
    {
      question: "Does the Trucks tab track rego and service history too?",
      answer: "Yes. Each truck page stores its details, documents, prestart history, faults, service reminders and maintenance history alongside Earnings and upkeep.",
    },
  ],
  cta: {
    h2: "See which trucks are making money every month",
    body: "Start a free trial or book a walkthrough to load your trucks into Plant > Trucks and see Earnings and upkeep in action.",
  },
  relatedLinks: [
    {
      href: "/industries/trucks-and-haulage",
      title: "Trucks and haulage hub",
      text: "Overview of CivDocs for tipper, haulage and plant fleets.",
    },
    {
      href: "/features/plant-and-equipment",
      title: "Plant and equipment",
      text: "Manage machines, trucks, trailers, attachments and light vehicles.",
    },
    {
      href: "/features/plant-and-equipment/trucks-and-trailers",
      title: "Trucks and trailers",
      text: "How company trucks, dog trailers and quarry trucks are organised.",
    },
    {
      href: "/features/plant-and-equipment/machine-profitability",
      title: "Machine profitability",
      text: "Full Earnings and upkeep breakdown across your plant fleet.",
    },
  ],
  dateModified: '2026-12-26',
};

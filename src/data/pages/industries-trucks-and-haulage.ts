import type { ContentPageData } from '@/data/pages/types';

export const industriesTrucksAndHaulage: ContentPageData = {
  slug: "trucks-and-haulage",
  route: "/industries/trucks-and-haulage",
  title: "Tipper Truck & Haulage Business Software Australia | CivDocs",
  description: "Run tippers, truck and dog combos, floats and civil plant in one app. Count loads by number plate, track truck profit, charge float shifts and invoice straight to Xero, MYOB or QuickBooks.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Industries" },
    { name: "Trucks & Haulage" },
  ],
  h1: "Tipper truck and haulage business software for fleets that run plant too",
  topAnswer: "CivDocs gives tipper, haulage and plant fleets one place to count loads by number plate, track what each truck earns and costs, charge float shifts properly and push clean invoices into Xero, MYOB or QuickBooks. Drivers tap loads on their phone with time-stamped docket photos, while the office stops chasing paper books and missed floats.",
  audience: "For Australian tipper operators, truck and dog fleets, float haulage businesses and civil contractors running trucks alongside earthmoving gear.",
  proof: {
    text: "Every truck's loads, rego, service history, float shifts and monthly profit sit in one app, with PDF and CSV exports ready at the end of the day.",
  },
  screenshot: {
    src: "/images/pages/wave2-quarry-trucks.webp",
    alt: "CivDocs Trucks tab showing company trucks, trailers and customer quarry trucks saved by registration",
    caption: "Company trucks, dog trailers and quarry trucks kept in one Plant > Trucks register.",
    width: 1440,
    height: 804,
  },
  sections: [
    {
      id: "paper-books-and-missed-floats",
      h2: "Paper load books, missed floats and trucks with unknown profit",
      body: "Most haulage and tipper businesses lose money in the same three places:\n\n- **Load books left in the cab:** Drivers count loads by hand in a notebook. Loads get missed, numbers get forgotten and the office spends Friday afternoon trying to add up dockets that don't match.\n- **Missed float shifts:** A machine moves from one job to another and nobody logs the float. Thirty days later the float invoice arrives or the client disputes it because there is no docket.\n- **No clear profit per truck:** Rego and services slip, maintenance costs sit in a separate spreadsheet and you don't know which trucks are carrying the fleet until finance payments start hurting.",
    },
    {
      id: "what-haulage-fleets-get",
      h2: "What a tipper and haulage business gets with CivDocs",
      body: "CivDocs covers both the haulage side and the civil plant side in one account, so you don't need separate apps for your tippers and your excavators.\n\n| Area | What it does | More detail |\n|---|---|---|\n| Load tracking | Count loads by number plate in tonnes or cubic metres, attach time-stamped docket photos and export PDF or CSV at knock-off | [Truck load tracking by number plate](/industries/trucks-and-haulage/load-tracking) |\n| Truck earnings | Track every truck's revenue, service and maintenance costs, repayments and fuel burn in one view | [What each truck earns and costs](/industries/trucks-and-haulage/truck-earnings) |\n| Float shifts | Price floats with flat rates, distance thresholds and waiting time using Google Maps job-pin distances, and catch missed floats automatically | [Float shifts charged properly](/industries/trucks-and-haulage/float-shifts) |\n| Fleet register | Store company trucks with cubic metre capacities, dog trailers and customer quarry trucks by rego | [Trucks, trailers and quarry trucks](/features/plant-and-equipment/trucks-and-trailers) |\n| Prestarts and faults | Daily truck prestarts with fault alerts sent straight to the mechanic and shown on the dashboard until fixed | [Prestarts and fault reporting](/features/prestarts) |\n| Day dockets and invoicing | Pull loads, machine hours and float shifts into the master day docket and push draft invoices into Xero, MYOB or QuickBooks | [Day dockets and invoicing](/features/invoicing) |",
      screenshot: {
        src: "/images/device/d-trucks-list.webp",
        alt: "CivDocs Plant Trucks register showing company trucks, trailers and customer quarry trucks",
        caption: "CivDocs Plant Trucks register showing company trucks, trailers and customer quarry trucks",
        width: 1600,
        height: 1064,
        device: "desktop",
      },
    },
    {
      id: "who-it-suits",
      h2: "Who it suits (and when another tool fits better)",
      body: "CivDocs is built for Australian tipper and haulage operators who work on civil sites, quarries, bulk earthworks and plant hire jobs, especially fleets that run trucks alongside excavators, graders, loaders or floats.\n\nIf you run a general freight or linehaul transport company doing palletised interstate deliveries with no civil or plant work, a pure freight transport system will suit you better. If you want to see how CivDocs stacks up against transport-only software, read [CivDocs vs MyTrucking](/compare/civdocs-vs-mytrucking).",
    },
    {
      id: "from-site-to-invoice",
      h2: "How loads and floats turn into invoices without double entry",
      body: "1. **Set up your trucks and capacities:** Add each truck or truck and dog combo under Plant > Trucks with its cubic metre capacity, rates, rego and service schedule.\n2. **Track loads and floats on site:** The truck captain or drivers tap Add load on each number plate, attach a docket photo if needed, and log float shifts from the dashboard or when CivDocs flags that a machine moved jobs.\n3. **Export or invoice:** Export a time-stamped PDF or CSV grouped by number plate at the end of the day, and pull the job's charges and float receipts straight into your master day docket for invoicing in [Xero](/integrations/xero), [MYOB](/integrations/myob) or [QuickBooks](/integrations/quickbooks).",
    },
  ],
  faqs: [
    {
      question: "Can CivDocs handle both tipper trucks and earthmoving machines in one account?",
      answer: "Yes. Trucks, dog trailers, combos, excavators, graders, attachments, light vehicles and float fees all live under the Plant menu in the same CivDocs account.",
    },
    {
      question: "Can truck drivers and the truck captain both log loads?",
      answer: "Yes. Either the truck captain running the trucks on site or the drivers themselves can add number plates and tap Add load for each load carted.",
    },
    {
      question: "How does CivDocs calculate load charges for cut and fill jobs?",
      answer: "You set each truck's capacity in cubic metres and pick the cubic-metre-to-tonne conversion for each material on site. Every load is calculated from that capacity and the job's rate, then added to the job under materials and charges ready for the master day docket.",
    },
    {
      question: "Does CivDocs work for quarry haulage too?",
      answer: "Yes. Under Plant > Trucks you can save customers' quarry trucks separately by rego so they are quick to pick on quarry dockets, while keeping your own fleet separate for earnings and maintenance.",
    },
  ],
  cta: {
    h2: "See CivDocs running for your trucks and plant",
    body: "Start a free trial or book a quick walkthrough and we will show you load tracking, truck earnings and float shifts using your own fleet setup.",
  },
  relatedLinks: [
    {
      href: "/industries/trucks-and-haulage/load-tracking",
      title: "Truck load tracking",
      text: "Count loads by number plate with time-stamped dockets and PDF/CSV exports.",
    },
    {
      href: "/industries/trucks-and-haulage/truck-earnings",
      title: "Truck earnings and profit",
      text: "See what each truck earns after maintenance, repayments and fuel.",
    },
    {
      href: "/industries/trucks-and-haulage/float-shifts",
      title: "Float shifts",
      text: "Price floats by flat rate, distance and waiting time and catch missed moves.",
    },
    {
      href: "/compare/civdocs-vs-mytrucking",
      title: "CivDocs vs MyTrucking",
      text: "Side-by-side comparison for haulage operators who also run civil plant.",
    },
  ],
  dateModified: '2026-12-26',
};

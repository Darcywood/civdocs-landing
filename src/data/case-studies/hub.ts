import type { CaseStudyHubGroup } from '@/data/case-studies/types';

export const CASE_STUDIES_HUB_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': 'https://www.civdocs.com.au/case-studies#webpage',
      url: 'https://www.civdocs.com.au/case-studies',
      name: 'CivDocs Case Studies: Civil and Plant Hire Customers',
      description:
        'Real CivDocs customers across Australia, from grader hire to earthworks and traffic services, and how they run dockets, prestarts, invoicing and payroll.',
      inLanguage: 'en-AU',
      isPartOf: { '@type': 'WebSite', name: 'CivDocs', url: 'https://www.civdocs.com.au' },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Glade Civil', url: 'https://www.civdocs.com.au/case-studies/glade-civil' },
          { '@type': 'ListItem', position: 2, name: 'HLM Earthworks', url: 'https://www.civdocs.com.au/case-studies/hlm-earthworks' },
          { '@type': 'ListItem', position: 3, name: 'Jovex Group', url: 'https://www.civdocs.com.au/case-studies/jovex-group' },
          { '@type': 'ListItem', position: 4, name: 'Elev8 Earthworks', url: 'https://www.civdocs.com.au/case-studies/elev8-earthworks' },
          {
            '@type': 'ListItem',
            position: 5,
            name: "Bono's Excavations and Tableland Traffic Services",
            url: 'https://www.civdocs.com.au/case-studies/bonos-excavations',
          },
          { '@type': 'ListItem', position: 6, name: 'Campbell Earthmoving', url: 'https://www.civdocs.com.au/case-studies/campbell-earthmoving' },
          {
            '@type': 'ListItem',
            position: 7,
            name: 'RMF Concreting & Earthworks',
            url: 'https://www.civdocs.com.au/case-studies/rmf-concreting-earthworks',
          },
          { '@type': 'ListItem', position: 8, name: 'Fogarty Earthmoving', url: 'https://www.civdocs.com.au/case-studies/fogarty-earthmoving' },
          { '@type': 'ListItem', position: 9, name: 'JAL Civil Earthworks', url: 'https://www.civdocs.com.au/case-studies/jal-civil-earthworks' },
          {
            '@type': 'ListItem',
            position: 10,
            name: 'ML Excavations & ML Civil Group',
            url: 'https://www.civdocs.com.au/case-studies/ml-excavations',
          },
          { '@type': 'ListItem', position: 11, name: 'Mango Earthmoving', url: 'https://www.civdocs.com.au/case-studies/mango-earthmoving' },
          {
            '@type': 'ListItem',
            position: 12,
            name: 'Freeman Group Mining & Civil',
            url: 'https://www.civdocs.com.au/case-studies/freeman-group-mining-civil',
          },
          { '@type': 'ListItem', position: 13, name: 'Dirt Tech NT', url: 'https://www.civdocs.com.au/case-studies/dirt-tech-nt' },
          { '@type': 'ListItem', position: 14, name: 'Lawlex', url: 'https://www.civdocs.com.au/case-studies/lawlex' },
          { '@type': 'ListItem', position: 15, name: 'Castle Equipment', url: 'https://www.civdocs.com.au/case-studies/castle-equipment' },
          { '@type': 'ListItem', position: 16, name: 'Bellcon Projects', url: 'https://www.civdocs.com.au/case-studies/bellcon-projects' },
          { '@type': 'ListItem', position: 17, name: 'HRV Earthmoving', url: 'https://www.civdocs.com.au/case-studies/hrv-earthmoving' },
          { '@type': 'ListItem', position: 18, name: 'Barcon Earthworks', url: 'https://www.civdocs.com.au/case-studies/barcon-earthworks' },
          { '@type': 'ListItem', position: 19, name: 'BG Piling Co Pty Ltd', url: 'https://www.civdocs.com.au/case-studies/bg-piling-co' },
          { '@type': 'ListItem', position: 20, name: 'MSC Plant Hire', url: 'https://www.civdocs.com.au/case-studies/msc-plant-hire' },
          { '@type': 'ListItem', position: 21, name: 'Cave Earthworks', url: 'https://www.civdocs.com.au/case-studies/cave-earthworks' },
          { '@type': 'ListItem', position: 22, name: 'Maxx Civil', url: 'https://www.civdocs.com.au/case-studies/maxx-civil' },
          { '@type': 'ListItem', position: 23, name: 'BGH & Civil Pty Ltd', url: 'https://www.civdocs.com.au/case-studies/bgh-civil' },
          {
            '@type': 'ListItem',
            position: 24,
            name: 'Shine Excavations Pty Ltd',
            url: 'https://www.civdocs.com.au/case-studies/shine-excavations',
          },
          {
            '@type': 'ListItem',
            position: 25,
            name: 'DMR One Plant Hire Pty Ltd',
            url: 'https://www.civdocs.com.au/case-studies/dmr-one-plant-hire',
          },
          {
            '@type': 'ListItem',
            position: 26,
            name: 'JMC Construction & Developments',
            url: 'https://www.civdocs.com.au/case-studies/jmc-construction-developments',
          },
          { '@type': 'ListItem', position: 27, name: 'Tex Fox Landscapes', url: 'https://www.civdocs.com.au/case-studies/tex-fox-landscapes' },
          { '@type': 'ListItem', position: 28, name: 'EGH Grader Hire', url: 'https://www.civdocs.com.au/case-studies/egh-grader-hire' },
          {
            '@type': 'ListItem',
            position: 29,
            name: 'Litcon Earthworks Pty Ltd',
            url: 'https://www.civdocs.com.au/case-studies/litcon-earthworks',
          },
        ],
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.civdocs.com.au' },
        { '@type': 'ListItem', position: 2, name: 'Case studies', item: 'https://www.civdocs.com.au/case-studies' },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Are these real CivDocs customers?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: "Yes. Every company on this page is a CivDocs customer, and every quote is one they gave and that already appears on civdocs.com.au, apart from Jackson's G2 review, which is linked from the Elev8 Earthworks case study.",
          },
        },
        {
          '@type': 'Question',
          name: 'What did these businesses use before CivDocs?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: "Most used paper docket books, paper logbooks or Excel spreadsheets. Jovex Group and RMF Concreting & Earthworks had no formal system before CivDocs. Bono's Excavations had tried other systems, but the office staff and the crew on the ground didn't want to use them.",
          },
        },
        {
          '@type': 'Question',
          name: 'How much admin time can CivDocs save?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'It depends on the business. Ryan at Campbell Earthmoving says payroll and invoicing cut their admin from around 30 hours a week to 2 hours. Harry at HLM Earthworks says end-of-month invoicing takes 20 minutes, not half a day.',
          },
        },
        {
          '@type': 'Question',
          name: 'Does CivDocs work for both plant hire and civil contractors?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. CivDocs has a plant hire view for hourly hire work and day dockets, and a civil contractor view for projects, job costs and progress claims. Fogarty Earthmoving uses progress claims and scope tracking on its internal jobs.',
          },
        },
        {
          '@type': 'Question',
          name: 'How much does CivDocs cost?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Pricing is custom for each business, based on its size, crew, fleet and the modules it needs. Book a call or start a free trial to talk it through.',
          },
        },
      ],
    },
  ],
};

export const caseStudiesHubGroups: CaseStudyHubGroup[] = [
  {
    heading: 'Plant hire and grader hire',
    cards: [
      {
        href: '/case-studies/glade-civil',
        company: 'Glade Civil',
        image: {
          src: '/images/case-studies/glade-civil/grader-uts-roadbase.jpg',
          alt: 'Glade Civil branded CAT grader with UTS mast trimming road base',
          width: 1320,
          height: 1285,
        },
        label: 'Tier 1 wet hire grader specialist, Victoria',
        since: 'March 2026',
        facts: 'Roughly 20 users, 15 machines',
        summary:
          'Moved off DocketBook to track machine profitability, servicing and maintenance, with float fees flagged to the operator when a machine moves site.',
        quote: 'Perfect for tracking UTS/GPS and float movements.',
        attribution: 'Reece, Glade Civil',
      },
      {
        href: '/case-studies/elev8-earthworks',
        company: 'Elev8 Earthworks',
        image: {
          src: '/images/case-studies/elev8-earthworks/grader-warehouse-branded.jpg',
          alt: 'Elev8 Earthworks branded CAT grader inside a large industrial warehouse build',
          width: 1320,
          height: 1330,
        },
        label: 'Final trim grader hire',
        since: 'May 2026',
        facts: 'a grader and a posi track, 8 machines in CivDocs',
        summary:
          'Moved off paper docket books, so nothing has to be typed into Xero by hand and statements stop going missing.',
        quote: 'My bookkeeper loves it.',
        attribution: 'Jacko, Elev8 Earthworks',
        badge: '5-star review on G2',
      },
      {
        href: '/case-studies/jovex-group',
        company: 'Jovex Group',
        image: {
          src: '/logos-testomonials/10.png',
          alt: 'Jovex Group logo',
          width: 1500,
          height: 1000,
          kind: 'logo',
        },
        label: 'Plant hire',
        facts: 'Roughly 10 users, 8 machines',
        summary:
          'Started on CivDocs with no system before it, and uses truck load tracking, prestarts, logbooks, invoicing, and materials and charges.',
        quote: 'I can actually see how many loads my trucks are doing, and invoicing off it is straightforward now.',
        attribution: 'Nikola, Jovex Group',
      },
      {
        href: '/case-studies/campbell-earthmoving',
        company: 'Campbell Earthmoving',
        image: {
          src: '/homepage_logos/6.png',
          alt: 'Campbell Earthmoving logo',
          width: 1563,
          height: 1563,
          kind: 'logo',
        },
        label: 'Plant hire and earthmoving',
        since: 'May 2026',
        facts: 'Roughly 5 users, 6 machines',
        summary:
          'Moved off Excel spreadsheets and paper dockets. Payroll and invoicing brought admin down from around 30 hours a week to 2.',
        quote:
          'CivDocs saves us around 30 hours of admin every week, I can spend that time on site instead of stuck behind a desk.',
        attribution: 'Ryan, Campbell Earthmoving',
      },
      {
        href: '/case-studies/fogarty-earthmoving',
        company: 'Fogarty Earthmoving',
        image: {
          src: '/homepage_logos/5.png',
          alt: 'Fogarty Earthmoving logo',
          width: 1563,
          height: 1563,
          kind: 'logo',
        },
        label: 'Plant hire and earthmoving',
        since: 'March 2026',
        summary:
          'Moved off a paper docket book and stopped missing attachments and float fees. Uses progress claims, truck tracking dockets and scope tracking on internal jobs.',
        quote:
          "Makes it easy to keep track of where I've been working, and makes sure I never forget to invoice hours or attachments.",
        attribution: 'Morgan, Fogarty Earthmoving',
      },
      {
        href: '/case-studies/hrv-earthmoving',
        company: 'HRV Earthmoving',
        image: {
          src: '/images/case-studies/hrv-earthmoving/hrv-earthmoving-photo-1-cat-d6r-dozer-hrv-branded.jpg',
          alt: 'HRV-branded CAT D6R XL dozer side-on beside a green paddock',
          width: 1600,
          height: 774,
        },
        label: 'Plant hire: final trim graders and dozers, Boisdale VIC',
        facts: 'Roughly 15 users, 17 machines',
        summary:
          'Stopped paying an employee to drive around collecting paper dockets. Jobs are set up in 20 seconds, with per-client rates, QuickBooks and the logbook overview, saving around 30 hours a week.',
      },
      {
        href: '/case-studies/freeman-group-mining-civil',
        company: 'Freeman Group Mining & Civil',
        image: {
          src: '/images/case-studies/freeman-group-mining-civil/fgmc-photo-1-branded-cat-excavator-fg12.jpg',
          alt: 'Rear of a yellow CAT excavator marked FG12 with the Freeman Group Mining and Civil logo on the counterweight',
          width: 1333,
          height: 2000,
        },
        label: 'Earthmoving, civil construction and wet plant hire, SEQ and Northern NSW',
        facts: 'Roughly 10 users, 8 machines',
        summary:
          'Moved off paper dockets that were taking ages to write up, to fast digital day dockets, prestarts, logbooks and timesheets, with supervisors signing off by SMS.',
      },
      {
        href: '/case-studies/ml-excavations',
        company: 'ML Excavations & ML Civil Group',
        image: {
          src: '/images/case-studies/ml-excavations/ml-photo-1-branded-truck-fleet-lineup.jpg',
          alt: 'Line-up of white ML Excavations trucks on a dirt site, with ML Excavations branding on the tipper at the right',
          width: 1854,
          height: 1080,
        },
        label: 'Excavation and civil work, Lysterfield VIC',
        since: 'May 2026',
        facts: 'Roughly 40 users across ML Excavations and ML Civil Group',
        summary:
          'Moved off paper dockets. The logbook overview makes fleet tracking easy, everything syncs through to Xero, and internal jobs run on the civil contractor side.',
      },
      {
        href: '/case-studies/dirt-tech-nt',
        company: 'Dirt Tech NT',
        image: {
          src: '/images/case-studies/dirt-tech-nt/dirt-tech-nt-photo-2-cat-d6-gps-nt-ridge.jpg',
          alt: 'Dirt Tech NT branded CAT D6 dozer with a GPS mast on a rocky Northern Territory ridge',
          width: 1260,
          height: 1716,
        },
        label: 'Plant hire: dozer and earthmoving fleet, Northern Territory',
        facts: 'Roughly 15 users, 12 machines',
        summary:
          'Moved off unorganised paper dockets to digital day dockets that keep dozer machine hours and operator labour hours separate for wet hire billing.',
      },
      {
        href: '/case-studies/lawlex',
        company: 'Lawlex',
        image: {
          src: '/images/case-studies/lawlex/lawlex-photo-3-rail-corridor-grader-trimble-gps.jpg',
          alt: 'View from the cab of a Trimble Earthworks GPS display, with a grader working a rail corridor ahead',
          width: 1268,
          height: 1625,
        },
        label: 'Plant hire: civil and rail corridor works',
        facts: 'Roughly 5 users, 17 machines',
        summary:
          'Moved off paper docket books. Employment Hero is linked with the logbook for payroll, and machines are linked to QuickBooks products and services for invoicing.',
      },
      {
        href: '/case-studies/castle-equipment',
        company: 'Castle Equipment',
        image: {
          src: '/images/case-studies/castle-equipment/castle-equipment-photo-1.jpg',
          alt: 'Yellow CAT wheel loader CWL06 parked outside the Castle Equipment shed',
          width: 2432,
          height: 1249,
        },
        label: 'Plant hire and quarry operations, WA',
        facts: 'Roughly 25 users, 24 machines',
        summary:
          'Moved off paper dockets and scattered sources to the quarry section, logbook and logbook overview, with all operator and machine hours in one place with clear proof.',
      },
      {
        href: '/case-studies/barcon-earthworks',
        company: 'Barcon Earthworks',
        image: {
          src: '/images/case-studies/barcon-earthworks/barcon-earthworks-photo-3-kobelco-sk135sr-excavator-gps.jpg',
          alt: 'Kobelco SK135SR excavator with purple buckets and GPS',
          width: 1320,
          height: 975,
        },
        label: 'Plant hire',
        facts: 'Roughly 5 users, 3 machines',
        summary:
          'Moved off paper docket books, with accurate hour tracking, faster invoicing and payroll syncing straight through.',
      },
      {
        href: '/case-studies/msc-plant-hire',
        company: 'MSC Plant Hire',
        image: {
          src: '/images/case-studies/msc-plant-hire/msc-plant-hire-photo-1-cat-140m-grader-223-rail-corridor.jpg',
          alt: 'CAT 140M grader, fleet number 223, grading beside a rail corridor',
          width: 1280,
          height: 720,
        },
        label: 'Plant hire: council grading, Mirani QLD',
        facts: 'Roughly 10 users, 10 machines',
        summary:
          'Moved off paper dockets that made it hard to track the machines. Travel hours and GPS and UTS hours are logged properly, and supervisors sign off by SMS.',
      },
      {
        href: '/case-studies/cave-earthworks',
        company: 'Cave Earthworks',
        image: {
          src: '/images/case-studies/cave-earthworks/cave-earthworks-photo-1-branded-truck-and-trailer-with-excavators.jpg',
          alt: 'Maroon truck and trailer branded Cave Earthworks WA, carrying a Hyundai excavator and a smaller excavator',
          width: 2048,
          height: 1536,
        },
        label: 'Earthworks and concreting, Perth metro WA',
        facts: 'Roughly 10 users, 12 machines, 6 projects',
        summary:
          'Moved off paper, where it was hard to see what everyone did for the day and invoices were missed. Multiple prestarts, Xero invoicing and payroll sync are live.',
      },
      {
        href: '/case-studies/maxx-civil',
        company: 'Maxx Civil',
        image: {
          src: '/images/pages/wave2-jobs.webp',
          alt: 'CivDocs jobs screen showing hours and revenue logged on each job',
          kind: 'screenshot',
          width: 1440,
          height: 804,
        },
        label: 'Plant hire: owner-operator combo hire',
        facts: 'Roughly 5 users, 2 machines',
        summary:
          'Moved off paper. An owner-operator combo of a posi-track, excavator and truck, hired out on hourly rates, now recorded in CivDocs.',
      },
      {
        href: '/case-studies/bgh-civil',
        company: 'BGH & Civil Pty Ltd',
        image: {
          src: '/images/case-studies/bgh-civil/bgh-civil-photo-1-cat-140m-grader-cab-sunset.jpg',
          alt: 'CAT 140M grader cab against a cloudy sunset and trees',
          width: 640,
          height: 640,
        },
        label: 'Plant hire: wet hire final trim graders',
        facts: 'Roughly 5 users, 2 machines, 1 project',
        summary:
          'Moved off other software. A New Client Account Form can be sent to clients and signed, with an option to add the client to Xero, and prestarts can be attached to docket emails.',
      },
      {
        href: '/case-studies/shine-excavations',
        company: 'Shine Excavations Pty Ltd',
        image: {
          src: '/images/case-studies/shine-excavations/shine-excavations-photo-1-volvo-excavator-on-spoil-heap.jpg',
          alt: 'Volvo excavator with Shine branding on the boom, sitting on a spoil heap',
          width: 596,
          height: 367,
        },
        label: 'Subdivisions and rural earthworks, Victoria',
        since: 'April 2026',
        facts: 'Roughly 5 users, 8 machines',
        summary:
          'Moved off paper logbooks and paper forms. The main win is being able to keep track of costs on the project.',
      },
      {
        href: '/case-studies/dmr-one-plant-hire',
        company: 'DMR One Plant Hire Pty Ltd',
        image: {
          src: '/images/pages/features-logbook.webp',
          alt: 'CivDocs logbook screen',
          kind: 'screenshot',
          width: 1440,
          height: 804,
        },
        label: 'Grader wet hire, Roma and Central QLD',
        since: 'February 2026',
        facts: 'Roughly 5 users, 2 machines, 1 project',
        summary: 'Uses the CivDocs logbook and cost tracking for wet hire grader work.',
      },
      {
        href: '/case-studies/jmc-construction-developments',
        company: 'JMC Construction & Developments',
        image: {
          src: '/images/case-studies/jmc-construction-developments/jmc-construction-photo-1-reinforcement-steel-in-excavated-footing.jpg',
          alt: 'Reinforcement steel laid in a long excavated footing, with workers in hi-vis',
          width: 960,
          height: 960,
        },
        label: 'Earthworks and plant hire, Loganholme QLD',
        facts: 'Roughly 5 users, 17 machines, 2 projects',
        summary:
          'Uses CivDocs for earthworks and hire, with scheduling, the logbook, the logbook overview and the risk assessment generator.',
      },
      {
        href: '/case-studies/egh-grader-hire',
        company: 'EGH Grader Hire',
        image: {
          src: '/images/case-studies/egh-grader-hire/egh-grader-hire-photo-1-hitachi-excavator-egh-civil-branding.jpg',
          alt: 'Orange Hitachi excavator with EGH Civil on the boom, outside a workshop',
          width: 640,
          height: 640,
        },
        label: 'Plant hire: wet hire fleet, South Australia',
        facts: 'Roughly 15 users, 7 machines',
        summary:
          "Moved a wet hire fleet off paper dockets, with days logged in CivDocs and day dockets created from what's logged.",
      },
      {
        href: '/case-studies/litcon-earthworks',
        company: 'Litcon Earthworks Pty Ltd',
        image: {
          src: '/images/case-studies/litcon-earthworks/litcon-earthworks-photo-3-yanmar-excavator-digging-beside-tipper.jpg',
          alt: 'Yanmar excavator digging beside a tipper, with the operator in the cab',
          width: 2048,
          height: 1536,
        },
        label: 'Plant wet hire and earthmoving, Moreton Bay and Sunshine Coast QLD',
        since: 'March 2026',
        facts: 'Roughly 5 users, 9 machines, 2 projects',
        summary:
          'Moved off paper hourly hire and timesheet forms that were not always filled out properly, with travel hours kept separate from the hours billed to the customer.',
      },
    ],
  },
  {
    heading: 'Earthworks and civil contracting',
    cards: [
      {
        href: '/case-studies/hlm-earthworks',
        company: 'HLM Earthworks',
        image: {
          src: '/images/case-studies/hlm-earthworks/hlm-photo-1-hx145-excavator-site.jpg',
          alt: 'HLM Earthworks branded Hyundai HX145CR excavator on a sandy civil site',
          width: 2400,
          height: 1800,
        },
        label: 'Bulk earthworks, civil construction and plant hire, Ipswich QLD',
        since: 'March 2026',
        facts: 'Roughly 5 users, 13 machines',
        summary:
          'Moved off paper logbooks to prestarts, logbooks and project cost tracking, with end-of-month invoicing synced to Xero.',
        quote: 'End of month invoicing takes 20 minutes, not half a day.',
        attribution: 'Harry, HLM Earthworks',
      },
      {
        href: '/case-studies/bonos-excavations',
        company: "Bono's Excavations and Tableland Traffic Services",
        image: {
          src: '/images/case-studies/bonos-excavations/bonos-photo-1-cat-grader-gps-front-mountain.jpg',
          alt: 'Cat grader with GPS mast trimming a gravel road on the Atherton Tablelands',
          width: 2500,
          height: 1875,
        },
        label: 'Excavation, earthmoving and traffic services, Atherton Tablelands QLD',
        facts:
          "Roughly 85 users and 44 machines across both companies",
        summary:
          "Tried other systems that the office and the crew on the ground didn't want to use. With CivDocs, everyone across both companies picked it up quickly.",
        quote: "Out of everything we've tried, CivDocs is the best system out there.",
        attribution: "Cirsty, Bono's Excavations",
      },
      {
        href: '/case-studies/rmf-concreting-earthworks',
        company: 'RMF Concreting & Earthworks',
        image: {
          src: '/images/case-studies/rmf-concreting-earthworks/rmf-photo-extra-1-curved-concrete-slab-pour.jpg',
          alt: 'Freshly poured curved concrete slab with formwork and bar chairs on a residential site',
          width: 1320,
          height: 1009,
        },
        label: 'Concreting and earthworks',
        summary:
          'Tracks job costs between the earthworks and concrete sides of a project, with simple prestarts for the crew and the free capability statement and risk assessment tools.',
        quote:
          "Being able to track costs between the earthworks and concrete sides of a project, so I can see exactly where we're making money.",
        attribution: 'Riley, RMF Concreting & Earthworks',
      },
      {
        href: '/case-studies/jal-civil-earthworks',
        company: 'JAL Civil Earthworks',
        image: {
          src: '/images/case-studies/jal-civil-earthworks/jal-02-kobelco-branded.jpg',
          alt: 'Operator beside the JAL-02 Kobelco excavator with JAL Civil Earthworks branding',
          width: 1307,
          height: 1714,
        },
        label: 'Civil contractor and earthworks',
        since: 'January 2026',
        facts: 'Roughly 10 users, 4 machines',
        summary:
          'Moved off paper dockets and paper prestarts to digital prestarts, day dockets and a service and maintenance history for each machine.',
        quote:
          'Pre-start paperwork used to take ages every morning. CivDocs makes it quick and supervisors get reports instantly.',
        attribution: 'John Lynch, JAL Civil Earthworks',
      },
      {
        href: '/case-studies/mango-earthmoving',
        company: 'Mango Earthmoving',
        image: {
          src: '/images/pages/features-dashboard.webp',
          alt: 'CivDocs dashboard showing jobs, costs and machines',
          kind: 'screenshot',
          width: 1440,
          height: 804,
        },
        label: 'Civil contractor, Brisbane QLD',
        since: 'April 2026',
        facts: 'Roughly 10 users, 13 machines, 10 projects',
        summary:
          'Moved off Varicon to a system the boys can use on site, with internal jobs invoiced straight off the project, plus truck loads, float shifts and payroll hours.',
      },
      {
        href: '/case-studies/bellcon-projects',
        company: 'Bellcon Projects',
        image: {
          src: '/images/pages/wave2-timesheets.webp',
          alt: 'CivDocs timesheets screen',
          kind: 'screenshot',
          width: 1440,
          height: 804,
        },
        label: 'Civil contractor, Brisbane QLD',
        since: 'April 2026',
        facts: 'Roughly 5 users, 3 machines, 3 projects',
        summary:
          'Moved off crew hours sent by text message to timesheets, prestarts and job scheduling, with a proper record of where people were and when.',
      },
      {
        href: '/case-studies/bg-piling-co',
        company: 'BG Piling Co Pty Ltd',
        image: {
          src: '/images/case-studies/bg-piling-co/bg-piling-photo-1-cab-pov-auger-drilling-site.jpg',
          alt: 'View from the cab of an excavator with an auger drilling on a piling site',
          width: 1320,
          height: 1727,
        },
        label: 'Civil contractor: piling',
        facts: 'Roughly 5 users, 7 machines, 2 projects',
        summary:
          'A new piling company set up right from day one, with prestarts, timesheets, cost tracking and progress claims in one platform.',
      },
      {
        href: '/case-studies/tex-fox-landscapes',
        company: 'Tex Fox Landscapes',
        image: {
          src: '/images/pages/features-dashboard.webp',
          alt: 'CivDocs dashboard showing jobs, costs and machines',
          kind: 'screenshot',
          width: 1440,
          height: 804,
        },
        label: 'Landscaping and earthmoving, Melbourne VIC',
        since: 'January 2026',
        facts: 'Roughly 5 users, 1 machine, 6 projects',
        summary: 'Uses CivDocs to track landscaping and earthmoving jobs and make sure the work stays in budget.',
      },
    ],
  },
];

export const caseStudiesHubFaqs = [
  {
    question: 'Are these real CivDocs customers?',
    answer:
      "Yes. Every company on this page is a CivDocs customer, and every quote is one they gave and that already appears on civdocs.com.au, apart from Jackson's G2 review, which is linked from the Elev8 Earthworks case study.",
  },
  {
    question: 'What did these businesses use before CivDocs?',
    answer:
      "Most used paper docket books, paper logbooks or Excel spreadsheets. Jovex Group and RMF Concreting & Earthworks had no formal system before CivDocs. Bono's Excavations had tried other systems, but the office staff and the crew on the ground didn't want to use them.",
  },
  {
    question: 'How much admin time can CivDocs save?',
    answer:
      'It depends on the business. Ryan at Campbell Earthmoving says payroll and invoicing cut their admin from around 30 hours a week to 2 hours. Harry at HLM Earthworks says end-of-month invoicing takes 20 minutes, not half a day.',
  },
  {
    question: 'Does CivDocs work for both plant hire and civil contractors?',
    answer:
      'Yes. CivDocs has a plant hire view for hourly hire work and day dockets, and a civil contractor view for projects, job costs and progress claims. Fogarty Earthmoving uses progress claims and scope tracking on its internal jobs.',
  },
  {
    question: 'How much does CivDocs cost?',
    answer:
      'Pricing is custom for each business, based on its size, crew, fleet and the modules it needs. [Book a call](/book) or [start a free trial](/start-trial) to talk it through.',
  },
];

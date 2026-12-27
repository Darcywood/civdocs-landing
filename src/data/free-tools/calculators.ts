import type { FreeToolPage } from './types';

export const plantHireRateCalculator: FreeToolPage = {
  kind: 'calculator',
  path: '/free-tools/calculators/wet-and-dry-plant-hire-rate',
  title: 'Wet and Dry Plant Hire Rate Calculator | CivDocs',
  description:
    'Free wet and dry plant hire rate calculator. Work out an hourly and daily rate for a machine from purchase price, finance, fuel, maintenance, operator cost, overhead and markup.',
  breadcrumbName: 'Plant hire rate calculator',
  h1: 'Wet and dry plant hire rate calculator',
  intro: [
    'This free calculator works out an hourly and daily hire rate for one machine from your own costs. It adds up depreciation, finance, insurance and registration, fuel, maintenance and wear parts per chargeable hour, adds the operator for wet hire, then adds overhead and your markup or target margin.',
    'The figures filled in are example values, not market rates. Replace them with your own numbers. Float, travel and minimum hire are not included.',
  ],
  included: {
    heading: 'What the calculator works out',
    items: [
      'Depreciation per chargeable hour, from purchase price, resale value, years kept and chargeable hours per year',
      'Finance per hour, based on the average value of the machine over its life',
      'Insurance and registration per hour',
      'Fuel, servicing and repairs, and wear parts per hour',
      'Operator cost per hour for wet hire',
      'Overhead, then markup on cost or a target margin on the selling rate',
      'Hourly rate and daily rate, with a breakdown of each cost',
    ],
  },
  howTo: {
    heading: 'How to use it',
    steps: [
      'Choose wet hire or dry hire. Dry hire leaves out the operator.',
      'Enter the purchase price, expected resale value, years kept and the hours per year you expect to charge the machine out.',
      'Enter finance, insurance and registration, fuel, maintenance and wear parts.',
      'For wet hire, enter the operator cost per hour including on-costs.',
      'Enter overhead, then choose markup on cost or a target margin, and the hours charged per day.',
      'Read the hourly and daily rate and the breakdown. Change the chargeable hours to see how idle time changes the rate.',
    ],
  },
  formula: {
    heading: 'Formula',
    lines: [
      'Depreciation per hour = (purchase price - resale value) / (years kept x chargeable hours per year)',
      'Finance per hour = ((purchase price + resale value) / 2 x finance rate) / chargeable hours per year',
      'Insurance and registration per hour = yearly amount / chargeable hours per year',
      'Operating cost per hour = fuel litres per hour x fuel price + maintenance per hour + wear parts per hour',
      'Cost per hour = depreciation + finance + insurance and registration + operating cost + operator cost (wet hire only)',
      'Cost with overhead = cost per hour x (1 + overhead %)',
      'Hourly rate = cost with overhead x (1 + markup %), or cost with overhead / (1 - margin %)',
      'Daily rate = hourly rate x hours charged per day',
    ],
    notes: [
      'Chargeable hours per year are the hours you expect to bill, not the hours the machine is available. Fewer chargeable hours spread the owning costs over fewer hours, so the hourly cost goes up.',
      'Markup is added on top of cost. Margin is the share of the selling rate that is profit, so a 20% markup and a 20% margin give different rates.',
    ],
    exampleHeading: 'Worked example (example values)',
    exampleRows: [
      { label: 'Hire type', value: 'Wet hire' },
      { label: 'Purchase price', value: '$400,000' },
      { label: 'Expected resale value', value: '$120,000' },
      { label: 'Years kept', value: '8' },
      { label: 'Chargeable hours per year', value: '1,200' },
      { label: 'Finance rate', value: '7%' },
      { label: 'Insurance and registration per year', value: '$6,000' },
      { label: 'Fuel', value: '18 litres per hour at $1.90 per litre' },
      { label: 'Servicing and repairs', value: '$15 per hour' },
      { label: 'Wear parts', value: '$8 per hour' },
      { label: 'Operator cost', value: '$60 per hour' },
      { label: 'Overhead', value: '10%' },
      { label: 'Markup', value: '20%' },
      { label: 'Hours charged per day', value: '8' },
    ],
    exampleText: [
      'Lifetime chargeable hours are 8 x 1,200 = 9,600. Depreciation is $280,000 / 9,600 = $29.17 per hour. Finance is $260,000 x 7% = $18,200 per year, or $15.17 per hour. Insurance and registration are $6,000 / 1,200 = $5.00 per hour.',
      'Fuel is 18 x $1.90 = $34.20 per hour. Adding maintenance of $15, wear parts of $8 and the operator at $60 gives a cost of $166.53 per hour.',
      'With 10% overhead the cost is $183.19 per hour. A 20% markup gives a wet hire rate of $219.82 per hour, or $1,758.59 for an 8 hour day.',
      'For dry hire with the same figures, the operator is left out, so the cost is $106.53 per hour before overhead and markup.',
    ],
  },
  feature: {
    heading: 'Rates and machine costs in CivDocs',
    text: 'Once you know your rate, CivDocs can hold different charge-out rates for different clients, including a fuel levy per client, and apply them to dockets when invoicing. Machine profitability shows what each machine earns against what it costs to run, so you can see whether a rate is working.',
    href: '/plant-hire/client-rates',
    linkText: 'See client rates in CivDocs',
    extraLinks: [
      { href: '/features/clients/per-client-rates-and-fuel-levy', text: 'Per-client rates and fuel levy' },
      { href: '/features/plant-and-equipment/machine-profitability', text: 'Machine profitability' },
    ],
  },
  caseStudy: {
    heading: 'How Elev8 Earthworks runs its dockets',
    text: 'Elev8 Earthworks is a final trim grader hire business with a grader and a posi track. Before CivDocs, Jackson used paper docket books, and the headache was typing everything into Xero by hand and missing statements. Since May 2026, Elev8 has run its dockets through CivDocs.',
    href: '/case-studies/elev8-earthworks',
    linkText: 'Read the Elev8 Earthworks case study',
  },
  faqs: [
    {
      question: 'How do you calculate a plant hire rate?',
      answer: 'Add up the cost of owning the machine per chargeable hour (depreciation, finance, insurance and registration) and the cost of running it (fuel, maintenance and wear parts). Add the operator for wet hire. Then add overhead and your markup or margin.',
    },
    {
      question: 'What is the difference between wet hire and dry hire rates?',
      answer: 'Wet hire includes an operator, so the operator cost is part of the hourly cost. Dry hire is the machine only, so the operator cost is left out. On dry hire the hirer usually supplies fuel and looks after day to day running, so check which running costs apply to your hire.',
    },
    {
      question: 'Does the calculator include GST?',
      answer: 'No. The rates are worked out from the costs you enter and exclude GST.',
    },
    {
      question: 'Are the example values market rates?',
      answer: 'No. The figures filled in are example values so you can see how the calculator works. Replace them with your own costs.',
    },
    {
      question: 'Is the calculator free?',
      answer: 'Yes. It is free to use, with no sign-up and no email needed.',
    },
  ],
  related: [
    { href: '/free-tools/calculators', title: 'All free calculators', text: 'Machine utilisation and truck loads calculators.' },
    { href: '/free-tools/templates/plant-hire-day-docket', title: 'Plant hire day docket template', text: 'Record machine hours, operator hours and attachments for the day.' },
    { href: '/blog/wet-hire-vs-dry-hire-plant-hire-records-australia', title: 'Wet hire vs dry hire records', text: 'What to record for wet hire and dry hire.' },
  ],
  cta: {
    heading: 'Charge the hours you worked',
    text: 'CivDocs records dockets with client rates and sends them through to invoicing. Try it free.',
  },
};

export const machineUtilisationCalculator: FreeToolPage = {
  kind: 'calculator',
  path: '/free-tools/calculators/machine-utilisation',
  title: 'Machine Utilisation Calculator for Plant and Equipment | CivDocs',
  description:
    'Free machine utilisation calculator. Work out utilisation from hours worked and hours available, idle hours, progress against a target, uncharged hours and the cost of idle time.',
  breadcrumbName: 'Machine utilisation calculator',
  h1: 'Machine utilisation calculator',
  intro: [
    'This free calculator works out machine utilisation as hours worked divided by hours available, shown as a percentage. It also shows idle hours, how worked hours compare with a target, hours worked but not charged, and the cost of idle time if you enter a cost per hour.',
    'The figures filled in are example values. Replace them with your own hours for one machine over a week, month or any period.',
  ],
  included: {
    heading: 'What the calculator works out',
    items: [
      'Utilisation percentage: hours worked / hours available x 100',
      'Idle hours and idle share of available hours',
      'Worked hours against a target, if you enter one',
      'Hours worked but not charged, if you enter hours charged',
      'Cost of idle hours, if you enter a cost per available hour',
    ],
  },
  howTo: {
    heading: 'How to use it',
    steps: [
      'Enter the hours the machine was available in the period, such as shift or rostered hours.',
      'Enter the hours the machine actually worked in the same period.',
      'Optionally enter target hours, hours charged to clients, and a cost per available hour.',
      'Read the utilisation, idle hours and any optional results.',
    ],
  },
  formula: {
    heading: 'Formula',
    lines: [
      'Utilisation % = hours worked / hours available x 100',
      'Idle hours = hours available - hours worked',
      'Worked against target % = hours worked / target hours x 100',
      'Worked but not charged = hours worked - hours charged',
      'Cost of idle hours = idle hours x cost per available hour',
    ],
    notes: [
      'Use the same period and the same machine for every figure. Hours available means the hours the machine could have worked, such as shift hours.',
    ],
    exampleHeading: 'Worked example (example values)',
    exampleRows: [
      { label: 'Hours available', value: '200' },
      { label: 'Hours worked', value: '150' },
      { label: 'Target hours', value: '170' },
      { label: 'Hours charged to clients', value: '140' },
      { label: 'Cost per available hour', value: '$45' },
    ],
    exampleText: [
      'Utilisation is 150 / 200 x 100 = 75%. Idle hours are 200 - 150 = 50, which is 25% of available hours.',
      'Against the target, 150 / 170 x 100 = 88.2%. Hours worked but not charged are 150 - 140 = 10. The cost of idle hours is 50 x $45 = $2,250.',
    ],
  },
  feature: {
    heading: 'Machine utilisation in CivDocs',
    text: 'CivDocs has a machine utilisation dashboard that compares the hours each machine worked with its target, so machines sitting idle stand out. Machine profitability shows earnings against running costs for each machine.',
    href: '/features/dashboard/machine-utilisation',
    linkText: 'See machine utilisation in CivDocs',
    extraLinks: [{ href: '/features/plant-and-equipment/machine-profitability', text: 'Machine profitability' }],
  },
  caseStudy: {
    heading: 'How Glade Civil tracks machine profitability',
    text: 'Glade Civil is a Victorian wet hire specialist running precision GPS and UTS final trim for Tier 1 contractors. Since March 2026, Glade has used CivDocs to track machine profitability and servicing and maintenance across the fleet.',
    href: '/case-studies/glade-civil',
    linkText: 'Read the Glade Civil case study',
  },
  faqs: [
    {
      question: 'How do you calculate machine utilisation?',
      answer: 'Divide the hours the machine worked by the hours it was available, then multiply by 100. A machine that worked 150 of 200 available hours has 75% utilisation.',
    },
    {
      question: 'What counts as hours available?',
      answer: 'Hours available are the hours the machine could have worked in the period, such as shift or rostered hours. Use the same definition each time so periods can be compared.',
    },
    {
      question: 'What is the difference between utilisation and charged hours?',
      answer: 'Utilisation compares hours worked with hours available. Charged hours are the hours billed to a client. A machine can work hours that are not charged, such as moving between areas or waiting on site, and the calculator shows that gap if you enter hours charged.',
    },
    {
      question: 'Is the calculator free?',
      answer: 'Yes. It is free to use, with no sign-up and no email needed.',
    },
  ],
  related: [
    { href: '/free-tools/calculators', title: 'All free calculators', text: 'Plant hire rate and truck loads calculators.' },
    { href: '/free-tools/calculators/wet-and-dry-plant-hire-rate', title: 'Wet and dry plant hire rate calculator', text: 'See how chargeable hours change the hourly cost.' },
    { href: '/blog/machine-utilisation-targets-plant-hire-fleet', title: 'Setting machine utilisation targets', text: 'How to set a target and spot idle plant.' },
  ],
  cta: {
    heading: 'See which machines are sitting idle',
    text: 'CivDocs compares hours worked with each machine\'s target on the utilisation dashboard. Try it free.',
  },
};

export const truckLoadsCalculator: FreeToolPage = {
  kind: 'calculator',
  path: '/free-tools/calculators/truck-loads',
  title: 'Truck Loads Calculator: Cubic Metres and Tonnes | CivDocs',
  description:
    'Free truck loads calculator. Convert bank cubic metres to loose volume and tonnes, then work out how many truck loads are needed by volume and by payload.',
  breadcrumbName: 'Truck loads calculator',
  h1: 'Truck loads calculator',
  intro: [
    'This free calculator works out how many truck loads are needed to move a volume of material. It converts the volume in the ground (bank cubic metres) into loose cubic metres using a bulking percentage, works out tonnes from the density, then compares loads by truck volume and by truck payload. The loads needed is the larger of the two, rounded up.',
    'The figures filled in are example values. Replace them with your own volume, bulking, density and truck sizes.',
  ],
  included: {
    heading: 'What the calculator works out',
    items: [
      'Loose cubic metres after bulking',
      'Tonnes, when a density is entered',
      'Loads by volume and loads by weight',
      'Loads needed, rounded up, and whether volume or weight limits the count',
      'Average loose volume per load',
    ],
  },
  howTo: {
    heading: 'How to use it',
    steps: [
      'Enter the volume in the ground in bank cubic metres.',
      'Enter the bulking percentage for the material.',
      'Enter the loose volume one truck can carry.',
      'To check payload as well, enter the density in the ground and the truck payload in tonnes.',
      'Read the loads needed and whether volume or weight limits it.',
    ],
  },
  formula: {
    heading: 'Formula',
    lines: [
      'Loose m3 = bank m3 x (1 + bulking %)',
      'Tonnes = bank m3 x density (tonnes per bank m3)',
      'Loads by volume = loose m3 / truck volume (loose m3)',
      'Loads by weight = tonnes / truck payload (tonnes)',
      'Loads needed = the larger of loads by volume and loads by weight, rounded up',
    ],
    notes: [
      'Material takes up more space once it is dug, which is why the bank volume is increased by the bulking percentage before dividing by the truck volume.',
      'If you leave the density and payload blank, the calculator sizes the loads by volume only.',
    ],
    exampleHeading: 'Worked example (example values)',
    exampleRows: [
      { label: 'Volume in the ground', value: '1,000 bank m3' },
      { label: 'Bulking', value: '25%' },
      { label: 'Density in the ground', value: '1.8 t per bank m3' },
      { label: 'Truck body volume', value: '12 loose m3' },
      { label: 'Truck payload', value: '20 t' },
    ],
    exampleText: [
      'Loose volume is 1,000 x 1.25 = 1,250 m3. Weight is 1,000 x 1.8 = 1,800 t.',
      'Loads by volume are 1,250 / 12 = 104.17. Loads by weight are 1,800 / 20 = 90. Volume is the larger, so 104.17 rounds up to 105 loads.',
    ],
  },
  feature: {
    heading: 'Truck loads in CivDocs',
    text: 'CivDocs truck tracking records each load against the job, with the truck, material and quantity. Loads can be counted against project quantities, so you can see how much has been moved and what is left.',
    href: '/features/truck-tracking',
    linkText: 'See truck tracking in CivDocs',
    extraLinks: [
      { href: '/features/truck-tracking/loads-to-project-quantities', text: 'Loads to project quantities' },
      { href: '/industries/earthmoving/truck-loads', text: 'Truck loads for earthmoving' },
    ],
  },
  caseStudy: {
    heading: 'How Jovex Group tracks truck loads',
    text: 'Jovex Group is a plant hire business that had no system before CivDocs. Nikola uses CivDocs for truck load tracking, prestarts, logbooks, invoicing, and materials and charges. It makes invoicing much easier for him, and he can keep track of where everyone is across jobs.',
    href: '/case-studies/jovex-group',
    linkText: 'Read the Jovex Group case study',
  },
  faqs: [
    {
      question: 'How do you calculate the number of truck loads?',
      answer: 'Convert the bank volume to loose volume by adding bulking, then divide by the loose volume one truck carries. If you know the density and payload, also divide the tonnes by the payload. Use the larger number and round up.',
    },
    {
      question: 'What is bulking?',
      answer: 'Bulking, or swell, is the increase in volume when material is dug out of the ground and loaded. A bank cubic metre takes up more space as loose material.',
    },
    {
      question: 'Should I count loads by volume or by weight?',
      answer: 'Check both when you can. Light, bulky material usually fills the truck body before it reaches the payload, while heavy material can reach the payload before the body is full.',
    },
    {
      question: 'Is the calculator free?',
      answer: 'Yes. It is free to use, with no sign-up and no email needed.',
    },
  ],
  related: [
    { href: '/free-tools/calculators', title: 'All free calculators', text: 'Plant hire rate and machine utilisation calculators.' },
    { href: '/free-tools/templates/daily-site-diary', title: 'Daily site diary template', text: 'Record deliveries, truck loads and docket numbers for the day.' },
    { href: '/blog/tonnes-vs-cubic-metres-truck-loads', title: 'Tonnes vs cubic metres for truck loads', text: 'How tonnes and cubic metres compare when counting loads.' },
  ],
  cta: {
    heading: 'Count every load against the job',
    text: 'CivDocs records truck loads against the job and project quantities. Try it free.',
  },
};

export const calculatorPages = [plantHireRateCalculator, machineUtilisationCalculator, truckLoadsCalculator];

import type { FreeToolPage } from './types';

export const machineProfitabilityCalculator: FreeToolPage = {
  kind: 'calculator',
  path: '/free-tools/calculators/machine-profitability',
  title: 'Machine Profitability Calculator for Plant and Equipment | CivDocs',
  description:
    'Free machine profitability calculator. Work out what one machine earned and what it cost in fuel, repayments or hire-in, servicing and maintenance, and the profit or loss for the period.',
  breadcrumbName: 'Machine profitability calculator',
  h1: 'Machine profitability calculator',
  intro: [
    'This free calculator works out whether one machine made or lost money over a period. Revenue is the hours charged multiplied by the hourly rate, plus attachments and other charges. Costs are repayments or the hire-in cost, fuel worked out from the fuel burn rate, hours run and fuel price, servicing and maintenance, and any other costs. Profit is revenue minus costs.',
    'The figures filled in are example values. Replace them with your own figures for one machine over a week, month or any period.',
  ],
  included: {
    heading: 'What the calculator works out',
    items: [
      'Hire revenue: hours charged x hourly rate',
      'Total revenue, including attachments and other charges',
      'Fuel used and fuel cost, from the fuel burn rate, hours run and fuel price',
      'Total costs: repayments or hire-in cost, fuel, servicing and maintenance, and other costs',
      'Profit or loss for the period',
      'Profit margin, profit per hour charged, and the break-even hourly rate',
    ],
  },
  howTo: {
    heading: 'How to use it',
    steps: [
      'Enter the hours charged to clients in the period and the hourly rate for the machine.',
      'Add attachments and other charges for the period, if there were any.',
      'Enter the fuel burn rate and fuel price. If the machine ran more hours than were charged, enter the hours run.',
      'Enter repayments if the machine is financed, or the hire-in cost if it is hired in, plus servicing and maintenance and any other costs for the period.',
      'Read the profit or loss, the margin and the break-even hourly rate.',
    ],
  },
  formula: {
    heading: 'Formula',
    lines: [
      'Hire revenue = hours charged x hourly rate',
      'Revenue = hire revenue + attachments and other charges',
      'Fuel used (litres) = fuel burn rate (L/h) x hours run',
      'Fuel cost = fuel used x fuel price',
      'Total costs = repayments or hire-in cost + fuel cost + servicing and maintenance + other costs',
      'Profit = revenue - total costs',
      'Profit margin % = profit / revenue x 100',
      'Profit per hour charged = profit / hours charged',
      'Break-even hourly rate = (total costs - attachments and other charges) / hours charged',
    ],
    notes: [
      'Use the same period and the same machine for every figure. If hours run is left blank, the calculator uses hours charged.',
      'Leave repayments blank if the machine is owned outright. The break-even hourly rate is the rate that covers the costs after attachments and other charges.',
    ],
    exampleHeading: 'Worked example (example values)',
    exampleRows: [
      { label: 'Hours charged', value: '140' },
      { label: 'Hourly rate', value: '$165' },
      { label: 'Attachments and other charges', value: '$1,200' },
      { label: 'Hours run', value: '150' },
      { label: 'Fuel burn rate', value: '18 L/h' },
      { label: 'Fuel price', value: '$1.85/L' },
      { label: 'Repayments or hire-in cost', value: '$6,500' },
      { label: 'Servicing and maintenance', value: '$1,800' },
      { label: 'Other costs', value: '$0' },
    ],
    exampleText: [
      'Hire revenue is 140 x $165 = $23,100. With $1,200 of attachments and other charges, revenue is $24,300.',
      'Fuel used is 18 x 150 = 2,700 litres, and fuel cost is 2,700 x $1.85 = $4,995. Total costs are $6,500 + $4,995 + $1,800 + $0 = $13,295.',
      'Profit is $24,300 - $13,295 = $11,005, a margin of 45.3%. Profit per hour charged is $11,005 / 140 = $78.61. The break-even hourly rate is ($13,295 - $1,200) / 140 = $86.39.',
    ],
  },
  feature: {
    heading: 'Machine profitability in CivDocs',
    text: 'CivDocs machine profitability tracking lives in each machine\'s Earnings and upkeep. Pick any time frame to see what it earned from what\'s logged in CivDocs, minus servicing, maintenance, repayments and a rough fuel cost worked out from the machine\'s fuel burn rate. It works out how much each machine has earned or lost you, owned or hired in. The dashboard shows the actual profit or loss for every machine and the whole fleet each month.',
    href: '/features/plant-and-equipment/machine-profitability',
    linkText: 'See machine profitability in CivDocs',
    extraLinks: [{ href: '/plant-hire/machine-profit', text: 'Machine profit for plant hire' }],
  },
  caseStudy: {
    heading: 'How Glade Civil tracks machine profitability',
    text: 'Glade Civil is a Victorian wet hire specialist running precision GPS and UTS final trim for Tier 1 contractors. Since March 2026, Glade has used CivDocs to track machine profitability and servicing and maintenance across the fleet.',
    href: '/case-studies/glade-civil',
    linkText: 'Read the Glade Civil case study',
  },
  faqs: [
    {
      question: 'How do you work out if a machine is making money?',
      answer: 'Add up what the machine earned in the period, from hours charged multiplied by the hourly rate plus attachments and other charges. Take off its costs for the same period, such as repayments or hire-in cost, fuel, and servicing and maintenance. What is left is the profit or loss.',
    },
    {
      question: 'How is fuel cost worked out?',
      answer: 'Multiply the fuel burn rate in litres per hour by the hours the machine ran, then multiply by the fuel price. A machine burning 18 litres an hour over 150 hours uses 2,700 litres.',
    },
    {
      question: 'What if the machine is hired in?',
      answer: 'Enter what you pay to hire it in as the repayments or hire-in cost for the period. If you own the machine outright and it is not financed, leave that field blank.',
    },
    {
      question: 'What is the break-even hourly rate?',
      answer: 'It is the hourly rate at which the machine covers its costs for the period, after attachments and other charges. If the rate you charge is below it, the machine lost money in that period.',
    },
    {
      question: 'Is the calculator free?',
      answer: 'Yes. It is free to use, with no sign-up and no email needed.',
    },
  ],
  related: [
    { href: '/free-tools/calculators', title: 'All free calculators', text: 'Plant hire rate, machine utilisation, truck loads and fuel use.' },
    { href: '/free-tools/calculators/fuel-use-and-fuel-levy', title: 'Fuel use and fuel levy calculator', text: 'Litres used, fuel cost and a fuel levy for the period.' },
    { href: '/free-tools/calculators/machine-utilisation', title: 'Machine utilisation calculator', text: 'Utilisation, idle hours and the cost of idle time.' },
    { href: '/free-tools/templates/machine-service-and-maintenance-log', title: 'Machine service and maintenance log', text: 'Record servicing, repairs and expendable costs for one machine.' },
    { href: '/blog/machine-profitability-plant-hire-earnings-and-upkeep', title: 'Machine profitability in plant hire', text: 'Earnings and upkeep for each machine.' },
  ],
  cta: {
    heading: 'See what each machine really makes',
    text: 'CivDocs shows earnings against servicing, maintenance, repayments and fuel for each machine in Earnings and upkeep. Try it free.',
  },
};

export const fuelUseAndLevyCalculator: FreeToolPage = {
  kind: 'calculator',
  path: '/free-tools/calculators/fuel-use-and-fuel-levy',
  title: 'Fuel Use and Fuel Levy Calculator for Plant Hire | CivDocs',
  description:
    'Free fuel use and fuel levy calculator. Work out litres used from the fuel burn rate and hours, the fuel cost, and a fuel levy as a percentage or against a budgeted fuel rate.',
  breadcrumbName: 'Fuel use and fuel levy calculator',
  h1: 'Fuel use and fuel levy calculator',
  intro: [
    'This free calculator works out how much fuel a machine used and what it cost. Litres used is the fuel burn rate multiplied by the hours, and fuel cost is litres multiplied by the fuel price. It also works out a fuel levy, either as a percentage of the machine charges or against a budgeted fuel rate.',
    'The figures filled in are example values. Replace them with your own fuel burn rate, hours, fuel price and levy.',
  ],
  included: {
    heading: 'What the calculator works out',
    items: [
      'Litres used: fuel burn rate x hours',
      'Fuel cost: litres x fuel price, and fuel cost per hour',
      'Fuel levy as a percentage of machine charges',
      'Fuel levy against a budgeted fuel rate, from the difference between the fuel price and the budgeted rate',
      'Fuel levy per hour, machine charges plus the levy, and that total less the fuel cost',
    ],
  },
  howTo: {
    heading: 'How to use it',
    steps: [
      'Enter the fuel burn rate of the machine in litres per hour, and the hours it ran in the period.',
      'Enter the fuel price per litre.',
      'Choose the levy method: a percentage of charges, or against a budgeted fuel rate.',
      'For a percentage, enter the machine charges for the period and the levy percentage. For a budgeted rate, enter the budgeted fuel rate.',
      'Read the litres used, fuel cost and fuel levy.',
    ],
  },
  formula: {
    heading: 'Formula',
    lines: [
      'Litres used = fuel burn rate (L/h) x hours',
      'Fuel cost = litres used x fuel price',
      'Fuel cost per hour = fuel burn rate x fuel price',
      'Percentage levy = machine charges x levy percentage / 100',
      'Budgeted rate levy = litres used x (fuel price - budgeted fuel rate)',
      'Fuel levy per hour = fuel levy / hours',
    ],
    notes: [
      'Use the same period and the same machine for every figure. The fuel burn rate is an estimate of what the machine burns per hour, so the litres and fuel cost are estimates too.',
      'With a budgeted rate, the levy is the difference between the actual fuel price and the budgeted rate, applied to the litres used. If the fuel price is below the budgeted rate, the levy is negative.',
    ],
    exampleHeading: 'Worked example (example values)',
    exampleRows: [
      { label: 'Fuel burn rate', value: '10 L/h' },
      { label: 'Hours', value: '100' },
      { label: 'Fuel price', value: '$1.90/L' },
      { label: 'Machine charges', value: '$16,000' },
      { label: 'Levy percentage', value: '10%' },
      { label: 'Budgeted fuel rate', value: '$1.60/L' },
    ],
    exampleText: [
      'Litres used is 10 x 100 = 1,000 litres. Fuel cost is 1,000 x $1.90 = $1,900, which is $19.00 per hour.',
      'As a percentage, the fuel levy is $16,000 x 10 / 100 = $1,600, or $16.00 per hour. Machine charges plus the levy are $17,600, and after the $1,900 fuel cost that leaves $15,700.',
      'Against the budgeted rate, the fuel levy is 1,000 x ($1.90 - $1.60) = $300, or $3.00 per hour.',
    ],
  },
  feature: {
    heading: 'Fuel levies in CivDocs',
    text: 'CivDocs lets plant hire companies set a fuel levy for each client. The fuel levy can be a percentage on top of particular machines, such as 10% or 11%, or charged against a budgeted fuel rate. With a budgeted rate, CivDocs works off what the machine burns per hour, works out the variance against the actual cost, and charges the client accordingly. The fuel burn rate is set on the machine, and the fuel levy shows inside the job with everything else logged on it.',
    href: '/features/clients/per-client-rates-and-fuel-levy',
    linkText: 'See client rates and fuel levies in CivDocs',
    extraLinks: [{ href: '/features/plant-and-equipment/machine-profitability', text: 'Machine profitability and fuel cost' }],
  },
  faqs: [
    {
      question: 'How do you calculate fuel used by a machine?',
      answer: 'Multiply the machine\'s fuel burn rate in litres per hour by the hours it ran. A machine burning 10 litres an hour over 100 hours uses 1,000 litres.',
    },
    {
      question: 'How is a percentage fuel levy worked out?',
      answer: 'Multiply the machine charges for the period by the levy percentage and divide by 100. A 10% levy on $16,000 of machine charges is $1,600.',
    },
    {
      question: 'How does a fuel levy against a budgeted fuel rate work?',
      answer: 'The budgeted fuel rate is the fuel rate built into your rates. The levy is the difference between the actual fuel price and the budgeted rate, multiplied by the litres used. If fuel costs $1.90 a litre against a budgeted $1.60, 1,000 litres gives a levy of $300.',
    },
    {
      question: 'Is the fuel use figure exact?',
      answer: 'No. It is an estimate based on the fuel burn rate you enter. Check it against fuel records where you need an exact figure.',
    },
    {
      question: 'Is the calculator free?',
      answer: 'Yes. It is free to use, with no sign-up and no email needed.',
    },
  ],
  related: [
    { href: '/free-tools/calculators', title: 'All free calculators', text: 'Plant hire rate, machine utilisation, truck loads and machine profitability.' },
    { href: '/free-tools/calculators/machine-profitability', title: 'Machine profitability calculator', text: 'Revenue minus fuel, repayments, servicing and maintenance for one machine.' },
    { href: '/free-tools/calculators/wet-and-dry-plant-hire-rate', title: 'Wet and dry plant hire rate calculator', text: 'Hourly and daily rate from your own costs.' },
    { href: '/blog/fuel-burn-rate-per-machine-plant-hire', title: 'Fuel burn rate per machine', text: 'Setting a fuel burn rate for each machine.' },
  ],
  cta: {
    heading: 'Charge the fuel levy you agreed',
    text: 'CivDocs sets a fuel levy for each client, as a percentage or against a budgeted fuel rate, and shows it on the job. Try it free.',
  },
};

export const calculatorPagesBatch2 = [machineProfitabilityCalculator, fuelUseAndLevyCalculator];

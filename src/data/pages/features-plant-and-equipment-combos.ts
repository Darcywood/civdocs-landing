import type { ContentPageData } from '@/data/pages/types';

export const featuresPlantAndEquipmentCombos: ContentPageData = {
  slug: "combos",
  route: "/features/plant-and-equipment/combos",
  title: "Plant Hire Combo Rates for Truck, Trailer and Machines | CivDocs",
  description: "Set up plant that goes out together, like a truck and tag trailer carrying an excavator and a posi track, as one combo with its own charge-out rate in CivDocs.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Plant and equipment", href: "/features/plant-and-equipment" },
    { name: "Combos" },
  ],
  h1: "Plant combos with one combo rate for truck, trailer and machines",
  topAnswer: "CivDocs combos let you set up plant that goes out together, like a truck and tag trailer carrying an excavator and a posi track, as one combo with its own combo charge-out rate. The operator picks Combination when adding a prestart, and a prestart pops up for every item in the combo, so each part gets checked.",
  audience: "For plant hire owners, admins and operators who send a truck, trailer and machines out together.",
  proof: {
    text: "\"Makes it easy to keep track of where I've been working, and makes sure I never forget to invoice hours or attachments.\"",
    attribution: "Morgan, Fogarty Earthmoving",
  },
  screenshot: {
    src: "/images/device/d-combos.webp",
    alt: "CivDocs Plant Combos list showing combos, their items and combo rates",
    caption: "CivDocs Plant Combos list showing combos, their items and combo rates",
    width: 1600,
    height: 1064,
    device: "desktop",
  },
  sections: [
    {
      id: "what-goes-wrong-without-combos",
      h2: "What goes wrong without combos",
      body: "Before combos, each machine was billed separately, which confused the client. The combo rate was kept in someone's head, and bits of the combo just didn't get charged. Prestarts on every item in the combo were also hard to keep up, so compliance slipped. With CivDocs, operators have to do every prestart in the combo.",
    },
    {
      id: "what-a-combo-is",
      h2: "What a combo is",
      body: "A combo is a set of plant that goes out together, with its own combo charge-out rate.\n\n| Part | Example |\n|---|---|\n| Truck | The truck that carries the machines |\n| Tag trailer | The trailer behind the truck |\n| Machines | An excavator and a posi track |\n| Rate | One combo charge-out rate for the whole set |\n\nRevenue sits on the combo, not split back to each machine. Combos live under Plant > Combos, next to Machines, Trucks, Attachments, Light Vehicles, Site Equipment and Float Fees.",
    },
    {
      id: "setting-up-a-combo",
      h2: "Setting up a combo",
      body: "1. Go to Plant > Combos and create a combo.\n2. Add the truck, trailer and machines that go together.\n3. Set the combo charge-out rate.",
    },
    {
      id: "using-a-combo-on-the-day",
      h2: "Using a combo on the day",
      body: "The operator taps Add prestart. If the organisation has combos set up, they can choose Combination.\n\n- **Pre-made combo:** the operator picks it, and a prestart pops up for each item in the combo (for example 3 prestarts). All of them are required.\n- **Create own combo:** the operator builds their own. This flags to the organisation's admins that someone's created their own combo, and the admin puts a rate in for that job.\n\nStep by step for the operator:\n\n1. Tap Add prestart.\n2. Choose Combination.\n3. Pick the pre-made combo and complete each prestart that pops up, or create your own combo.\n\nSee [prestarts](/features/prestarts) for how prestarts work on each machine.",
      screenshot: {
        src: "/images/device/m-logbook-combo.webp",
        alt: "CivDocs logbook on a phone with a combo of truck, trailer and excavator selected for the day",
        caption: "CivDocs logbook on a phone with a combo of truck, trailer and excavator selected for the day",
        width: 940,
        height: 2000,
        device: "phone",
      },
    },
    {
      id: "rating-an-operator-made-combo",
      h2: "Rating an operator-made combo",
      body: "1. Look out for the flag that someone's created their own combo.\n2. Put a rate in for that combo on that job.\n\nThat way a combo the crew put together on site still gets charged, instead of the rate living in someone's head.",
    },
    {
      id: "combos-next-to-attachments-and-float-fees",
      h2: "Combos next to attachments and float fees",
      body: "Combos sit alongside the other ways plant gets charged. [Attachments](/features/plant-and-equipment/attachments) like GPS, UTS and hammers are charged at a flat daily or hourly rate, and [float fees](/features/plant-and-equipment/float-fees) cover moving machines between jobs. For how the fleet makes money as a whole, see [plant and equipment](/features/plant-and-equipment) and [machine profitability](/features/plant-and-equipment/machine-profitability).\n\nCombos are used by [plant hire companies](/plant-hire) sending plant out together.",
    },
  ],
  faqs: [
    {
      question: "What is a plant combo?",
      answer: "A combo is a set of plant that goes out together, with its own combo charge-out rate. For example, a truck and tag trailer carrying an excavator and a posi track, set up as one combo with one rate.",
    },
    {
      question: "Is combo revenue split back to each machine?",
      answer: "No. Revenue sits on the combo, not split back to each machine.",
    },
    {
      question: "How does an operator start a combo?",
      answer: "The operator taps Add prestart and, if the organisation has combos set up, chooses Combination. They then pick a pre-made combo or create their own.",
    },
    {
      question: "Does every item in a combo need a prestart?",
      answer: "Yes. When the operator picks a pre-made combo, a prestart pops up for each item in the combo, and all of them are required.",
    },
    {
      question: "What happens if an operator creates their own combo?",
      answer: "It flags to the organisation's admins that someone's created their own combo, and the admin puts a rate in for that job.",
    },
    {
      question: "Where are combos set up?",
      answer: "Go to Plant > Combos, create a combo, add the truck, trailer and machines that go together, and set the combo charge-out rate.",
    },
  ],
  cta: {
    h2: "Charge the whole combo, every time",
    body: "Start a 14 day free trial and set up your first combo in CivDocs. Or book a call and we'll walk you through combos, prestarts and rates.",
  },
  dateModified: '2026-12-24',
};

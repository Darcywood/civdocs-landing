import PlantHirePage from '@/components/marketing/PlantHirePage';
import plantHireJsonLd from '@/data/schema/plant-hire.json';

const TITLE = 'Plant Hire Software Australia: Docket Software from Logbook to Invoice | CivDocs';
const DESCRIPTION =
  'Plant hire docket software for Australian plant hire companies. Operators log wet hire days, supervisors sign off on site or by SMS, and signed dockets become draft invoices in Xero, MYOB or QuickBooks.';

export default function Page() {
  const jsonLd = JSON.stringify({
    ...plantHireJsonLd,
    '@graph': plantHireJsonLd['@graph'].map((node) =>
      node['@type'] === 'WebPage' ? { ...node, name: TITLE, description: DESCRIPTION } : node,
    ),
  }).replace(/</g, '\\u003c');

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <PlantHirePage />
    </>
  );
}

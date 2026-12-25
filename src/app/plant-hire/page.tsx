import MarketingJsonLd from '@/components/marketing/MarketingJsonLd';
import PlantHirePage from '@/components/marketing/PlantHirePage';

const TITLE = 'Plant Hire Software Australia: Logbooks, Machine Hours and Invoicing | CivDocs';
const DESCRIPTION =
  'CivDocs manages plant hire logbooks, machine-hour costing, day dockets and invoicing for Australian plant hire companies.';

export default function Page() {
  return (
    <>
      <MarketingJsonLd path="/plant-hire" name={TITLE} description={DESCRIPTION} />
      <PlantHirePage />
    </>
  );
}

import ContentPage from '@/components/marketing/ContentPage';
import { civilContractorsJobCostTracking } from '@/data/pages/civil-contractors-job-cost-tracking';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(civilContractorsJobCostTracking);

export default function Page() {
  return <ContentPage data={civilContractorsJobCostTracking} />;
}

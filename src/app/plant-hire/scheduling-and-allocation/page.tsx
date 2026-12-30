import ContentPage from '@/components/marketing/ContentPage';
import { plantHireSchedulingAndAllocation } from '@/data/pages/plant-hire-scheduling-and-allocation';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(plantHireSchedulingAndAllocation);

export default function Page() {
  return <ContentPage data={plantHireSchedulingAndAllocation} />;
}

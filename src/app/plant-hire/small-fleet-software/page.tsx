import ContentPage from '@/components/marketing/ContentPage';
import { plantHireSmallFleetSoftware } from '@/data/pages/plant-hire-small-fleet-software';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(plantHireSmallFleetSoftware);

export default function Page() {
  return <ContentPage data={plantHireSmallFleetSoftware} />;
}

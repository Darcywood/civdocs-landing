import ContentPage from '@/components/marketing/ContentPage';
import { industriesTrucksAndHaulageTruckEarnings } from '@/data/pages/industries-trucks-and-haulage-truck-earnings';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(industriesTrucksAndHaulageTruckEarnings);

export default function Page() {
  return <ContentPage data={industriesTrucksAndHaulageTruckEarnings} />;
}

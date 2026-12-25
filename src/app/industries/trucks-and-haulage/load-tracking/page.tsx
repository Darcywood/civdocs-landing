import ContentPage from '@/components/marketing/ContentPage';
import { industriesTrucksAndHaulageLoadTracking } from '@/data/pages/industries-trucks-and-haulage-load-tracking';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(industriesTrucksAndHaulageLoadTracking);

export default function Page() {
  return <ContentPage data={industriesTrucksAndHaulageLoadTracking} />;
}

import ContentPage from '@/components/marketing/ContentPage';
import { industriesTrucksAndHaulage } from '@/data/pages/industries-trucks-and-haulage';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(industriesTrucksAndHaulage);

export default function Page() {
  return <ContentPage data={industriesTrucksAndHaulage} />;
}

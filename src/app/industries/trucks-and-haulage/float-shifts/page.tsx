import ContentPage from '@/components/marketing/ContentPage';
import { industriesTrucksAndHaulageFloatShifts } from '@/data/pages/industries-trucks-and-haulage-float-shifts';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(industriesTrucksAndHaulageFloatShifts);

export default function Page() {
  return <ContentPage data={industriesTrucksAndHaulageFloatShifts} />;
}

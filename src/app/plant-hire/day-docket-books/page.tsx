import ContentPage from '@/components/marketing/ContentPage';
import { plantHireDayDocketBooks } from '@/data/pages/plant-hire-day-docket-books';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(plantHireDayDocketBooks);

export default function Page() {
  return <ContentPage data={plantHireDayDocketBooks} />;
}

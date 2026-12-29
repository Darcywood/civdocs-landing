import ContentPage from '@/components/marketing/ContentPage';
import { plantHireCraneSchedulingAndDispatch } from '@/data/pages/plant-hire-crane-scheduling-and-dispatch';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(plantHireCraneSchedulingAndDispatch);

export default function Page() {
  return <ContentPage data={plantHireCraneSchedulingAndDispatch} />;
}

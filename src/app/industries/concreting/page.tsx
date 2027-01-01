import ContentPage from '@/components/marketing/ContentPage';
import { industriesConcreting } from '@/data/pages/industries-concreting';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(industriesConcreting);

export default function Page() {
  return <ContentPage data={industriesConcreting} />;
}

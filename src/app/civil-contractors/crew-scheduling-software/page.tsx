import ContentPage from '@/components/marketing/ContentPage';
import { civilContractorsCrewSchedulingSoftware } from '@/data/pages/civil-contractors-crew-scheduling-software';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(civilContractorsCrewSchedulingSoftware);

export default function Page() {
  return <ContentPage data={civilContractorsCrewSchedulingSoftware} />;
}

import ContentPage from '@/components/marketing/ContentPage';
import { integrationsMyobPayroll } from '@/data/pages/integrations-myob-payroll';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(integrationsMyobPayroll);

export default function Page() {
  return <ContentPage data={integrationsMyobPayroll} />;
}

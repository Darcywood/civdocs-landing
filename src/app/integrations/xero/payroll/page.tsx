import ContentPage from '@/components/marketing/ContentPage';
import { integrationsXeroPayroll } from '@/data/pages/integrations-xero-payroll';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(integrationsXeroPayroll);

export default function Page() {
  return <ContentPage data={integrationsXeroPayroll} />;
}

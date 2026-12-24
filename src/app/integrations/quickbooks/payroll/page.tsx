import ContentPage from '@/components/marketing/ContentPage';
import { integrationsQuickbooksPayroll } from '@/data/pages/integrations-quickbooks-payroll';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(integrationsQuickbooksPayroll);

export default function Page() {
  return <ContentPage data={integrationsQuickbooksPayroll} />;
}
